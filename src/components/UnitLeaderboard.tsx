import React, { useMemo, useState } from 'react';
import { Trophy, Medal, Check, RotateCcw } from 'lucide-react';
import { UNIT_MASCOTS, type UnitMascot } from '../data/pathfinderData';

export interface UnitLeaderboardRecord {
  totalPoints: number;
  expeditionsCompleted: number;
  expeditionsPlayed: number;
  bestRunScore: number;
  lastPlayedClass?: string;
}

export type UnitScoresMap = Record<string, UnitLeaderboardRecord>;

interface UnitLeaderboardProps {
  unitScores: UnitScoresMap;
  selectedMascotId: string;
  onSelectMascot: (mascot: UnitMascot) => void;
  onResetScores: () => void;
}

export const UnitLeaderboard: React.FC<UnitLeaderboardProps> = ({
  unitScores,
  selectedMascotId,
  onSelectMascot,
  onResetScores,
}) => {
  const [confirmingReset, setConfirmingReset] = useState<boolean>(false);
  const rankedUnits = useMemo(() => {
    return UNIT_MASCOTS.map((mascot) => {
      const record = unitScores[mascot.id] ?? {
        totalPoints: 0,
        expeditionsCompleted: 0,
        expeditionsPlayed: 0,
        bestRunScore: 0,
      };
      return { mascot, record };
    }).sort((a, b) => {
      if (b.record.totalPoints !== a.record.totalPoints) {
        return b.record.totalPoints - a.record.totalPoints;
      }
      if (b.record.expeditionsCompleted !== a.record.expeditionsCompleted) {
        return b.record.expeditionsCompleted - a.record.expeditionsCompleted;
      }
      if (b.record.bestRunScore !== a.record.bestRunScore) {
        return b.record.bestRunScore - a.record.bestRunScore;
      }
      return a.mascot.name.localeCompare(b.mascot.name, 'pt-BR');
    });
  }, [unitScores]);

  const totalClubPoints = useMemo(
    () => rankedUnits.reduce((sum, item) => sum + item.record.totalPoints, 0),
    [rankedUnits]
  );

  const leader = rankedUnits[0];
  const hasAnyScore = totalClubPoints > 0;
  const hasAnyData = rankedUnits.some(
    ({ record }) =>
      record.totalPoints > 0 ||
      record.expeditionsPlayed > 0 ||
      record.expeditionsCompleted > 0 ||
      record.bestRunScore > 0
  );

  return (
    <section
      aria-label="Placar de Líderes das Unidades"
      className="rounded-2xl border border-[#14281D]/12 bg-[#FFFDF7] p-5 sm:p-7 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#14281D]/10 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#526458]">
            <span>Ranking Geral</span>
            <span aria-hidden="true">·</span>
            <span>6 Unidades do Clube</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              Total acumulado: {totalClubPoints.toLocaleString('pt-BR')} pts
            </span>
          </div>
          <h2 className="font-display text-2xl font-bold text-[#14281D]">
            Placar de Líderes
          </h2>
          <p className="text-sm text-[#4B5B50]">
            Unidades classificadas pela soma de pontos conquistados em todas as expedições. Toque em uma unidade para selecioná-la.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:justify-end shrink-0">
          {hasAnyScore && leader && (
            <div className="text-left sm:text-right">
              <div className="text-xs text-[#526458]">Unidade Líder</div>
              <div className="inline-flex items-center gap-1.5 font-display text-base font-bold text-[#B45309] mt-0.5">
                <Trophy className="w-4 h-4 shrink-0" />
                <span>{leader.mascot.name}</span>
              </div>
            </div>
          )}

          {confirmingReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetScores();
                  setConfirmingReset(false);
                }}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Confirmar reset</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#14281D]/20 bg-[#F6F3EA] hover:bg-[#EAE4D3] text-[#14281D] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={!hasAnyData}
              onClick={() => setConfirmingReset(true)}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#14281D]/20 bg-[#F6F3EA] hover:bg-[#EAE4D3] disabled:opacity-45 disabled:cursor-not-allowed text-xs font-semibold text-[#14281D] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span>Resetar pontuação</span>
            </button>
          )}
        </div>
      </div>

      {/* Desktop Header Row */}
      <div className="hidden md:grid md:grid-cols-12 gap-4 px-3 text-xs font-semibold text-[#526458]">
        <div className="col-span-1">Pos.</div>
        <div className="col-span-5">Unidade</div>
        <div className="col-span-2 text-right">Concluídas</div>
        <div className="col-span-2 text-right">Melhor Trilha</div>
        <div className="col-span-2 text-right">Total Acumulado</div>
      </div>

      <ol className="divide-y divide-[#14281D]/10">
        {rankedUnits.map(({ mascot, record }, idx) => {
          const rank = idx + 1;
          const isSelected = mascot.id === selectedMascotId;
          const isLeaderWithPoints = rank === 1 && record.totalPoints > 0;

          return (
            <li key={mascot.id}>
              <button
                type="button"
                onClick={() => onSelectMascot(mascot)}
                className={`w-full text-left px-3 py-3.5 rounded-xl transition-colors cursor-pointer grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center ${
                  isSelected
                    ? 'bg-[#EFE9D8]'
                    : 'hover:bg-[#F6F3EA]'
                }`}
              >
                {/* Rank */}
                <div className="md:col-span-1 flex items-center gap-2">
                  {isLeaderWithPoints ? (
                    <Trophy className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
                  ) : rank <= 3 && record.totalPoints > 0 ? (
                    <Medal className="w-4 h-4 text-[#526458] shrink-0" aria-hidden="true" />
                  ) : null}
                  <span
                    className={`font-mono-tabular text-sm font-bold ${
                      isLeaderWithPoints ? 'text-[#B45309]' : 'text-[#14281D]'
                    }`}
                  >
                    {rank}º
                  </span>
                </div>

                {/* Unit Name + Motto / Active indicator */}
                <div className="md:col-span-5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-base font-bold text-[#14281D]">
                      {mascot.name}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D]">
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>Selecionada</span>
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[#526458] truncate mt-0.5">
                    {mascot.motto}
                    {record.lastPlayedClass ? ` · Última classe: ${record.lastPlayedClass}` : ''}
                  </div>
                </div>

                {/* Expeditions Completed */}
                <div className="md:col-span-2 flex md:block items-center justify-between text-xs md:text-right">
                  <span className="text-[#526458] md:hidden">Expedições concluídas</span>
                  <span className="font-mono-tabular font-semibold text-[#3B4C41]">
                    {record.expeditionsCompleted}
                    <span className="text-[#526458] font-normal">
                      {' '}
                      / {record.expeditionsPlayed} iniciadas
                    </span>
                  </span>
                </div>

                {/* Best Single Run */}
                <div className="md:col-span-2 flex md:block items-center justify-between text-xs md:text-right">
                  <span className="text-[#526458] md:hidden">Melhor trilha</span>
                  <span className="font-mono-tabular font-semibold text-[#3B4C41]">
                    {record.bestRunScore.toLocaleString('pt-BR')} pts
                  </span>
                </div>

                {/* Accumulated Points */}
                <div className="md:col-span-2 flex md:block items-center justify-between md:text-right">
                  <span className="text-xs text-[#526458] md:hidden">Total acumulado</span>
                  <span
                    className={`font-mono-tabular text-base font-bold ${
                      isLeaderWithPoints ? 'text-[#B45309]' : 'text-[#14281D]'
                    }`}
                  >
                    {record.totalPoints.toLocaleString('pt-BR')} pts
                  </span>
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      {!hasAnyScore && (
        <p className="text-xs text-[#526458] border-t border-[#14281D]/10 pt-3">
          Conclua estações ou eventos de expedição para registrar os primeiros pontos da sua unidade no placar geral.
        </p>
      )}
    </section>
  );
};
