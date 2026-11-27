import React from 'react';
import { Award, RotateCcw, Home, ArrowRight } from 'lucide-react';
import {
  MERIT_BADGES,
  PATHFINDER_CLASSES,
  getClassTierLabel,
  type PathfinderClass,
  type UnitMascot,
} from '../data/pathfinderData';
import { ExpeditionLog, type ExpeditionLogEntry } from './ExpeditionLog';

interface GameSummaryModalProps {
  victory: boolean;
  mascot: UnitMascot;
  expeditionClass: PathfinderClass;
  expeditionTitle: string;
  score: number;
  stationsCleared: number;
  totalStations: number;
  earnedBadgeIdsThisRun: string[];
  expeditionLog: ExpeditionLogEntry[];
  reason: string;
  onPlayAgain: () => void;
  onStartNextClass?: (nextClassId: string) => void;
  onBackHome: () => void;
}

export const GameSummaryModal: React.FC<GameSummaryModalProps> = ({
  victory,
  mascot,
  expeditionClass,
  expeditionTitle,
  score,
  stationsCleared,
  totalStations,
  earnedBadgeIdsThisRun,
  expeditionLog,
  reason,
  onPlayAgain,
  onStartNextClass,
  onBackHome,
}) => {
  const earnedBadges = MERIT_BADGES.filter((b) => earnedBadgeIdsThisRun.includes(b.id));
  const currentIdx = PATHFINDER_CLASSES.findIndex((c) => c.id === expeditionClass.id);
  const nextClass =
    currentIdx >= 0 && currentIdx < PATHFINDER_CLASSES.length - 1
      ? PATHFINDER_CLASSES[currentIdx + 1]
      : null;

  return (
    <div className="mx-auto max-w-[880px] py-6 space-y-6">
      <div className="rounded-2xl border border-[#14281D]/15 bg-[#FFFDF7] p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="space-y-2 border-b border-[#14281D]/10 pb-5">
          <div className="text-xs font-semibold text-[#B45309]">
            {victory ? 'Investidura da Classe Concluída' : 'Expedição Encerrada'} · {mascot.name} · {expeditionTitle}
          </div>
          <h1 className="font-display text-3xl font-extrabold text-[#14281D]">
            {victory
              ? `Parabéns! Expedição ${expeditionClass.name} concluída!`
              : 'A unidade precisou retornar à base'}
          </h1>
          <p className="text-sm text-[#4B5B50] leading-relaxed">{reason}</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[#14281D]/12 bg-[#F6F3EA] p-4">
            <div className="text-xs text-[#526458]">Pontuação Final</div>
            <div className="font-mono-tabular text-2xl font-bold text-[#14281D] mt-1">
              {score} pts
            </div>
          </div>
          <div className="rounded-xl border border-[#14281D]/12 bg-[#F6F3EA] p-4">
            <div className="text-xs text-[#526458]">Estações Superadas</div>
            <div className="font-mono-tabular text-2xl font-bold text-[#14281D] mt-1">
              {stationsCleared}/{totalStations}
            </div>
          </div>
          <div className="rounded-xl border border-[#14281D]/12 bg-[#F6F3EA] p-4">
            <div className="text-xs text-[#526458]">
              {getClassTierLabel(expeditionClass.tier)}
            </div>
            <div
              className="font-display text-xl sm:text-2xl font-bold mt-1 leading-tight"
              style={{ color: expeditionClass.colorHex }}
            >
              {expeditionClass.name}
            </div>
          </div>
        </div>

        {/* Earned Badges */}
        <div className="space-y-3">
          <h2 className="font-display text-lg font-bold text-[#14281D]">
            Especialidades conquistadas nesta trilha ({earnedBadges.length})
          </h2>
          {earnedBadges.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {earnedBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="flex items-center gap-3 rounded-xl border border-[#14281D]/12 bg-[#F6F3EA] p-3"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: badge.colorHex }}
                  >
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#14281D]">{badge.name}</div>
                    <div className="text-xs text-[#526458]">{badge.area}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#526458]">
              Conclua estações com bom desempenho para desbloquear novas especialidades.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#14281D]/10">
          {victory && nextClass && onStartNextClass && (
            <button
              type="button"
              onClick={() => onStartNextClass(nextClass.id)}
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-[#FFFDF7] text-sm font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Avançar para {nextClass.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onPlayAgain}
            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-[#FFFDF7] text-sm font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Jogar Novamente</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[44px] px-5 py-2.5 rounded-xl border border-[#14281D]/20 bg-[#F6F3EA] hover:bg-[#EAE4D3] text-[#14281D] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Home className="w-4 h-4" />
            <span>Voltar ao Início</span>
          </button>
        </div>
      </div>

      <ExpeditionLog entries={expeditionLog} compactHeader />
    </div>
  );
};
