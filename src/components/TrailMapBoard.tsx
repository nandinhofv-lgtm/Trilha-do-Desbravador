import React, { useEffect, useState } from 'react';
import {
  Compass,
  Flame,
  ShieldCheck,
  Award,
  Volume2,
  VolumeX,
  Check,
  Lock,
  ArrowRight,
  RotateCcw,
  Lightbulb,
  AlertTriangle,
  ChevronRight,
  Map,
  CheckCircle2,
  BookOpen,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { ExpeditionLog, type ExpeditionLogEntry } from './ExpeditionLog';
import {
  CLASS_EXPEDITIONS,
  PATHFINDER_CLASSES,
  getClassTierLabel,
  getContextualQuickTips,
  type ClassExpedition,
  type ClassTier,
  type PathfinderClass,
  type TrailEvent,
  type TrailNode,
  type UnitMascot,
} from '../data/pathfinderData';

export interface ExpeditionResources {
  energy: number;
  supplies: number;
  morale: number;
}

interface TrailMapBoardProps {
  mascot: UnitMascot;
  selectedClass: PathfinderClass;
  expedition: ClassExpedition;
  completedClassIds: string[];
  currentStageIndex: number;
  completedStages: number[];
  score: number;
  resources: ExpeditionResources;
  expeditionLog: ExpeditionLogEntry[];
  soundEnabled: boolean;
  onToggleSound: () => void;
  activeEvent: TrailEvent | null;
  eventOutcome: string | null;
  onSelectEventChoice: (choiceIndex: number) => void;
  onDismissEvent: () => void;
  onStartStage: (stage: TrailNode) => void;
  onRestartExpedition: () => void;
  onSwitchClassExpedition: (classId: string) => void;
}

export const TrailMapBoard: React.FC<TrailMapBoardProps> = ({
  mascot,
  selectedClass,
  expedition,
  completedClassIds,
  currentStageIndex,
  completedStages,
  score,
  resources,
  expeditionLog,
  soundEnabled,
  onToggleSound,
  activeEvent,
  eventOutcome,
  onSelectEventChoice,
  onDismissEvent,
  onStartStage,
  onRestartExpedition,
  onSwitchClassExpedition,
}) => {
  const stages = expedition.stages;
  const currentStage = stages[currentStageIndex];

  const tipContext = getContextualQuickTips(resources);
  const hasLowResource = tipContext.lowEnergy || tipContext.lowMorale || tipContext.lowSupplies;
  const [tipsExpanded, setTipsExpanded] = useState<boolean>(hasLowResource);
  const [logExpanded, setLogExpanded] = useState<boolean>(true);
  const [tipIndex, setTipIndex] = useState<number>(0);
  const [classSwitcherOpen, setClassSwitcherOpen] = useState<boolean>(false);
  const [switcherTier, setSwitcherTier] = useState<ClassTier>(selectedClass.tier);
  const [showAllModules, setShowAllModules] = useState<boolean>(false);
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSwitcherTier(selectedClass.tier);
    setShowAllModules(false);
    setExpandedModules({});
  }, [selectedClass.id, selectedClass.tier]);

  useEffect(() => {
    setTipIndex(0);
    if (tipContext.lowEnergy || tipContext.lowMorale || tipContext.lowSupplies) {
      setTipsExpanded(true);
    }
  }, [
    resources.energy,
    resources.morale,
    resources.supplies,
    tipContext.lowEnergy,
    tipContext.lowMorale,
    tipContext.lowSupplies,
  ]);

  const activeTip = tipContext.tips[tipIndex % tipContext.tips.length];

  const getResourceStatus = (value: number) => {
    if (value <= 35) return { label: 'Crítico', barClass: 'bg-red-400', textClass: 'text-red-300' };
    if (value <= 65) return { label: 'Atenção', barClass: 'bg-amber-400', textClass: 'text-amber-300' };
    return { label: 'Estável', barClass: 'bg-emerald-400', textClass: 'text-emerald-300' };
  };

  const energyStatus = getResourceStatus(resources.energy);
  const suppliesStatus = getResourceStatus(resources.supplies);
  const moraleStatus = getResourceStatus(resources.morale);

  const getResourceNamePt = (res: 'energy' | 'morale' | 'supplies' | 'general') => {
    if (res === 'energy') return 'Energia';
    if (res === 'morale') return 'Moral';
    if (res === 'supplies') return 'Suprimentos';
    return 'Estratégia';
  };

  const getIcon = (type: TrailNode['challengeType']) => {
    switch (type) {
      case 'compass':
        return <Compass className="w-4 h-4" />;
      case 'knots':
        return <Award className="w-4 h-4" />;
      case 'campfire':
        return <Flame className="w-4 h-4" />;
      case 'knowledge':
        return <ShieldCheck className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: TrailNode['challengeType']) => {
    switch (type) {
      case 'compass':
        return 'Bússola';
      case 'knots':
        return 'Nós';
      case 'campfire':
        return 'Campismo';
      case 'knowledge':
        return 'Ideais';
    }
  };

  return (
    <div className="space-y-6">
      {/* Unobtrusive Expedition HUD */}
      <div className="rounded-2xl border border-[#14281D]/15 bg-[#14281D] text-[#FFFDF7] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-4">
          <div>
            <div className="text-xs text-amber-200">
              {mascot.name} · {getClassTierLabel(selectedClass.tier)} · {selectedClass.name}
            </div>
            <h1 className="font-display text-2xl font-bold mt-0.5">
              {expedition.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setClassSwitcherOpen((prev) => !prev)}
              aria-expanded={classSwitcherOpen}
              className="min-h-[40px] px-3 py-2 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Map className="w-4 h-4" />
              <span>{classSwitcherOpen ? 'Fechar classes' : 'Trocar classe'}</span>
            </button>
            <button
              type="button"
              onClick={() => setLogExpanded((prev) => !prev)}
              aria-expanded={logExpanded}
              className={`min-h-[40px] px-3 py-2 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                logExpanded
                  ? 'border-white/35 bg-white/15 text-white hover:bg-white/25'
                  : 'border-white/20 text-white hover:bg-white/10'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span className="font-mono-tabular">
                {logExpanded ? `Ocultar diário (${expeditionLog.length})` : `Diário de Bordo (${expeditionLog.length})`}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setTipsExpanded((prev) => !prev)}
              aria-expanded={tipsExpanded}
              className={`min-h-[40px] px-3 py-2 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                hasLowResource
                  ? 'border-amber-400/60 bg-amber-500/20 text-amber-200 hover:bg-amber-500/30'
                  : 'border-white/20 text-white hover:bg-white/10'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              <span>{tipsExpanded ? 'Ocultar dicas' : 'Dicas rápidas'}</span>
            </button>
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Silenciar efeitos sonoros' : 'Ativar efeitos sonoros'}
              className="min-h-[40px] px-3 py-2 rounded-lg border border-white/20 hover:bg-white/10 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{soundEnabled ? 'Som ativo' : 'Sem som'}</span>
            </button>
            <button
              type="button"
              onClick={onRestartExpedition}
              className="min-h-[40px] px-3 py-2 rounded-lg border border-white/20 hover:bg-white/10 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-white/70">Energia</span>
              <span className={`font-medium ${energyStatus.textClass}`}>{energyStatus.label}</span>
            </div>
            <div className="font-mono-tabular text-lg font-bold mt-0.5">
              {resources.energy}/120
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className={`h-full transition-all ${energyStatus.barClass}`}
                style={{ width: `${Math.min(100, (resources.energy / 120) * 100)}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-white/70">Suprimentos</span>
              <span className={`font-medium ${suppliesStatus.textClass}`}>{suppliesStatus.label}</span>
            </div>
            <div className="font-mono-tabular text-lg font-bold mt-0.5">
              {resources.supplies}/120
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className={`h-full transition-all ${
                  resources.supplies <= 65 ? suppliesStatus.barClass : 'bg-amber-400'
                }`}
                style={{ width: `${Math.min(100, (resources.supplies / 120) * 100)}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-white/70">Moral da Unidade</span>
              <span className={`font-medium ${moraleStatus.textClass}`}>{moraleStatus.label}</span>
            </div>
            <div className="font-mono-tabular text-lg font-bold mt-0.5">
              {resources.morale}/120
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className={`h-full transition-all ${
                  resources.morale <= 65 ? moraleStatus.barClass : 'bg-sky-400'
                }`}
                style={{ width: `${Math.min(100, (resources.morale / 120) * 100)}%` }}
              />
            </div>
          </div>

          <div>
            <div className="text-xs text-white/70">Pontos de Mérito</div>
            <div className="font-mono-tabular text-lg font-bold text-amber-300 mt-0.5">
              {score} pts
            </div>
            <div className="text-xs text-white/75 mt-1">
              Estação {Math.min(currentStageIndex + 1, stages.length)}/{stages.length}
            </div>
          </div>
        </div>
      </div>

      {/* Inline Class Expedition Switcher */}
      {classSwitcherOpen && (
        <section className="rounded-2xl border border-[#14281D]/15 bg-[#FFFDF7] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-[#14281D]">
                Selecionar Expedição por Classe
              </h2>
              <p className="text-xs text-[#4B5B50] mt-0.5">
                Escolha entre Regulares, Avançadas, Agrupadas ou Trilha de Líder Master.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EAE4D3] p-1">
              {(
                [
                  { id: 'regular', label: 'Regulares (6)' },
                  { id: 'avancada', label: 'Avançadas (6)' },
                  { id: 'agrupada', label: 'Agrupadas (2)' },
                  { id: 'lideranca', label: 'Líder Master (4)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSwitcherTier(tab.id)}
                  className={`min-h-[34px] px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    switcherTier === tab.id
                      ? 'bg-[#FFFDF7] text-[#14281D] shadow-sm'
                      : 'text-[#4B5B50] hover:text-[#14281D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PATHFINDER_CLASSES.filter((c) => c.tier === switcherTier).map((cls) => {
              const exp = CLASS_EXPEDITIONS.find((e) => e.classId === cls.id);
              const isCurrent = cls.id === selectedClass.id;
              const isDone = completedClassIds.includes(cls.id);
              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => {
                    setClassSwitcherOpen(false);
                    onSwitchClassExpedition(cls.id);
                  }}
                  className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                    isCurrent
                      ? 'border-[#14281D] bg-[#F0ECE0] ring-1 ring-[#14281D]'
                      : 'border-[#14281D]/15 bg-[#F6F3EA] hover:border-[#14281D]/45'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold truncate" style={{ color: cls.colorHex }}>
                      {cls.name}
                    </div>
                    <div className="text-xs text-[#526458] mt-0.5 font-mono-tabular">
                      {exp?.stages.length ?? 6} estações · {cls.age}
                    </div>
                    <div className="text-[11px] text-[#3B4C41] mt-1 line-clamp-2">
                      {exp?.summary}
                    </div>
                  </div>
                  {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Contextual Quick Tips System */}
      {tipsExpanded && activeTip && (
        <section
          aria-label="Dicas rápidas de cuidado com os recursos"
          className={`rounded-2xl border p-5 sm:p-6 transition-colors ${
            tipContext.isCritical
              ? 'border-red-300 bg-red-50 text-red-950'
              : hasLowResource
              ? 'border-amber-400/60 bg-[#FFFBEB] text-[#14281D]'
              : 'border-[#14281D]/15 bg-[#FFFDF7] text-[#14281D]'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                {tipContext.isCritical ? (
                  <AlertTriangle className="w-4 h-4 text-red-700 shrink-0" />
                ) : (
                  <Lightbulb className="w-4 h-4 text-[#B45309] shrink-0" />
                )}
                <span>
                  {tipContext.isCritical
                    ? 'Alerta Crítico de Recursos'
                    : hasLowResource
                    ? 'Atenção aos Recursos da Unidade'
                    : 'Dica Rápida da Trilha'}
                </span>
                <span aria-hidden="true">·</span>
                <span>Foco em {getResourceNamePt(activeTip.resource)}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">
                  {(tipIndex % tipContext.tips.length) + 1}/{tipContext.tips.length}
                </span>
              </div>

              <h2 className="font-display text-lg font-bold">{activeTip.title}</h2>
              <p className="text-sm leading-relaxed opacity-90">{activeTip.guidance}</p>
              <div className="text-xs font-semibold pt-0.5">
                Orientação prática: <span className="font-normal">{activeTip.actionNote}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setTipIndex((idx) => (idx + 1) % tipContext.tips.length)}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#14281D]/20 bg-[#FFFDF7] hover:bg-[#EAE4D3] text-xs font-semibold text-[#14281D] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Próxima dica</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Trail Event Intermission */}
      {activeEvent && (
        <div className="rounded-2xl border border-amber-500/40 bg-[#FFFDF7] p-6 space-y-4 shadow-sm">
          <div className="text-xs font-semibold text-[#B45309]">
            Imprevisto na Trilha
          </div>
          <h2 className="font-display text-2xl font-bold text-[#14281D]">
            {activeEvent.title}
          </h2>
          <p className="text-sm text-[#3B4C41] max-w-2xl leading-relaxed">
            {activeEvent.description}
          </p>

          {!eventOutcome ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {activeEvent.choices.map((choice, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelectEventChoice(idx)}
                  className="min-h-[52px] rounded-xl border border-[#14281D]/20 bg-[#F6F3EA] hover:border-[#14281D] hover:bg-[#EAE4D3] p-4 text-left text-sm font-semibold text-[#14281D] transition-colors cursor-pointer"
                >
                  {choice.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-4 pt-1">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
                {eventOutcome}
              </div>
              <button
                type="button"
                onClick={onDismissEvent}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#14281D] hover:bg-[#1E3A2B] text-[#FFFDF7] text-sm font-bold cursor-pointer"
              >
                Seguir para a Próxima Estação
              </button>
            </div>
          )}
        </div>
      )}

      {/* Class-specific Winding Trail Grid */}
      {!activeEvent && currentStage && (() => {
        const hasModules = stages.some((s) => Boolean(s.moduleClassName));
        const groupedModules: Array<{ name: string; nodes: TrailNode[] }> = [];
        if (hasModules) {
          for (const stage of stages) {
            const modName = stage.moduleClassName ?? selectedClass.name;
            const last = groupedModules[groupedModules.length - 1];
            if (!last || last.name !== modName) {
              groupedModules.push({ name: modName, nodes: [stage] });
            } else {
              last.nodes.push(stage);
            }
          }
        }

        const renderStageCard = (stage: TrailNode) => {
          const isDone = completedStages.includes(stage.index);
          const isCurrent = stage.index === currentStageIndex;
          const isLocked = !isDone && !isCurrent;

          return (
            <button
              key={stage.index}
              type="button"
              disabled={!isCurrent}
              onClick={() => isCurrent && onStartStage(stage)}
              className={`rounded-xl border p-4 text-left transition-all flex items-center justify-between gap-3 ${
                isCurrent
                  ? 'border-[#D97706] bg-[#FFFBEB] ring-2 ring-[#D97706]/25 cursor-pointer hover:bg-amber-50'
                  : isDone
                  ? 'border-emerald-600/30 bg-emerald-50/70 text-emerald-950'
                  : 'border-[#14281D]/10 bg-[#F6F3EA]/70 text-[#738377] opacity-75'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-medium opacity-80">
                  <span className="font-mono-tabular">
                    {String(stage.index + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{getTypeLabel(stage.challengeType)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{stage.zone}</span>
                </div>
                <div className="font-display text-base font-bold mt-0.5 truncate text-[#14281D]">
                  {stage.title}
                </div>
              </div>

              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  isCurrent
                    ? 'bg-[#D97706] text-[#FFFDF7]'
                    : isDone
                    ? 'bg-[#15803D] text-[#FFFDF7]'
                    : 'bg-[#E5DEC9] text-[#526458]'
                }`}
              >
                {isDone ? (
                  <Check className="w-4 h-4" />
                ) : isLocked ? (
                  <Lock className="w-4 h-4" />
                ) : (
                  getIcon(stage.challengeType)
                )}
              </div>
            </button>
          );
        };

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 rounded-2xl border border-[#14281D]/15 bg-[#FFFDF7] p-5 sm:p-6 topo-pattern space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#14281D]">
                    Estações: {selectedClass.name}
                  </h2>
                  <p className="text-xs text-[#526458] mt-0.5">{expedition.summary}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {hasModules && (
                    <button
                      type="button"
                      onClick={() => setShowAllModules((prev) => !prev)}
                      className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[#14281D]/15 bg-[#F6F3EA] hover:bg-[#EAE4D3] text-xs font-semibold text-[#14281D] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {showAllModules ? 'Focar bloco atual' : 'Expandir todos os blocos'}
                    </button>
                  )}
                  <span className="text-xs text-[#526458] font-mono-tabular">
                    {completedStages.length}/{stages.length} concluídas
                  </span>
                </div>
              </div>

              {hasModules ? (
                <div className="space-y-3">
                  {groupedModules.map((mod, mIdx) => {
                    const modDoneCount = mod.nodes.filter((n) =>
                      completedStages.includes(n.index)
                    ).length;
                    const containsCurrent = mod.nodes.some((n) => n.index === currentStageIndex);
                    const isOpen =
                      showAllModules ||
                      (expandedModules[mod.name] ?? containsCurrent);

                    return (
                      <div
                        key={mod.name}
                        className="rounded-xl border border-[#14281D]/12 bg-[#FAF7EF]/90 p-3.5 sm:p-4 space-y-3"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedModules((prev) => ({
                              ...prev,
                              [mod.name]: !isOpen,
                            }))
                          }
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-3 text-left cursor-pointer min-h-[36px]"
                        >
                          <div className="flex flex-wrap items-center gap-2 min-w-0">
                            <span className="font-mono-tabular text-xs font-semibold text-[#526458]">
                              {String(mIdx + 1).padStart(2, '0')}.
                            </span>
                            <span className="font-display text-base font-bold text-[#14281D]">
                              Bloco {mod.name}
                            </span>
                            {containsCurrent && (
                              <span className="text-xs font-semibold text-[#B45309]">
                                · Em andamento
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-2 shrink-0 text-xs font-mono-tabular text-[#526458]">
                            <span>
                              {modDoneCount}/{mod.nodes.length}
                            </span>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-[#14281D]" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-[#14281D]" />
                            )}
                          </div>
                        </button>

                        {isOpen && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            {mod.nodes.map(renderStageCard)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {stages.map(renderStageCard)}
                </div>
              )}
            </div>

            {/* Active Stage Launch Panel */}
            <div className="lg:col-span-4 rounded-2xl border border-[#14281D]/15 bg-[#FFFDF7] p-5 sm:p-6 space-y-5">
              <div>
                <div className="text-xs font-medium text-[#B45309]">
                  Próxima Estação
                  {currentStage.moduleClassName ? ` · ${currentStage.moduleClassName}` : ''} ·{' '}
                  {currentStage.zone}
                </div>
                <h3 className="font-display text-2xl font-bold text-[#14281D] mt-1">
                  {currentStage.title}
                </h3>
                <p className="text-sm text-[#4B5B50] mt-2 leading-relaxed">
                  Superar esta estação garante até{' '}
                  <strong className="font-mono-tabular text-[#14281D]">
                    {currentStage.pointsReward} pontos
                  </strong>{' '}
                  na expedição {selectedClass.name}.
                </p>
              </div>

              <div className="rounded-xl border border-[#14281D]/10 bg-[#F6F3EA] p-4 space-y-2 text-xs text-[#3B4C41]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#14281D]">
                    Classe: {selectedClass.name}
                  </span>
                  <span className="text-[#526458]">
                    {getClassTierLabel(selectedClass.tier)}
                  </span>
                </div>
                <div>{selectedClass.description}</div>
                <div className="pt-2 border-t border-[#14281D]/10 space-y-1">
                  <div className="font-semibold text-[#14281D]">
                    Requisitos desta trilha ({selectedClass.possibleItems.length}):
                  </div>
                  <ul className="space-y-1 list-disc pl-4">
                    {selectedClass.possibleItems.slice(0, 5).map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                  {selectedClass.possibleItems.length > 5 && (
                    <div className="text-[11px] text-[#526458] pt-1">
                      + {selectedClass.possibleItems.length - 5} requisitos listados na aba Insígnias.
                    </div>
                  )}
                </div>
              </div>

            <button
              type="button"
              onClick={() => onStartStage(currentStage)}
              className="w-full min-h-[46px] rounded-xl bg-[#D97706] hover:bg-[#B45309] text-[#FFFDF7] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Entrar na Estação</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            </div>
          </div>
        );
      })()}

      {/* Expedition Log (Diário de Bordo) */}
      {logExpanded && <ExpeditionLog entries={expeditionLog} />}
    </div>
  );
};
