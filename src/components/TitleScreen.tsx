import React, { useState } from 'react';
import { Compass, Flame, Award, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  CLASS_EXPEDITIONS,
  GENERATED_IMAGES,
  PATHFINDER_CLASSES,
  UNIT_MASCOTS,
  type ChallengeType,
  type ClassTier,
  type DifficultyLevel,
  type UnitMascot,
} from '../data/pathfinderData';
import { UnitLeaderboard, type UnitScoresMap } from './UnitLeaderboard';

interface TitleScreenProps {
  selectedMascot: UnitMascot;
  onSelectMascot: (mascot: UnitMascot) => void;
  selectedClassId: string;
  onSelectClassId: (classId: string) => void;
  completedClassIds: string[];
  difficulty: DifficultyLevel;
  onSelectDifficulty: (difficulty: DifficultyLevel) => void;
  hasSavedExpedition: boolean;
  onResumeExpedition: () => void;
  onStartExpedition: (classId?: string) => void;
  onLaunchPractice: (type: ChallengeType) => void;
  unlockedBadgeCount: number;
  totalBadges: number;
  bestScore: number;
  unitScores: UnitScoresMap;
  onResetUnitScores: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  selectedMascot,
  onSelectMascot,
  selectedClassId,
  onSelectClassId,
  completedClassIds,
  difficulty,
  onSelectDifficulty,
  hasSavedExpedition,
  onResumeExpedition,
  onStartExpedition,
  onLaunchPractice,
  unlockedBadgeCount,
  totalBadges,
  bestScore,
  unitScores,
  onResetUnitScores,
}) => {
  const activeClass = PATHFINDER_CLASSES.find((c) => c.id === selectedClassId) ?? PATHFINDER_CLASSES[0];
  const [classTierTab, setClassTierTab] = useState<ClassTier>(activeClass.tier);

  const visibleClasses = PATHFINDER_CLASSES.filter((c) => c.tier === classTierTab);
  const selectedExpedition =
    CLASS_EXPEDITIONS.find((e) => e.classId === activeClass.id) ?? CLASS_EXPEDITIONS[0];

  const regularCount = PATHFINDER_CLASSES.filter((c) => c.tier === 'regular').length;
  const advancedCount = PATHFINDER_CLASSES.filter((c) => c.tier === 'avancada').length;
  const groupedCount = PATHFINDER_CLASSES.filter((c) => c.tier === 'agrupada').length;
  const leaderCount = PATHFINDER_CLASSES.filter((c) => c.tier === 'lideranca').length;

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:py-10 space-y-12">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-[#14281D]/12 bg-[#FFFDF7] p-6 sm:p-8 shadow-sm">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#526458]">
              <span>Clube de Desbravadores</span>
              <span aria-hidden="true">·</span>
              <span>{PATHFINDER_CLASSES.length} Expedições por Classe</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">
                {unlockedBadgeCount}/{totalBadges} insígnias
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-extrabold leading-[1.12] tracking-tight text-[#14281D]">
              Lidere sua unidade na Trilha do Desbravador
            </h1>

            <p className="text-[15px] leading-relaxed text-[#3B4C41] max-w-[60ch]">
              Escolha sua unidade e a expedição da sua Classe Regular, Avançada, Agrupada ou Trilha
              de Líder Master: enfrente bússola, nós, fogueiras, mochila, ordem unida e ideais.
            </p>

            {/* Unit Mascot Selection */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#14281D]">Escolha sua Unidade</span>
                <span className="text-xs text-[#526458]">{selectedMascot.bonusText}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {UNIT_MASCOTS.map((mascot) => {
                  const active = mascot.id === selectedMascot.id;
                  return (
                    <button
                      key={mascot.id}
                      type="button"
                      onClick={() => onSelectMascot(mascot)}
                      className={`text-left rounded-xl border p-2.5 transition-colors cursor-pointer min-h-[44px] ${
                        active
                          ? 'border-[#14281D] bg-[#14281D] text-[#FFFDF7]'
                          : 'border-[#14281D]/15 bg-[#F6F3EA] text-[#14281D] hover:border-[#14281D]/40'
                      }`}
                    >
                      <div className="text-xs sm:text-sm font-bold leading-snug">{mascot.name}</div>
                      <div className={`text-[11px] mt-0.5 ${active ? 'text-amber-300' : 'text-[#526458]'}`}>
                        {mascot.motto}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Class Expedition Selection */}
            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#14281D]">Expedição por Classe</span>
                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EAE4D3] p-1">
                  {(
                    [
                      { id: 'regular', label: `Regulares (${regularCount})` },
                      { id: 'avancada', label: `Avançadas (${advancedCount})` },
                      { id: 'agrupada', label: `Agrupadas (${groupedCount})` },
                      { id: 'lideranca', label: `Líder Master (${leaderCount})` },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setClassTierTab(tab.id)}
                      className={`min-h-[32px] px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        classTierTab === tab.id
                          ? 'bg-[#FFFDF7] text-[#14281D] shadow-sm'
                          : 'text-[#4B5B50] hover:text-[#14281D]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {visibleClasses.map((cls) => {
                  const active = cls.id === selectedClassId;
                  const exp = CLASS_EXPEDITIONS.find((e) => e.classId === cls.id);
                  const done = completedClassIds.includes(cls.id);
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => onSelectClassId(cls.id)}
                      className={`text-left rounded-xl border p-2.5 transition-colors cursor-pointer min-h-[48px] flex items-center justify-between gap-2 ${
                        active
                          ? 'border-[#14281D] bg-[#F0ECE0] ring-1 ring-[#14281D]'
                          : 'border-[#14281D]/12 bg-[#FAF7EF] hover:border-[#14281D]/35'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold truncate" style={{ color: cls.colorHex }}>
                          {cls.name}
                        </div>
                        <div className="text-[11px] text-[#526458] font-mono-tabular">
                          {exp?.stages.length ?? 6} estações · {cls.age}
                        </div>
                      </div>
                      {done && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-label="Expedição concluída" />
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[#4B5B50] leading-relaxed">
                <strong className="text-[#14281D]">{selectedExpedition.title}:</strong>{' '}
                {selectedExpedition.summary}
              </p>
            </div>

            {/* Difficulty Segmented Control */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-sm font-semibold text-[#14281D]">Nível da Trilha</span>
              <div className="inline-flex items-center gap-1 rounded-lg bg-[#EAE4D3] p-1">
                <button
                  type="button"
                  onClick={() => onSelectDifficulty('iniciante')}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    difficulty === 'iniciante'
                      ? 'bg-[#FFFDF7] text-[#14281D] shadow-sm'
                      : 'text-[#4B5B50] hover:text-[#14281D]'
                  }`}
                >
                  Desbravador
                </button>
                <button
                  type="button"
                  onClick={() => onSelectDifficulty('lider')}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    difficulty === 'lider'
                      ? 'bg-[#FFFDF7] text-[#14281D] shadow-sm'
                      : 'text-[#4B5B50] hover:text-[#14281D]'
                  }`}
                >
                  Líder Máster
                </button>
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3 pt-5 border-t border-[#14281D]/10">
            <button
              type="button"
              onClick={() => onStartExpedition(activeClass.id)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-[#FFFDF7] text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Iniciar: {activeClass.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {hasSavedExpedition && (
              <button
                type="button"
                onClick={onResumeExpedition}
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-xl border border-[#14281D]/25 bg-[#F6F3EA] hover:bg-[#EAE4D3] text-[#14281D] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Continuar Trilha
              </button>
            )}
          </div>
        </div>

        {/* Hero Visual Panel */}
        <div className="lg:col-span-6 relative overflow-hidden rounded-2xl border border-[#14281D]/15 bg-[#14281D] min-h-[300px]">
          <img
            src={GENERATED_IMAGES.heroCamp}
            alt="Acampamento de Desbravadores em vale arborizado com torre de pioneiria e fogueira"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover lg:h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A12]/85 via-[#0D1A12]/25 to-transparent flex flex-col justify-end p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-200 mb-1.5">
              <span>{completedClassIds.length}/{PATHFINDER_CLASSES.length} classes concluídas</span>
              <span aria-hidden="true">·</span>
              <span>Regulares, Avançadas, Agrupadas e Líder Master</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">Recorde: {bestScore} pts</span>
            </div>
            <p className="text-sm sm:text-base font-medium text-[#FFFDF7] max-w-lg">
              Gerencie energia, suprimentos e moral da unidade na expedição específica da sua classe.
            </p>
          </div>
        </div>
      </section>

      {/* Unit Leaderboard (Placar de Líderes) */}
      <UnitLeaderboard
        unitScores={unitScores}
        selectedMascotId={selectedMascot.id}
        onSelectMascot={onSelectMascot}
        onResetScores={onResetUnitScores}
      />

      {/* Practice Arcade Cards (Treino Direto das 4 Áreas) */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#14281D]">
              Treino de Especialidades
            </h2>
            <p className="text-sm text-[#4B5B50] mt-1">
              Pratique qualquer desafio individualmente para afiar as habilidades da sua unidade.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Bússola */}
          <button
            type="button"
            onClick={() => onLaunchPractice('compass')}
            className="group text-left rounded-2xl border border-[#14281D]/12 bg-[#FFFDF7] overflow-hidden hover:border-[#14281D]/35 transition-colors cursor-pointer flex flex-col"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#1E3A2B]">
              <img
                src={GENERATED_IMAGES.compassMap}
                alt="Bússola de orientação sobre mapa topográfico"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="text-xs text-[#526458] mb-1">Orientação · Azimute</div>
                <h3 className="font-display text-lg font-bold text-[#14281D]">
                  Bússola e Mapa
                </h3>
                <p className="text-xs leading-relaxed text-[#4B5B50] mt-1">
                  Navegue pelo terreno seguindo graus e pontos cardeais desviando de rios e penhascos.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
                <Compass className="w-4 h-4" />
                <span>Treinar Orientação</span>
              </div>
            </div>
          </button>

          {/* Card 2: Nós e Amarras */}
          <button
            type="button"
            onClick={() => onLaunchPractice('knots')}
            className="group text-left rounded-2xl border border-[#14281D]/12 bg-[#FFFDF7] overflow-hidden hover:border-[#14281D]/35 transition-colors cursor-pointer flex flex-col"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#5C3A1B]">
              <img
                src={GENERATED_IMAGES.knotsRope}
                alt="Cordas de sisal e escalada com nós tradicionais"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="text-xs text-[#526458] mb-1">Pioneiria · Salvamento</div>
                <h3 className="font-display text-lg font-bold text-[#14281D]">
                  Nós e Amarras
                </h3>
                <p className="text-xs leading-relaxed text-[#4B5B50] mt-1">
                  Identifique o nó certo para cada missão e ordene os passos de confecção na corda.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B45309]">
                <Award className="w-4 h-4" />
                <span>Treinar Nós</span>
              </div>
            </div>
          </button>

          {/* Card 3: Fogueiras e Mochila */}
          <button
            type="button"
            onClick={() => onLaunchPractice('campfire')}
            className="group text-left rounded-2xl border border-[#14281D]/12 bg-[#FFFDF7] overflow-hidden hover:border-[#14281D]/35 transition-colors cursor-pointer flex flex-col"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#14281D]">
              <img
                src={GENERATED_IMAGES.badgesPatch}
                alt="Insígnias bordadas de acampamento, fogueira e barraca"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="text-xs text-[#526458] mb-1">Campismo · Sobrevivência</div>
                <h3 className="font-display text-lg font-bold text-[#14281D]">
                  Fogueira e Mochila
                </h3>
                <p className="text-xs leading-relaxed text-[#4B5B50] mt-1">
                  Monte a fogueira ideal com segurança e prepare a mochila respeitando o limite de peso.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DC2626]">
                <Flame className="w-4 h-4" />
                <span>Treinar Campismo</span>
              </div>
            </div>
          </button>

          {/* Card 4: Voto, Lei e Ordem Unida */}
          <button
            type="button"
            onClick={() => onLaunchPractice('knowledge')}
            className="group text-left rounded-2xl border border-[#14281D]/12 bg-[#FFFDF7] overflow-hidden hover:border-[#14281D]/35 transition-colors cursor-pointer flex flex-col"
          >
            <div className="aspect-[4/3] w-full bg-[#14281D] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
              <svg viewBox="0 0 120 120" className="w-24 h-24" aria-hidden="true">
                <polygon
                  points="60,12 108,98 12,98"
                  fill="#DC2626"
                  stroke="#F59E0B"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <path
                  d="M60 36 L77 45 L77 67 C77 78 60 87 60 87 C60 87 43 78 43 67 L43 45 Z"
                  fill="#FFFDF7"
                  stroke="#14281D"
                  strokeWidth="3"
                />
                <path d="M60 44 L60 77 M50 56 L70 56" stroke="#1D4ED8" strokeWidth="4" strokeLinecap="round" />
              </svg>
              <span className="mt-2 text-xs font-semibold text-amber-200">
                Voto · Lei · Ordem Unida
              </span>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="text-xs text-[#526458] mb-1">Ideais · História · Saúde</div>
                <h3 className="font-display text-lg font-bold text-[#14281D]">
                  Desafio do Lenço
                </h3>
                <p className="text-xs leading-relaxed text-[#4B5B50] mt-1">
                  Teste seus conhecimentos sobre Voto, Lei, D1, Ordem Unida e Primeiros Socorros.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                <ShieldCheck className="w-4 h-4" />
                <span>Treinar Conhecimentos</span>
              </div>
            </div>
          </button>
        </div>
      </section>
    </main>
  );
};
