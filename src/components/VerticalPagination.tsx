import { SECTIONS } from '../data/mineirissimoData';

interface VerticalPaginationProps {
  activeStage: number;
  onNavigateStage: (stage: 1 | 2 | 3 | 4 | 5 | 6) => void;
}

export function VerticalPagination({ activeStage, onNavigateStage }: VerticalPaginationProps) {
  const isDark = false;

  return (
    <nav
      aria-label="Paginação vertical por seções"
      className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-3"
    >
      {SECTIONS.map((section, index) => {
        const stageNum = (index + 1) as 1 | 2 | 3 | 4 | 5 | 6;
        const isActive = stageNum === activeStage;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => onNavigateStage(stageNum)}
            aria-label={`Ir para seção ${stageNum}: ${section.label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group flex items-center gap-2.5 py-1 px-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B86638] rounded-full"
          >
            <span
              className={`text-[10px] font-medium tracking-wider uppercase transition-opacity duration-200 pointer-events-none ${
                isActive ? 'opacity-90' : 'opacity-0 group-hover:opacity-75'
              } ${isDark ? 'text-[#F6EADB]' : 'text-[#2A0F0D]'}`}
            >
              {section.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? isDark
                    ? 'w-2.5 h-2.5 bg-[#F6EADB] ring-2 ring-[#F6EADB]/40 ring-offset-2 ring-offset-transparent'
                    : 'w-2.5 h-2.5 bg-[#8C292B] ring-2 ring-[#8C292B]/35 ring-offset-2 ring-offset-transparent'
                  : isDark
                  ? 'w-2 h-2 bg-[#F6EADB]/40 group-hover:bg-[#F6EADB]/80'
                  : 'w-2 h-2 bg-[#2A0F0D]/30 group-hover:bg-[#2A0F0D]/75'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
