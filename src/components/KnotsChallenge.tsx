import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, X } from 'lucide-react';
import { type DifficultyLevel, type KnotChallengeItem } from '../data/pathfinderData';
import { KnotDiagram } from './KnotDiagram';
import { soundEngine } from '../utils/sound';

interface KnotsChallengeProps {
  knot: KnotChallengeItem;
  difficulty: DifficultyLevel;
  onComplete: (result: { success: boolean; scoreEarned: number; summary: string }) => void;
}

export const KnotsChallenge: React.FC<KnotsChallengeProps> = ({
  knot,
  difficulty,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'identify' | 'sequence' | 'done'>('identify');
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [identifyCorrect, setIdentifyCorrect] = useState<boolean>(false);
  const [chosenSlots, setChosenSlots] = useState<Array<string | null>>(() =>
    Array(knot.stepsInOrder.length).fill(null)
  );
  const [sequenceCorrect, setSequenceCorrect] = useState<boolean | null>(null);

  useEffect(() => {
    setPhase('identify');
    setSelectedName(null);
    setIdentifyCorrect(false);
    setChosenSlots(Array(knot.stepsInOrder.length).fill(null));
    setSequenceCorrect(null);
  }, [knot]);

  const nameOptions = useMemo(() => {
    const list = [knot.name, ...knot.wrongNames.slice(0, 3)];
    return [...list].sort((a, b) => a.localeCompare(b));
  }, [knot]);

  const shuffledSteps = useMemo(() => {
    return [...knot.stepsInOrder].sort((a, b) => {
      const hashA = a.length * 7 + a.charCodeAt(0);
      const hashB = b.length * 7 + b.charCodeAt(0);
      return hashA - hashB;
    });
  }, [knot]);

  const placedCount = chosenSlots.filter(Boolean).length;
  const allSlotsFilled = placedCount === knot.stepsInOrder.length;

  const handleSelectName = (option: string) => {
    if (phase !== 'identify') return;
    setSelectedName(option);
    const ok = option === knot.name;
    setIdentifyCorrect(ok);
    if (ok) {
      soundEngine.playSuccess();
    } else {
      soundEngine.playError();
    }
  };

  const handleProceedToSequence = () => {
    soundEngine.playClick();
    setPhase('sequence');
  };

  const handlePickStep = (step: string) => {
    if (phase !== 'sequence' || sequenceCorrect !== null) return;
    const existingIdx = chosenSlots.indexOf(step);
    if (existingIdx !== -1) {
      handleRemoveStep(existingIdx);
      return;
    }

    const firstEmptyIdx = chosenSlots.findIndex((item) => item === null);
    if (firstEmptyIdx === -1) return;

    soundEngine.playClick();
    setChosenSlots((prev) => {
      const next = [...prev];
      next[firstEmptyIdx] = step;
      return next;
    });
  };

  const handleRemoveStep = (slotIdx: number) => {
    if (phase !== 'sequence' || sequenceCorrect !== null) return;
    if (chosenSlots[slotIdx] === null) return;
    soundEngine.playClick();
    setChosenSlots((prev) => {
      const next = [...prev];
      next[slotIdx] = null;
      return next;
    });
  };

  const handleConfirmSequence = () => {
    if (phase !== 'sequence' || !allSlotsFilled) return;
    const allCorrect = chosenSlots.every((val, idx) => val === knot.stepsInOrder[idx]);
    setSequenceCorrect(allCorrect);
    setPhase('done');
    if (allCorrect) {
      soundEngine.playSuccess();
    } else {
      soundEngine.playError();
    }
  };

  const handleResetSequence = () => {
    soundEngine.playClick();
    setChosenSlots(Array(knot.stepsInOrder.length).fill(null));
  };

  const totalScore = (identifyCorrect ? 75 : 20) + (sequenceCorrect ? 85 : 25);

  return (
    <div className="rounded-2xl border border-[#14281D]/15 bg-[#FFFDF7] p-5 sm:p-7 space-y-6">
      <div className="border-b border-[#14281D]/10 pb-4">
        <div className="text-xs font-medium text-[#526458]">
          Nós e Amarras · {knot.category}
        </div>
        <h2 className="font-display text-2xl font-bold text-[#14281D] mt-0.5">
          Oficina de Cabos e Pioneiria
        </h2>
        <p className="text-sm text-[#4B5B50] mt-1">{knot.scenario}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-3">
          {difficulty === 'iniciante' || phase !== 'identify' ? (
            <KnotDiagram knotId={knot.id} />
          ) : (
            <div className="flex h-44 flex-col items-center justify-center rounded-xl border border-[#14281D]/15 bg-[#EFE9D8] p-5 text-center">
              <span className="font-display text-base font-bold text-[#14281D]">
                Modo Líder Máster
              </span>
              <span className="text-xs text-[#526458] mt-1 max-w-xs">
                Identifique o nó apenas pela situação de campo. O diagrama será revelado após a escolha.
              </span>
            </div>
          )}

          <div className="rounded-xl border border-[#14281D]/12 bg-[#F6F3EA] p-4 text-xs leading-relaxed text-[#3B4C41]">
            <strong className="text-[#14281D]">Dica de campo: </strong>
            {knot.keyTip}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          {phase === 'identify' && (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-[#14281D]">
                1. Qual nó resolve esta situação?
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {nameOptions.map((opt) => {
                  const isSelected = selectedName === opt;
                  const isCorrectOpt = opt === knot.name;
                  let style =
                    'border-[#14281D]/15 bg-[#F6F3EA] text-[#14281D] hover:border-[#14281D]/45';
                  if (selectedName) {
                    if (isCorrectOpt) {
                      style = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
                    } else if (isSelected) {
                      style = 'border-red-600 bg-red-50 text-red-950';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={selectedName !== null}
                      onClick={() => handleSelectName(opt)}
                      className={`min-h-[48px] rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedName && (
                <div className="space-y-3 pt-2">
                  <div
                    className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
                      identifyCorrect
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-red-200 bg-red-50 text-red-900'
                    }`}
                  >
                    {identifyCorrect ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 text-red-700" />
                    )}
                    <span>
                      {identifyCorrect
                        ? `Exato! O ${knot.name} é a escolha segura para esta aplicação.`
                        : `O nó indicado para este caso é o ${knot.name}.`}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleProceedToSequence}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#14281D] hover:bg-[#1E3A2B] text-[#FFFDF7] text-sm font-bold cursor-pointer"
                  >
                    Avançar para Montagem do Nó
                  </button>
                </div>
              )}
            </div>
          )}

          {(phase === 'sequence' || phase === 'done') && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#14281D]">
                    2. Ordene a execução do {knot.name}
                  </h3>
                  {phase === 'sequence' && (
                    <p className="text-xs text-[#526458] mt-0.5">
                      Monte a sequência abaixo. Se notar algum erro, remova qualquer passo antes de confirmar.
                    </p>
                  )}
                </div>
                {phase === 'sequence' && placedCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetSequence}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#4B5B50] hover:text-[#14281D] cursor-pointer min-h-[36px] px-2 shrink-0 whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Refazer</span>
                  </button>
                )}
              </div>

              {/* Chosen Slots */}
              <div className="space-y-2">
                {knot.stepsInOrder.map((_, idx) => {
                  const placed = chosenSlots[idx];
                  const isStepRight = phase === 'done' && placed === knot.stepsInOrder[idx];
                  return (
                    <div
                      key={idx}
                      className={`rounded-xl border px-3.5 py-2.5 text-sm flex items-center justify-between gap-3 ${
                        phase === 'done'
                          ? isStepRight
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                            : 'border-red-300 bg-red-50 text-red-950'
                          : placed
                          ? 'border-[#14281D]/30 bg-[#EFE9D8] text-[#14281D]'
                          : 'border-dashed border-[#14281D]/20 bg-[#FAF7EF] text-[#738377]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="font-mono-tabular text-xs font-bold pt-0.5 shrink-0">
                          {idx + 1}º
                        </span>
                        <span className="leading-snug">
                          {placed ?? 'Selecione o passo correspondente abaixo...'}
                        </span>
                      </div>

                      {phase === 'sequence' && placed && (
                        <button
                          type="button"
                          onClick={() => handleRemoveStep(idx)}
                          aria-label={`Remover ${idx + 1}º passo`}
                          title="Remover passo"
                          className="inline-flex items-center gap-1 min-h-[36px] px-2.5 rounded-lg border border-[#14281D]/20 bg-[#FFFDF7] hover:bg-red-50 hover:border-red-300 hover:text-red-800 text-xs font-semibold text-[#4B5B50] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Remover</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Available Steps */}
              {phase === 'sequence' && (
                <div className="space-y-3 pt-1">
                  <div className="text-xs font-semibold text-[#526458]">
                    Toque nos passos disponíveis para preencher a ordem (toque novamente para remover):
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {shuffledSteps.map((step) => {
                      const slotIndex = chosenSlots.indexOf(step);
                      const alreadyChosen = slotIndex !== -1;
                      return (
                        <button
                          key={step}
                          type="button"
                          onClick={() => handlePickStep(step)}
                          className={`min-h-[44px] rounded-xl border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                            alreadyChosen
                              ? 'border-[#14281D]/25 bg-[#E6E0CE]/70 text-[#526458] hover:border-red-300 hover:bg-red-50/70 hover:text-red-900'
                              : 'border-[#14281D]/15 bg-[#F6F3EA] hover:border-[#14281D]/45 text-[#14281D]'
                          }`}
                        >
                          <span>{step}</span>
                          {alreadyChosen && (
                            <span className="font-mono-tabular text-xs font-bold shrink-0 whitespace-nowrap">
                              {slotIndex + 1}º · Remover
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    disabled={!allSlotsFilled}
                    onClick={handleConfirmSequence}
                    className="w-full min-h-[44px] rounded-xl bg-[#14281D] hover:bg-[#1E3A2B] disabled:bg-[#14281D]/25 disabled:text-[#526458] disabled:cursor-not-allowed text-[#FFFDF7] text-sm font-bold transition-colors cursor-pointer"
                  >
                    {allSlotsFilled
                      ? 'Confirmar Montagem do Nó'
                      : `Complete todos os ${knot.stepsInOrder.length} passos para confirmar (${placedCount}/${knot.stepsInOrder.length})`}
                  </button>
                </div>
              )}

              {phase === 'done' && (
                <div className="space-y-3 pt-1">
                  <div
                    className={`rounded-xl border px-4 py-3 text-sm ${
                      sequenceCorrect
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-amber-200 bg-amber-50 text-amber-950'
                    }`}
                  >
                    {sequenceCorrect
                      ? `Perfeito! O ${knot.name} foi confeccionado na ordem exata.`
                      : `Sequência padrão do ${knot.name}: ${knot.stepsInOrder.join(' → ')}`}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onComplete({
                        success: identifyCorrect && Boolean(sequenceCorrect),
                        scoreEarned: totalScore,
                        summary: `Nó trabalhado: ${knot.name}.`,
                      })
                    }
                    className="w-full min-h-[44px] rounded-xl bg-[#D97706] hover:bg-[#B45309] text-[#FFFDF7] text-sm font-bold cursor-pointer"
                  >
                    Concluir Estação (+{totalScore} pts)
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
