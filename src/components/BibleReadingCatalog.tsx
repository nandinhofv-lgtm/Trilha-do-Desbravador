import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckSquare, Square, ArrowRight } from 'lucide-react';
import { BIBLE_READING_TOPICS, PATHFINDER_CLASSES } from '../data/pathfinderData';

interface BibleReadingCatalogProps {
  onStartBibleQuiz: () => void;
  onStartClassExpedition: (classId: string) => void;
}

type TopicTierFilter = 'all' | 'regular' | 'avancada' | 'lideranca';

const BIBLE_STORAGE_KEY = 'trilha_desbravador_bible_topics_v1';

function loadReadTopicIds(): string[] {
  try {
    const raw = localStorage.getItem(BIBLE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

export const BibleReadingCatalog: React.FC<BibleReadingCatalogProps> = ({
  onStartBibleQuiz,
  onStartClassExpedition,
}) => {
  const [tierFilter, setTierFilter] = useState<TopicTierFilter>('all');
  const [readIds, setReadIds] = useState<string[]>(() => loadReadTopicIds());

  useEffect(() => {
    try {
      localStorage.setItem(BIBLE_STORAGE_KEY, JSON.stringify(readIds));
    } catch {
      // Ignore storage errors
    }
  }, [readIds]);

  const toggleRead = (topicId: string) => {
    setReadIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const visibleTopics = useMemo(() => {
    return BIBLE_READING_TOPICS.filter((topic) =>
      tierFilter === 'all' ? true : topic.tier === tierFilter
    );
  }, [tierFilter]);

  const regularCount = BIBLE_READING_TOPICS.filter((t) => t.tier === 'regular').length;
  const advancedCount = BIBLE_READING_TOPICS.filter((t) => t.tier === 'avancada').length;
  const leaderCount = BIBLE_READING_TOPICS.filter((t) => t.tier === 'lideranca').length;
  const regularReadCount = BIBLE_READING_TOPICS.filter(
    (t) => t.tier === 'regular' && readIds.includes(t.id)
  ).length;
  const advancedReadCount = BIBLE_READING_TOPICS.filter(
    (t) => t.tier === 'avancada' && readIds.includes(t.id)
  ).length;
  const leaderReadCount = BIBLE_READING_TOPICS.filter(
    (t) => t.tier === 'lideranca' && readIds.includes(t.id)
  ).length;

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 space-y-8">
      {/* Header Summary */}
      <section className="rounded-2xl border border-[#14281D]/15 bg-[#FFFDF7] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#526458]">
              <BookOpen className="w-4 h-4 text-[#B45309] shrink-0" />
              <span>Ano Bíblico e Devoção Matinal</span>
              <span aria-hidden="true">·</span>
              <span>{BIBLE_READING_TOPICS.length} Tópicos por Classe</span>
            </div>
            <h1 className="font-display text-3xl font-extrabold text-[#14281D]">
              Tópicos de Leitura Bíblica
            </h1>
            <p className="text-sm text-[#4B5B50] leading-relaxed">
              Explore as passagens bíblicas ligadas às classes regulares, avançadas e à trilha de Líder Master, registre suas leituras e teste seus conhecimentos.
            </p>
          </div>

          <button
            type="button"
            onClick={onStartBibleQuiz}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-[#FFFDF7] text-sm font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>Treinar Questões Bíblicas</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#14281D]/10">
          <div>
            <div className="text-xs text-[#526458]">Progresso Total</div>
            <div className="font-mono-tabular text-xl font-bold text-[#14281D] mt-0.5">
              {readIds.length}/{BIBLE_READING_TOPICS.length} lidos
            </div>
          </div>
          <div>
            <div className="text-xs text-[#526458]">Regulares</div>
            <div className="font-mono-tabular text-xl font-bold text-[#15803D] mt-0.5">
              {regularReadCount}/{regularCount}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#526458]">Avançadas</div>
            <div className="font-mono-tabular text-xl font-bold text-[#B45309] mt-0.5">
              {advancedReadCount}/{advancedCount}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#526458]">Líder Master</div>
            <div className="font-mono-tabular text-xl font-bold text-[#1E40AF] mt-0.5">
              {leaderReadCount}/{leaderCount}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EAE4D3] p-1">
          {(
            [
              { id: 'all', label: `Todos (${BIBLE_READING_TOPICS.length})` },
              { id: 'regular', label: `Regulares (${regularCount})` },
              { id: 'avancada', label: `Avançadas (${advancedCount})` },
              { id: 'lideranca', label: `Líder Master (${leaderCount})` },
            ] as const
          ).map((tab) => {
            const active = tierFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTierFilter(tab.id)}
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

        <div className="text-xs text-[#526458] font-mono-tabular">
          Exibindo {visibleTopics.length} de {BIBLE_READING_TOPICS.length} estudos
        </div>
      </div>

      {/* Topics Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleTopics.map((topic) => {
          const isRead = readIds.includes(topic.id);
          const classMeta = PATHFINDER_CLASSES.find((c) => c.id === topic.classId);

          return (
            <article
              key={topic.id}
              className={`rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors ${
                isRead
                  ? 'border-emerald-600/30 bg-[#FFFDF7]'
                  : 'border-[#14281D]/12 bg-[#FFFDF7]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#526458]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-bold"
                      style={{ color: classMeta?.colorHex ?? '#14281D' }}
                    >
                      {topic.className}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {topic.tier === 'lideranca'
                        ? 'Líder Master'
                        : topic.tier === 'avancada'
                        ? 'Avançada'
                        : 'Regular'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{topic.theme}</span>
                  </div>
                  <span className="font-mono-tabular font-semibold text-[#14281D]">
                    {topic.reference}
                  </span>
                </div>

                <h2 className="font-display text-xl font-bold text-[#14281D]">
                  {topic.title}
                </h2>

                <blockquote className="text-xs sm:text-sm italic text-[#3B4C41] bg-[#F6F3EA] rounded-xl px-4 py-3 leading-relaxed">
                  {topic.keyVerse}
                </blockquote>

                <p className="text-xs sm:text-sm text-[#4B5B50] leading-relaxed">
                  {topic.summary}
                </p>

                <div className="text-xs text-[#3B4C41] pt-1">
                  <strong className="text-[#14281D]">Aplicação na unidade: </strong>
                  {topic.reflection}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#14281D]/10">
                <button
                  type="button"
                  onClick={() => toggleRead(topic.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-lg border text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isRead
                      ? 'border-emerald-600/40 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                      : 'border-[#14281D]/20 bg-[#F6F3EA] text-[#14281D] hover:bg-[#EAE4D3]'
                  }`}
                >
                  {isRead ? (
                    <CheckSquare className="w-4 h-4 text-emerald-700 shrink-0" />
                  ) : (
                    <Square className="w-4 h-4 text-[#526458] shrink-0" />
                  )}
                  <span>{isRead ? 'Leitura concluída' : 'Marcar como lido'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onStartClassExpedition(topic.classId)}
                  className="min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-bold text-[#14281D] hover:bg-[#F6F3EA] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Ir para expedição {topic.className}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
};
