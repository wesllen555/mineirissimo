import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { SEQUENCE_FRAMES } from '../data/mineirissimoData';
import { paoVideoFrames } from '../utils/videoFrameCache';
import { KeyedProductImage } from './KeyedProductImage';

interface KeyedShowcaseCanvasProps {
  /** Continuous sequence progress from 0.0 (intact) to 3.0 (wide open with oozing cheese & steam) */
  progress: number;
  darkFactor?: number;
  className?: string;
}

const VERTEX_SHADER = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uA, uB;
uniform float uMix, uDark, uTime, uSteam;

vec4 key(vec3 c) {
  float maxRB = max(c.r, c.b);
  float d = c.g - maxRB;
  float a = 1.0 - smoothstep(0.015, 0.095, d);
  float spill = clamp(d * 6.0, 0.0, 1.0);
  c.g = min(c.g, mix(c.g, maxRB * 0.94, spill));
  c.rgb = mix(c.rgb, vec3(max(c.r, 0.78), max(c.g, 0.62), max(c.b, 0.36)), spill * 0.42);
  return vec4(c, a);
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.04;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec4 k = mix(key(texture(uA, vUv).rgb), key(texture(uB, vUv).rgb), uMix);
  float upY = 1.0 - vUv.y;
  float edge = smoothstep(0.0, 0.015, vUv.x)
             * (1.0 - smoothstep(0.985, 1.0, vUv.x))
             * smoothstep(0.0, 0.015, upY)
             * (1.0 - smoothstep(0.96, 1.0, upY));

  vec3 c = k.rgb * vec3(1.04, 0.97, 0.93);
  float l = dot(c, vec3(0.3, 0.59, 0.11));
  c = mix(vec3(l), c, 1.10);
  c *= mix(1.0, 0.90, uDark);

  float al = k.a * edge;

  if (uSteam > 0.01) {
    float verticalMask = smoothstep(0.45, 0.64, upY) * (1.0 - smoothstep(0.72, 0.98, upY));
    float horizMask = exp(-pow((vUv.x - 0.5) * 4.8, 2.0));
    vec2 steamUv = vec2(vUv.x * 4.2 + sin(upY * 5.0 - uTime * 0.9) * 0.18, upY * 3.4 - uTime * 0.42);
    float wisp1 = fbm(steamUv);
    float wisp2 = fbm(steamUv * 1.45 + vec2(3.7, -uTime * 0.25));
    float wisp = smoothstep(0.46, 0.82, wisp1 * 0.6 + wisp2 * 0.45);
    float steamAlpha = wisp * verticalMask * horizMask * uSteam * 0.24;
    vec3 steamColor = vec3(0.99, 0.97, 0.94);

    vec3 outRgb = c * al * (1.0 - steamAlpha) + steamColor * steamAlpha;
    float outAlpha = clamp(al + steamAlpha * (1.0 - al), 0.0, 1.0);
    o = vec4(outRgb, outAlpha);
    return;
  }

  o = vec4(c * al, al);
}`;

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createTexture(gl: WebGL2RenderingContext): WebGLTexture | null {
  const tex = gl.createTexture();
  if (!tex) return null;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGB,
    1,
    1,
    0,
    gl.RGB,
    gl.UNSIGNED_BYTE,
    new Uint8Array([0, 177, 64]),
  );
  return tex;
}

export function KeyedShowcaseCanvas({
  progress,
  darkFactor = 0,
  className = '',
}: KeyedShowcaseCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglUnsupported, setWebglUnsupported] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [posterVisible, setPosterVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion() ?? false;

  const progressRef = useRef(progress);
  const darkRef = useRef(darkFactor);
  const reducedRef = useRef(shouldReduceMotion);

  progressRef.current = progress;
  darkRef.current = darkFactor;
  reducedRef.current = shouldReduceMotion;

  useEffect(() => {
    paoVideoFrames.start();
    const unsub = paoVideoFrames.subscribe(() => {
      const check = paoVideoFrames.getFramePair(progressRef.current / 3.0);
      if (check.ready) {
        setVideoReady(true);
        setPosterVisible(false);
      }
    });
    return unsub;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2', {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false,
    });

    if (!gl) {
      setWebglUnsupported(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglUnsupported(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglUnsupported(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglUnsupported(true);
      return;
    }

    gl.useProgram(program);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const texA = createTexture(gl);
    const texB = createTexture(gl);
    if (!texA || !texB) {
      setWebglUnsupported(true);
      return;
    }

    gl.uniform1i(gl.getUniformLocation(program, 'uA'), 0);
    gl.uniform1i(gl.getUniformLocation(program, 'uB'), 1);

    const uMix = gl.getUniformLocation(program, 'uMix');
    const uDark = gl.getUniformLocation(program, 'uDark');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uSteam = gl.getUniformLocation(program, 'uSteam');

    let cancelled = false;
    let uploadedA: ImageBitmap | HTMLImageElement | null = null;
    let uploadedB: ImageBitmap | HTMLImageElement | null = null;
    let stillImage: HTMLImageElement | null = null;

    // Upload initial still immediately while video frames decode in the worker
    const loadStill = new Image();
    loadStill.crossOrigin = 'anonymous';
    loadStill.onload = () => {
      if (cancelled) return;
      stillImage = loadStill;
      if (!uploadedA) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texA);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, loadStill);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, texB);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, loadStill);
        uploadedA = loadStill;
        uploadedB = loadStill;
      }
    };
    loadStill.src = SEQUENCE_FRAMES[0];

    const syncCanvasSize = () => {
      const baseW = canvas.clientWidth || canvas.getBoundingClientRect().width;
      const baseH = canvas.clientHeight || canvas.getBoundingClientRect().height;
      const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.5) * 1.6, 3);
      const w = Math.max(1, Math.min(1024, Math.round(baseW * dpr)));
      const h = Math.max(1, Math.min(1024, Math.round(baseH * dpr)));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    let rafId = 0;
    const render = (now: number) => {
      syncCanvasSize();

      const normProgress = Math.max(0, Math.min(1, progressRef.current / 3.0));
      const pair = paoVideoFrames.getFramePair(normProgress);

      const srcA = pair.a ?? stillImage;
      const srcB = pair.b ?? srcA;
      const mix = pair.a && pair.b ? pair.mix : 0;

      if (srcA && srcA !== uploadedA) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texA);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, srcA);
        uploadedA = srcA;
      }

      if (srcB && srcB !== uploadedB) {
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, texB);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, srcB);
        uploadedB = srcB;
      }

      const steamAmount = Math.max(0, Math.min(1, (normProgress - 0.28) / 0.55));

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texA);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texB);

      if (uMix) gl.uniform1f(uMix, mix);
      if (uDark) gl.uniform1f(uDark, darkRef.current);
      if (uTime) gl.uniform1f(uTime, reducedRef.current ? 1.5 : now * 0.001);
      if (uSteam) gl.uniform1f(uSteam, steamAmount);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      gl.deleteTexture(texA);
      gl.deleteTexture(texB);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  if (webglUnsupported) {
    const fallbackIdx = Math.max(
      0,
      Math.min(SEQUENCE_FRAMES.length - 1, Math.round(progress)),
    );
    return (
      <KeyedProductImage
        src={SEQUENCE_FRAMES[fallbackIdx]}
        allowRawFallback={false}
        alt="Vídeo de um pão de queijo artesanal sendo aberto lentamente com queijo derretido e fumaça"
        className={className}
      />
    );
  }

  return (
    <div className={`relative ${className}`}>
      {/* Poster estático: o pão aparece na hora, antes do vídeo decodificar */}
      {posterVisible && (
        <div aria-hidden="true" className="absolute inset-0">
          <KeyedProductImage
            src={SEQUENCE_FRAMES[0]}
            alt=""
            allowRawFallback={false}
            className="h-full w-full object-contain"
          />
        </div>
      )}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Frames de vídeo de um pão de queijo artesanal sendo aberto lentamente com queijo derretendo e fumaça quente subindo"
        data-video-ready={videoReady ? 'true' : 'false'}
        className="relative h-full w-full block"
      />
    </div>
  );
}
