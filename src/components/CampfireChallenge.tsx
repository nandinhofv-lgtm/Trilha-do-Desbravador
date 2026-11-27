import React, { useMemo, useState } from 'react';
import { Flame, Backpack, CheckCircle2, AlertTriangle } from 'lucide-react';
import { type CampfireQuestion } from '../data/pathfinderData';
import { soundEngine } from '../utils/sound';

interface CampfireChallengeProps {
  challenge: CampfireQuestion;
  onComplete: (result: { success: boolean; scoreEarned: number; summary: string }) => void;
}

export const CampfireChallenge: React.FC<CampfireChallengeProps> = ({
  challenge,
  onComplete,
}) => {
  // Fire mode state
  const [selectedFireId, setSelectedFireId] = useState<string | null>(null);
  const [selectedSafetyId, setSelectedSafetyId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Backpack mode state
  const [packedIds, setPackedIds] = useState<string[]>([]);

  const totalWeight = useMemo(() => {
    if (!challenge.items) return 0;
    return challenge.items
      .filter((item) => packedIds.includes(item.id))
      .reduce((acc, item) => acc + item.weightKg, 0);
  }, [challenge.items, packedIds]);

  const toggleItem = (id: string) => {
    if (submitted) return;
    soundEngine.playClick();
    setPackedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const evaluateFire = () => {
    if (!selectedFireId || !selectedSafetyId) return;
    setSubmitted(true);
    const fireOk = selectedFireId === challenge.fireOptions?.[0].id;
    const safetyOk =
      challenge.safetyChoices?.find((s) => s.id === selectedSafetyId)?.isCorrect ?? false;
    if (fireOk && safetyOk) {
      soundEngine.playSuccess();
    } else {
      soundEngine.playError();
    }
  };

  const evaluateBackpack = () => {
    if (packedIds.length === 0) return;
    setSubmitted(true);
    const items = challenge.items ?? [];
    const selected = items.filter((it) => packedIds.includes(it.id));
    const essentialCount = selected.filter((it) => it.essential).length;
    const nonEssentialCount = selected.filter((it) => !it.essential).length;
    const weightOk = totalWeight <= (challenge.maxWeightKg ?? 8);
    if (weightOk && essentialCount >= (challenge.requiredCategoryCount ?? 5) && nonEssentialCount === 0) {
      soundEngine.playSuccess();
    } else {
      soundEngine.playError();
    }
  };

  if (challenge.mode === 'fire') {
    const fireOk = selectedFireId === challenge.fireOptions?.[0].id;
    const safetyOk =
      challenge.safetyChoices?.find((s) => s.id === selectedSafetyId)?.isCorrect ?? false;
    const isSuccess = submitted && fireOk && safetyOk;
    const score = isSuccess ? 160 : fireOk || safetyOk ? 90 : 40;

    return (
      <div className="rounded-2xl border border-[#14281D]/15 bg-[#FFFDF7] p-5 sm:p-7 space-y-6">
        <div className="border-b border-[#14281D]/10 pb-4">
          <div className="text-xs font-medium text-[#526458]">
            Fogueiras e Cozinha Mateira · Segurança
          </div>
          <h2 className="font-display text-2xl font-bold text-[#14281D] mt-0.5 flex items-center gap-2">
            <Flame className="w-6 h-6 text-[#D97706]" />
            <span>{challenge.title}</span>
          </h2>
          <p className="text-sm text-[#4B5B50] mt-1">{challenge.scenario}</p>
        </div>

        <div className="space-y-4">
          <h3 className="font-display text-base font-bold text-[#14281D]">
            1. Escolha a estrutura de fogueira mais adequada:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {challenge.fireOptions?.map((opt, idx) => {
              const active = selectedFireId === opt.id;
              const isTarget = idx === 0;
              let cardClass =
                'border-[#14281D]/15 bg-[#F6F3EA] hover:border-[#14281D]/45 text-[#14281D]';
              if (submitted) {
                if (isTarget) cardClass = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                else if (active) cardClass = 'border-red-600 bg-red-50 text-red-950';
              } else if (active) {
                cardClass = 'border-[#14281D] bg-[#14281D] text-[#FFFDF7]';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedFireId(opt.id);
                  }}
                  className={`rounded-xl border p-4 text-left transition-colors cursor-pointer flex flex-col justify-between gap-2 ${cardClass}`}
                >
                  <div>
                    <div className="font-display text-base font-bold">{opt.name}</div>
                    <p
                      className={`text-xs mt-1 leading-relaxed ${
                        active && !submitted ? 'text-amber-100' : 'text-[#4B5B50]'
                      }`}
                    >
                      {opt.structure}
                    </p>
                  </div>
                  <div
                    className={`text-[11px] font-semibold pt-2 border-t ${
                      active && !submitted
                        ? 'border-white/15 text-amber-300'
                        : 'border-[#14281D]/10 text-[#526458]'
                    }`}
                  >
                    Uso: {opt.bestUse}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-display text-base font-bold text-[#14281D]">
            2. Defina o procedimento obrigatório de segurança:
          </h3>
          <div className="space-y-2.5">
            {challenge.safetyChoices?.map((sc) => {
              const active = selectedSafetyId === sc.id;
              let rowClass =
                'border-[#14281D]/15 bg-[#F6F3EA] hover:border-[#14281D]/45 text-[#14281D]';
              if (submitted) {
                if (sc.isCorrect) rowClass = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                else if (active) rowClass = 'border-red-600 bg-red-50 text-red-950';
              } else if (active) {
                rowClass = 'border-[#14281D] bg-[#14281D] text-[#FFFDF7]';
              }

              return (
                <button
                  key={sc.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedSafetyId(sc.id);
                  }}
                  className={`w-full min-h-[48px] rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${rowClass}`}
                >
                  {sc.label}
                </button>
              );
            })}
          </div>
        </div>

        {!submitted ? (
          <button
            type="button"
            disabled={!selectedFireId || !selectedSafetyId}
            onClick={evaluateFire}
            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] disabled:opacity-45 text-[#FFFDF7] text-sm font-bold transition-colors cursor-pointer"
          >
            Confirmar Montagem da Fogueira
          </button>
        ) : (
          <div className="space-y-4">
            <div
              className={`rounded-xl border px-4 py-3 text-sm flex items-start gap-2.5 ${
                isSuccess
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-950'
              }`}
            >
              {isSuccess ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-700 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 shrink-0 text-amber-700 mt-0.5" />
              )}
              <span>{challenge.explanation}</span>
            </div>

            <button
              type="button"
              onClick={() =>
                onComplete({
                  success: isSuccess,
                  scoreEarned: score,
                  summary: `Fogueira avaliada: ${challenge.targetFireName}.`,
                })
              }
              className="w-full min-h-[44px] rounded-xl bg-[#14281D] hover:bg-[#1E3A2B] text-[#FFFDF7] text-sm font-bold cursor-pointer"
            >
              Concluir Estação (+{score} pts)
            </button>
          </div>
        )}
      </div>
    );
  }

  // Backpack Mode
  const items = challenge.items ?? [];
  const maxW = challenge.maxWeightKg ?? 7.0;
  const overWeight = totalWeight > maxW;
  const selectedItems = items.filter((i) => packedIds.includes(i.id));
  const essentialPicked = selectedItems.filter((i) => i.essential).length;
  const wrongPicked = selectedItems.filter((i) => !i.essential).length;
  const backpackSuccess =
    submitted &&
    !overWeight &&
    essentialPicked >= (challenge.requiredCategoryCount ?? 5) &&
    wrongPicked === 0;
  const backpackScore = backpackSuccess ? 160 : !overWeight && essentialPicked >= 4 ? 100 : 45;

  return (
    <div className="rounded-2xl border border-[#14281D]/15 bg-[#FFFDF7] p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#14281D]/10 pb-4">
        <div>
          <div className="text-xs font-medium text-[#526458]">
            Arte de Acampar · Preparo de Mochila
          </div>
          <h2 className="font-display text-2xl font-bold text-[#14281D] mt-0.5 flex items-center gap-2">
            <Backpack className="w-6 h-6 text-[#15803D]" />
            <span>{challenge.title}</span>
          </h2>
          <p className="text-sm text-[#4B5B50] mt-1 max-w-2xl">{challenge.scenario}</p>
        </div>

        <div className="rounded-xl border border-[#14281D]/15 bg-[#F6F3EA] px-4 py-2.5 text-right">
          <div className="text-xs text-[#526458]">Carga Atual / Limite</div>
          <div
            className={`font-mono-tabular text-lg font-bold ${
              overWeight ? 'text-[#DC2626]' : 'text-[#14281D]'
            }`}
          >
            {totalWeight.toFixed(1)} kg / {maxW.toFixed(1)} kg
          </div>
        </div>
      </div>

      {/* Weight Meter */}
      <div className="space-y-1.5">
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EAE4D3]">
          <div
            className={`h-full transition-all duration-200 ${
              overWeight ? 'bg-[#DC2626]' : 'bg-[#15803D]'
            }`}
            style={{ width: `${Math.min(100, (totalWeight / maxW) * 100)}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-xs text-[#526458]">
          <span>Selecione pelo menos {challenge.requiredCategoryCount ?? 5} itens essenciais sem excesso de peso.</span>
          <span className="font-mono-tabular">{packedIds.length} selecionados</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map((item) => {
          const picked = packedIds.includes(item.id);
          let style =
            'border-[#14281D]/15 bg-[#F6F3EA] text-[#14281D] hover:border-[#14281D]/45';
          if (submitted) {
            if (item.essential && picked) {
              style = 'border-emerald-600 bg-emerald-50 text-emerald-950';
            } else if (!item.essential && picked) {
              style = 'border-red-600 bg-red-50 text-red-950';
            } else if (item.essential && !picked) {
              style = 'border-amber-500 bg-amber-50 text-amber-950';
            }
          } else if (picked) {
            style = 'border-[#14281D] bg-[#14281D] text-[#FFFDF7]';
          }

          return (
            <button
              key={item.id}
              type="button"
              disabled={submitted}
              onClick={() => toggleItem(item.id)}
              className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer flex flex-col justify-between gap-2 min-h-[76px] ${style}`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm font-semibold leading-snug">{item.name}</span>
                <span
                  className={`font-mono-tabular text-xs font-bold shrink-0 ${
                    picked && !submitted ? 'text-amber-300' : 'text-[#526458]'
                  }`}
                >
                  {item.weightKg.toFixed(1)} kg
                </span>
              </div>
              {submitted && (
                <div className="text-[11px] leading-snug opacity-90">{item.reason}</div>
              )}
            </button>
          );
        })}
      </div>

      {!submitted ? (
        <button
          type="button"
          disabled={packedIds.length === 0}
          onClick={evaluateBackpack}
          className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] disabled:opacity-45 text-[#FFFDF7] text-sm font-bold transition-colors cursor-pointer"
        >
          Fechar Mochila e Conferir Peso
        </button>
      ) : (
        <div className="space-y-4">
          <div
            className={`rounded-xl border px-4 py-3 text-sm flex items-start gap-2.5 ${
              backpackSuccess
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-amber-200 bg-amber-50 text-amber-950'
            }`}
          >
            {backpackSuccess ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-700 mt-0.5" />
            ) : (
              <AlertTriangle className="w-5 h-5 shrink-0 text-amber-700 mt-0.5" />
            )}
            <span>
              {overWeight
                ? `A mochila ultrapassou o limite de ${maxW.toFixed(1)} kg! ${challenge.explanation}`
                : challenge.explanation}
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              onComplete({
                success: backpackSuccess,
                scoreEarned: backpackScore,
                summary: `Mochila finalizada com ${totalWeight.toFixed(1)} kg.`,
              })
            }
            className="w-full min-h-[44px] rounded-xl bg-[#14281D] hover:bg-[#1E3A2B] text-[#FFFDF7] text-sm font-bold cursor-pointer"
          >
            Concluir Estação (+{backpackScore} pts)
          </button>
        </div>
      )}
    </div>
  );
};
