import React, { useMemo, useState } from 'react';
import { BookOpen, ArrowUpDown, Compass, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { type ExpeditionResources } from './TrailMapBoard';

export interface ResourceDelta {
  energy: number;
  supplies: number;
  morale: number;
}

export interface ExpeditionLogEntry {
  id: string;
  stepNumber: number;
  kind: 'station' | 'event';
  title: string;
  decision: string;
  outcomeStatus: 'success' | 'partial' | 'neutral';
  pointsDelta: number;
  resourceDelta: ResourceDelta;
  resourcesAfter: ExpeditionResources;
  timestampLabel: string;
}

interface ExpeditionLogProps {
  entries: ExpeditionLogEntry[];
  className?: string;
  compactHeader?: boolean;
}

type LogFilter = 'all' | 'station' | 'event';

function formatDeltaValue(value: number): string {
  if (value > 0) return `+${value}`;
  return `${value}`;
}

function getDeltaToneClass(value: number): string {
  if (value > 0) return 'text-emerald-800';
  if (value < 0) return 'text-red-800';
  return 'text-[#526458]';
}

export const ExpeditionLog: React.FC<ExpeditionLogProps> = ({
  entries,
  className = '',
  compactHeader = false,
}) => {
  const [filter, setFilter] = useState<LogFilter>('all');
  const [newestFirst, setNewestFirst] = useState<boolean>(false);

  const totals = useMemo(() => {
    return entries.reduce(
      (acc, entry) => ({
        points: acc.points + entry.pointsDelta,
        energy: acc.energy + entry.resourceDelta.energy,
        supplies: acc.supplies + entry.resourceDelta.supplies,
        morale: acc.morale + entry.resourceDelta.morale,
      }),
      { points: 0, energy: 0, supplies: 0, morale: 0 }
    );
  }, [entries]);

  const visibleEntries = useMemo(() => {
    const filtered =
      filter === 'all' ? entries : entries.filter((entry) => entry.kind === filter);
    return newestFirst ? [...filtered].reverse() : filtered;
  }, [entries, filter, newestFirst]);

  return (
    <section
      aria-label="Diário de Bordo da Expedição"
      className={`rounded-2xl border border-[#14281D]/15 bg-[#FFFDF7] p-5 sm:p-6 space-y-5 ${className}`}
    >
      {/* Header & Controls */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#14281D]/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-[#526458]">
            <BookOpen className="w-4 h-4 text-[#B45309] shrink-0" />
            <span>Registro da Expedição</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              {entries.length} {entries.length === 1 ? 'registro' : 'registros'}
            </span>
          </div>
          <h2
            className={`font-display font-bold text-[#14281D] ${
              compactHeader ? 'text-lg' : 'text-xl'
            }`}
          >
            Diário de Bordo
          </h2>
          <p className="text-xs text-[#4B5B50]">
            Histórico cronológico das decisões tomadas, pontos conquistados e impacto nos recursos da unidade.
          </p>
        </div>

        {entries.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-lg bg-[#EAE4D3] p-1">
              {(
                [
                  { id: 'all', label: 'Tudo' },
                  { id: 'station', label: 'Estações' },
                  { id: 'event', label: 'Imprevistos' },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[34px] px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

            <button
              type="button"
              onClick={() => setNewestFirst((prev) => !prev)}
              className="min-h-[40px] px-3 py-2 rounded-lg border border-[#14281D]/15 bg-[#F6F3EA] hover:bg-[#EAE4D3] text-xs font-semibold text-[#14281D] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>{newestFirst ? 'Mais recentes' : 'Ordem cronológica'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Cumulative Summary Strip */}
      {entries.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-[#14281D]/10 pb-4">
          <div>
            <div className="text-xs text-[#526458]">Pontos no Diário</div>
            <div className="font-mono-tabular text-base font-bold text-[#14281D] mt-0.5">
              +{totals.points} pts
            </div>
          </div>
          <div>
            <div className="text-xs text-[#526458]">Saldo Energia</div>
            <div
              className={`font-mono-tabular text-base font-bold mt-0.5 ${getDeltaToneClass(
                totals.energy
              )}`}
            >
              {formatDeltaValue(totals.energy)}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#526458]">Saldo Suprimentos</div>
            <div
              className={`font-mono-tabular text-base font-bold mt-0.5 ${getDeltaToneClass(
                totals.supplies
              )}`}
            >
              {formatDeltaValue(totals.supplies)}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#526458]">Saldo Moral</div>
            <div
              className={`font-mono-tabular text-base font-bold mt-0.5 ${getDeltaToneClass(
                totals.morale
              )}`}
            >
              {formatDeltaValue(totals.morale)}
            </div>
          </div>
        </div>
      )}

      {/* Chronological Entries */}
      {entries.length === 0 ? (
        <div className="py-6 text-center space-y-1.5">
          <p className="text-sm font-semibold text-[#14281D]">
            Nenhuma etapa registrada ainda nesta expedição.
          </p>
          <p className="text-xs text-[#526458] max-w-md mx-auto leading-relaxed">
            Ao concluir uma estação ou escolher uma ação diante de um imprevisto na trilha, a decisão aparecerá aqui com os ganhos de pontos e variações de recursos.
          </p>
        </div>
      ) : visibleEntries.length === 0 ? (
        <div className="py-5 text-center text-xs text-[#526458]">
          Nenhum registro encontrado para o filtro selecionado.
        </div>
      ) : (
        <ol className="divide-y divide-[#14281D]/10">
          {visibleEntries.map((entry) => {
            const hasLoss =
              entry.resourceDelta.energy < 0 ||
              entry.resourceDelta.supplies < 0 ||
              entry.resourceDelta.morale < 0;

            return (
              <li key={entry.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                  {/* Left: Chronological step, title and decision */}
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#526458]">
                      <span className="font-mono-tabular font-bold text-[#14281D]">
                        #{String(entry.stepNumber).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#3B4C41]">
                        {entry.kind === 'station' ? (
                          <Compass className="w-3.5 h-3.5 text-[#15803D]" />
                        ) : (
                          <AlertTriangle className="w-3.5 h-3.5 text-[#B45309]" />
                        )}
                        <span>{entry.kind === 'station' ? 'Estação' : 'Imprevisto'}</span>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{entry.timestampLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`font-semibold ${
                          entry.outcomeStatus === 'success'
                            ? 'text-emerald-800'
                            : entry.outcomeStatus === 'partial'
                            ? 'text-amber-800'
                            : 'text-[#3B4C41]'
                        }`}
                      >
                        {entry.outcomeStatus === 'success'
                          ? 'Desempenho positivo'
                          : entry.outcomeStatus === 'partial'
                          ? 'Desgaste na etapa'
                          : 'Decisão registrada'}
                      </span>
                    </div>

                    <div className="font-display text-base font-bold text-[#14281D]">
                      {entry.title}
                    </div>

                    <p className="text-xs sm:text-sm text-[#4B5B50] leading-relaxed">
                      {entry.decision}
                    </p>
                  </div>

                  {/* Right: Points gained and resource deltas */}
                  <div className="md:text-right shrink-0 space-y-1.5 md:min-w-[240px]">
                    <div className="inline-flex md:justify-end items-center gap-1.5 font-mono-tabular text-sm font-bold text-[#14281D]">
                      {entry.pointsDelta > 0 ? (
                        <TrendingUp className="w-4 h-4 text-emerald-700 shrink-0" />
                      ) : hasLoss ? (
                        <TrendingDown className="w-4 h-4 text-red-700 shrink-0" />
                      ) : null}
                      <span>
                        {entry.pointsDelta > 0
                          ? `+${entry.pointsDelta} pts`
                          : `${entry.pointsDelta} pts`}
                      </span>
                    </div>

                    <div className="flex flex-wrap md:justify-end items-center gap-x-3 gap-y-1 text-xs font-mono-tabular">
                      <span className={getDeltaToneClass(entry.resourceDelta.energy)}>
                        Energia {formatDeltaValue(entry.resourceDelta.energy)}
                      </span>
                      <span className={getDeltaToneClass(entry.resourceDelta.supplies)}>
                        Suprimentos {formatDeltaValue(entry.resourceDelta.supplies)}
                      </span>
                      <span className={getDeltaToneClass(entry.resourceDelta.morale)}>
                        Moral {formatDeltaValue(entry.resourceDelta.morale)}
                      </span>
                    </div>

                    <div className="text-[11px] font-mono-tabular text-[#526458]">
                      Restante: E {entry.resourcesAfter.energy} · S {entry.resourcesAfter.supplies} · M{' '}
                      {entry.resourcesAfter.morale}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
};
