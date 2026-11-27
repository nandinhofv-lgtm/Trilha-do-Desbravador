import React, { useState } from 'react';
import { CheckCircle2, XCircle, ShieldCheck } from 'lucide-react';
import { type KnowledgeQuestion } from '../data/pathfinderData';
import { soundEngine } from '../utils/sound';

interface KnowledgeChallengeProps {
  questions: KnowledgeQuestion[];
  stationTitle?: string;
  onComplete: (result: { success: boolean; scoreEarned: number; summary: string }) => void;
}

export const KnowledgeChallenge: React.FC<KnowledgeChallengeProps> = ({
  questions,
  stationTitle = 'Desafio do Lenço',
  onComplete,
}) => {
  const [index, setIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const current = questions[index];
  const isLast = index === questions.length - 1;

  const handleSelect = (optionIdx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(optionIdx);
    if (optionIdx === current.correctIndex) {
      soundEngine.playSuccess();
      setCorrectCount((c) => c + 1);
    } else {
      soundEngine.playError();
    }
  };

  const handleNext = () => {
    soundEngine.playClick();
    if (!isLast) {
      setIndex((i) => i + 1);
      setSelectedIdx(null);
    } else {
      const score = correctCount * 50 + (correctCount === questions.length ? 30 : 0);
      onComplete({
        success: correctCount >= Math.ceil(questions.length / 2),
        scoreEarned: Math.max(30, score),
        summary: `Acertou ${correctCount} de ${questions.length} questões de ideais e conhecimentos.`,
      });
    }
  };

  return (
    <div className="rounded-2xl border border-[#14281D]/15 bg-[#FFFDF7] p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#14281D]/10 pb-4">
        <div>
          <div className="text-xs font-medium text-[#526458]">
            {current.topic} · Questão {index + 1} de {questions.length}
          </div>
          <h2 className="font-display text-2xl font-bold text-[#14281D] mt-0.5 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#1D4ED8]" />
            <span>{stationTitle}</span>
          </h2>
        </div>

        <div className="text-sm font-mono-tabular text-[#14281D]">
          Acertos: <strong>{correctCount}/{questions.length}</strong>
        </div>
      </div>

      {/* Progress dots */}
      <div className="flex items-center gap-2">
        {questions.map((q, i) => (
          <div
            key={q.id}
            className={`h-2 flex-1 rounded-full transition-colors ${
              i < index
                ? 'bg-[#15803D]'
                : i === index
                ? 'bg-[#D97706]'
                : 'bg-[#E5DEC9]'
            }`}
          />
        ))}
      </div>

      <div className="space-y-4">
        <p className="font-display text-lg sm:text-xl font-bold text-[#14281D] leading-snug">
          {current.question}
        </p>

        <div className="grid grid-cols-1 gap-3">
          {current.options.map((opt, idx) => {
            const isSelected = selectedIdx === idx;
            const isRight = idx === current.correctIndex;
            let btnStyle =
              'border-[#14281D]/15 bg-[#F6F3EA] hover:border-[#14281D]/45 text-[#14281D]';
            if (selectedIdx !== null) {
              if (isRight) {
                btnStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
              } else if (isSelected) {
                btnStyle = 'border-red-600 bg-red-50 text-red-950';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={selectedIdx !== null}
                onClick={() => handleSelect(idx)}
                className={`min-h-[48px] rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer flex items-center gap-3 ${btnStyle}`}
              >
                <span className="font-mono-tabular text-xs font-bold opacity-70">
                  {String.fromCharCode(65 + idx)})
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      </div>

      {selectedIdx !== null && (
        <div className="space-y-4 pt-2">
          <div
            className={`rounded-xl border px-4 py-3 text-sm flex items-start gap-2.5 ${
              selectedIdx === current.correctIndex
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-900'
            }`}
          >
            {selectedIdx === current.correctIndex ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-700 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 shrink-0 text-red-700 mt-0.5" />
            )}
            <span>{current.explanation}</span>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="w-full min-h-[44px] rounded-xl bg-[#14281D] hover:bg-[#1E3A2B] text-[#FFFDF7] text-sm font-bold cursor-pointer"
          >
            {isLast ? 'Concluir Estação' : 'Próxima Questão'}
          </button>
        </div>
      )}
    </div>
  );
};
