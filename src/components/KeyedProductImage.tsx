import { useEffect, useState } from 'react';
import { getKeyedPngUrl } from '../utils/chromaKey';

interface KeyedProductImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  allowRawFallback?: boolean;
}

export function KeyedProductImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Mineiríssimo Recife',
  allowRawFallback = true,
}: KeyedProductImageProps) {
  const [resolvedSrc, setResolvedSrc] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;
    setHasError(false);
    setResolvedSrc(null);
    // Fotos reais (ex.: DatoCMS) não têm fundo verde: não aplica chroma key,
    // que cortaria a foto em quadrado e mudaria as cores. Usa a foto original.
    if (src.startsWith('http')) {
      setResolvedSrc(src);
      return () => {
        active = false;
      };
    }
    getKeyedPngUrl(src).then((url) => {
      if (active && (allowRawFallback || url !== src)) setResolvedSrc(url);
    });
    return () => {
      active = false;
    };
  }, [src, allowRawFallback]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center text-center text-xs font-medium text-[#39271E] ${className}`}
      >
        {fallbackLabel}
      </div>
    );
  }

  if (!resolvedSrc) {
    return <div aria-hidden="true" className={className} />;
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

