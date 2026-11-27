import React from 'react';

export type NavSection = 'home' | 'expedition' | 'practice' | 'bible' | 'badges';

interface TopBarProps {
  activeSection: NavSection;
  hasActiveExpedition: boolean;
  onNavigate: (section: NavSection) => void;
  onStartNewExpedition: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  hasActiveExpedition,
  onNavigate,
  onStartNewExpedition,
}) => {
  const navItems: Array<{ id: NavSection; label: string }> = [
    { id: 'home', label: 'Início' },
    { id: 'expedition', label: hasActiveExpedition ? 'Expedição' : 'Trilha' },
    { id: 'practice', label: 'Treino Livre' },
    { id: 'bible', label: 'Leitura Bíblica' },
    { id: 'badges', label: 'Especialidades' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#14281D]/12 bg-[#F6F3EA]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg font-extrabold tracking-tight text-[#14281D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 cursor-pointer"
        >
          Trilha do Desbravador
        </button>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#3B4C41]">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  isActive
                    ? 'border-[#D97706] text-[#14281D] font-semibold'
                    : 'border-transparent hover:text-[#14281D] hover:border-[#14281D]/30'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onStartNewExpedition}
            className="min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-[#FFFDF7] bg-[#14281D] rounded-lg hover:bg-[#1E3A2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            Nova Expedição
          </button>
        </div>
      </div>

      {/* Compact mobile nav row kept slim within sticky budget */}
      <nav className="flex md:hidden items-center sm:justify-around gap-3 overflow-x-auto border-t border-[#14281D]/10 px-3 py-1 text-xs font-medium text-[#3B4C41]">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`min-h-[36px] px-2.5 py-1 whitespace-nowrap shrink-0 cursor-pointer ${
                isActive ? 'text-[#14281D] font-semibold underline decoration-amber-600 decoration-2 underline-offset-4' : ''
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
