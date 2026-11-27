import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, Lock, ChevronDown, ChevronUp, CheckSquare, Square } from 'lucide-react';
import {
  GENERATED_IMAGES,
  MERIT_BADGES,
  PATHFINDER_CLASSES,
  getClassProgressForPoints,
  getClassTierLabel,
  type ClassTier,
} from '../data/pathfinderData';

interface BadgesCatalogProps {
  unlockedBadgeIds: string[];
  bestScore: number;
  expeditionsCompleted: number;
  onStartExpedition: () => void;
}

type ClassFilter = 'all' | ClassTier;

const CLASS_ITEMS_STORAGE_KEY = 'trilha_desbravador_class_items_v1';

function loadCheckedItems(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(CLASS_ITEMS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, boolean>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export const BadgesCatalog: React.FC<BadgesCatalogProps> = ({
  unlockedBadgeIds,
  bestScore,
  expeditionsCompleted,
  onStartExpedition,
}) => {
  const { highest } = getClassProgressForPoints(bestScore);
  const [classFilter, setClassFilter] = useState<ClassFilter>('all');
  const [expandedClasses, setExpandedClasses] = useState<Record<string, boolean>>({
    amigo: true,
    'amigo-natureza': true,
  });
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => loadCheckedItems());

  useEffect(() => {
    try {
      localStorage.setItem(CLASS_ITEMS_STORAGE_KEY, JSON.stringify(checkedItems));
    } catch {
      // Ignore storage errors
    }
  }, [checkedItems]);

  const filteredClasses = PATHFINDER_CLASSES.filter((cls) =>
    classFilter === 'all' ? true : cls.tier === classFilter
  );

  const toggleExpandClass = (classId: string) => {
    setExpandedClasses((prev) => ({ ...prev, [classId]: !prev[classId] }));
  };

  const toggleClassItem = (classId: string, itemIdx: number) => {
    const key = `${classId}::${itemIdx}`;
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 rounded-2xl border border-[#14281D]/15 bg-[#FFFDF7] p-6 sm:p-8 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-medium text-[#526458]">
              Faixa de Especialidades · Cartão de Classes
            </div>
            <h1 className="font-display text-3xl font-extrabold text-[#14281D]">
              Insígnias e Cartão Completo de Classes
            </h1>
            <p className="text-sm text-[#4B5B50] max-w-2xl leading-relaxed">
              Conclua estações da Expedição Campori ou pratique no Treino Livre para conquistar todas
              as especialidades e acompanhar os requisitos das classes Regulares, Avançadas, Agrupadas e Líder Master.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#14281D]/10">
            <div>
              <div className="text-xs text-[#526458]">Especialidades</div>
              <div className="font-mono-tabular text-xl font-bold text-[#14281D]">
                {unlockedBadgeIds.length}/{MERIT_BADGES.length}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#526458]">Maior Pontuação</div>
              <div className="font-mono-tabular text-xl font-bold text-[#14281D]">
                {bestScore} pts
              </div>
            </div>
            <div>
              <div className="text-xs text-[#526458]">Classe Máxima</div>
              <div className="text-lg sm:text-xl font-bold leading-tight" style={{ color: highest.colorHex }}>
                {highest.name}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-[#14281D]/15 overflow-hidden bg-[#14281D] relative min-h-[200px]">
          <img
            src={GENERATED_IMAGES.badgesPatch}
            alt="Insígnias bordadas dos Desbravadores sobre tecido cáqui"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A12]/85 via-transparent to-transparent flex items-end p-5">
            <div className="text-xs font-medium text-amber-200">
              Expedições completas: <strong className="font-mono-tabular text-white">{expeditionsCompleted}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Especialidades */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-[#14281D]">
            Especialidades de Campo
          </h2>
          <button
            type="button"
            onClick={onStartExpedition}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-[#FFFDF7] text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
          >
            Conquistar na Expedição
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MERIT_BADGES.map((badge) => {
            const unlocked = unlockedBadgeIds.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  unlocked
                    ? 'border-[#14281D]/20 bg-[#FFFDF7]'
                    : 'border-[#14281D]/10 bg-[#EFE9D8]/60 opacity-80'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: unlocked ? badge.colorHex : '#9CA3AF' }}
                  >
                    <Award className="w-6 h-6" />
                  </div>
                  {unlocked ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" />
                      Conquistada
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#526458]">
                      <Lock className="w-3.5 h-3.5" />
                      Bloqueada
                    </span>
                  )}
                </div>

                <div>
                  <div className="text-[11px] text-[#526458]">{badge.area}</div>
                  <h3 className="font-display text-base font-bold text-[#14281D] mt-0.5">
                    {badge.name}
                  </h3>
                  <p className="text-xs text-[#4B5B50] mt-1 leading-relaxed">
                    {badge.requirement}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Classes Regulares e Avançadas com Itens Possíveis */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#14281D]">
              Progressão das Classes e Itens Possíveis
            </h2>
            <p className="text-sm text-[#4B5B50] mt-1">
              Consulte as classes Regulares, Avançadas, Agrupadas e Trilha de Líder Master, marcando os requisitos já praticados.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EAE4D3] p-1">
            {(
              [
                { id: 'all', label: `Todas (${PATHFINDER_CLASSES.length})` },
                { id: 'regular', label: 'Regulares (6)' },
                { id: 'avancada', label: 'Avançadas (6)' },
                { id: 'agrupada', label: 'Agrupadas (2)' },
                { id: 'lideranca', label: 'Líder Master (4)' },
              ] as const
            ).map((tab) => {
              const active = classFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setClassFilter(tab.id)}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FFFDF7] text-[#14281D] shadow-sm'
                      : 'text-[#4B5B50] hover:text-[#14281D]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {filteredClasses.map((cls) => {
            const reached = bestScore >= cls.minPoints;
            const isExpanded = Boolean(expandedClasses[cls.id]);
            const completedCount = cls.possibleItems.filter(
              (_, idx) => checkedItems[`${cls.id}::${idx}`]
            ).length;

            return (
              <div
                key={cls.id}
                className="rounded-2xl border border-[#14281D]/12 bg-[#FFFDF7] p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#526458]">
                      <span>{getClassTierLabel(cls.tier)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{cls.age}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{cls.minPoints}+ pts</span>
                    </div>
                    <h3
                      className="font-display text-xl font-bold mt-0.5"
                      style={{ color: cls.colorHex }}
                    >
                      {cls.name}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleExpandClass(cls.id)}
                    aria-expanded={isExpanded}
                    className="min-h-[36px] px-3 py-1.5 rounded-lg border border-[#14281D]/15 bg-[#F6F3EA] hover:bg-[#EAE4D3] text-xs font-semibold text-[#14281D] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>
                      Itens (<span className="font-mono-tabular">{completedCount}/{cls.possibleItems.length}</span>)
                    </span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                <p className="text-xs text-[#4B5B50] leading-relaxed">{cls.description}</p>

                <div className="text-xs font-semibold">
                  {reached ? (
                    <span className="text-emerald-700">Alcançada no recorde atual</span>
                  ) : (
                    <span className="text-[#738377]">
                      Faltam {cls.minPoints - bestScore} pts no recorde
                    </span>
                  )}
                </div>

                {isExpanded && (
                  <div className="pt-3 border-t border-[#14281D]/10 space-y-2">
                    <div className="text-xs font-semibold text-[#14281D]">
                      Itens possíveis da classe:
                    </div>
                    <ul className="space-y-1.5">
                      {cls.possibleItems.map((itemText, idx) => {
                        const isChecked = Boolean(checkedItems[`${cls.id}::${idx}`]);
                        return (
                          <li key={idx}>
                            <button
                              type="button"
                              onClick={() => toggleClassItem(cls.id, idx)}
                              className={`w-full min-h-[38px] rounded-lg px-2.5 py-2 text-left text-xs flex items-start gap-2.5 transition-colors cursor-pointer ${
                                isChecked
                                  ? 'bg-emerald-50 text-emerald-950'
                                  : 'bg-[#F6F3EA]/70 hover:bg-[#F6F3EA] text-[#17231B]'
                              }`}
                            >
                              {isChecked ? (
                                <CheckSquare className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                              ) : (
                                <Square className="w-4 h-4 text-[#738377] shrink-0 mt-0.5" />
                              )}
                              <span className={isChecked ? 'line-through opacity-80' : ''}>
                                {itemText}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
