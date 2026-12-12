import { MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/mineirissimoData';

interface ChatBubbleProps {
  variant: 'dark-dots' | 'light' | 'red';
  className?: string;
}

export function ChatBubble({ variant, className = '' }: ChatBubbleProps) {
  const styles =
    variant === 'dark-dots'
      ? { bg: '#2A0F0D', fg: '#F5EBDD', border: 'rgba(245, 235, 221, 0.2)' }
      : variant === 'red'
      ? { bg: '#8C292B', fg: '#F8EDE3', border: 'rgba(248, 237, 227, 0.25)' }
      : { bg: '#F8EDE3', fg: '#2A0F0D', border: 'rgba(42, 15, 13, 0.16)' };

  return (
    <a
      href={STORE_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar no WhatsApp da loja ${STORE_INFO.whatsappDisplay}`}
      title="Ficou com dúvida? Clica pra falar direto no WhatsApp"
      style={{
        backgroundColor: styles.bg,
        color: styles.fg,
        borderColor: styles.border,
      }}
      className={`pointer-events-auto inline-flex items-center gap-1.5 h-10 sm:h-11 px-3.5 sm:px-4 rounded-full border shadow-lg text-[11px] sm:text-xs font-semibold tracking-wide whitespace-nowrap hover:scale-[1.03] active:scale-[0.97] m3-surface-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8C292B] ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>Dúvida? Zap</span>
    </a>
  );
}
