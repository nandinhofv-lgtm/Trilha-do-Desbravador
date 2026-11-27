import { useEffect, useState } from 'react';
import { ArrowLeft, Compass, Award, Flame, ShieldCheck, Volume2, VolumeX, Lightbulb, BookOpen } from 'lucide-react';
import { TopBar, type NavSection } from './components/TopBar';
import { TitleScreen } from './components/TitleScreen';
import { TrailMapBoard, type ExpeditionResources } from './components/TrailMapBoard';
import { type ExpeditionLogEntry } from './components/ExpeditionLog';
import { type UnitScoresMap } from './components/UnitLeaderboard';
import { CompassChallenge } from './components/CompassChallenge';
import { KnotsChallenge } from './components/KnotsChallenge';
import { CampfireChallenge } from './components/CampfireChallenge';
import { KnowledgeChallenge } from './components/KnowledgeChallenge';
import { BadgesCatalog } from './components/BadgesCatalog';
import { BibleReadingCatalog } from './components/BibleReadingCatalog';
import { GameSummaryModal } from './components/GameSummaryModal';
import {
  CAMPFIRE_CHALLENGES,
  COMPASS_MISSIONS,
  KNOWLEDGE_QUESTIONS,
  KNOT_CHALLENGES,
  PATHFINDER_CLASSES,
  TRAIL_EVENTS,
  UNIT_MASCOTS,
  getContextualQuickTips,
  getExpeditionForClass,
  type ChallengeType,
  type DifficultyLevel,
  type TrailEvent,
  type TrailNode,
  type UnitMascot,
} from './data/pathfinderData';
import { soundEngine } from './utils/sound';

interface PersistentStats {
  unlockedBadgeIds: string[];
  completedClassIds: string[];
  bestScore: number;
  expeditionsCompleted: number;
  unitScores: UnitScoresMap;
}

const STORAGE_KEY = 'trilha_desbravador_stats_v1';

function loadStats(): PersistentStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        unlockedBadgeIds: [],
        completedClassIds: [],
        bestScore: 0,
        expeditionsCompleted: 0,
        unitScores: {},
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistentStats>;
    return {
      unlockedBadgeIds: Array.isArray(parsed.unlockedBadgeIds) ? parsed.unlockedBadgeIds : [],
      completedClassIds: Array.isArray(parsed.completedClassIds) ? parsed.completedClassIds : [],
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      expeditionsCompleted: typeof parsed.expeditionsCompleted === 'number' ? parsed.expeditionsCompleted : 0,
      unitScores:
        parsed.unitScores && typeof parsed.unitScores === 'object' && !Array.isArray(parsed.unitScores)
          ? parsed.unitScores
          : {},
    };
  } catch {
    return {
      unlockedBadgeIds: [],
      completedClassIds: [],
      bestScore: 0,
      expeditionsCompleted: 0,
      unitScores: {},
    };
  }
}

function updateUnitScore(
  prevStats: PersistentStats,
  unitId: string,
  deltaPoints: number,
  runScore: number,
  opts?: { started?: boolean; completed?: boolean; className?: string }
): UnitScoresMap {
  const current = prevStats.unitScores[unitId] ?? {
    totalPoints: 0,
    expeditionsCompleted: 0,
    expeditionsPlayed: 0,
    bestRunScore: 0,
  };
  return {
    ...prevStats.unitScores,
    [unitId]: {
      totalPoints: current.totalPoints + Math.max(0, deltaPoints),
      expeditionsCompleted: current.expeditionsCompleted + (opts?.completed ? 1 : 0),
      expeditionsPlayed: current.expeditionsPlayed + (opts?.started ? 1 : 0),
      bestRunScore: Math.max(current.bestRunScore, runScore),
      lastPlayedClass: opts?.className ?? current.lastPlayedClass,
    },
  };
}

export default function App() {
  const [section, setSection] = useState<NavSection>('home');
  const [stats, setStats] = useState<PersistentStats>(() => loadStats());
  const [selectedMascot, setSelectedMascot] = useState<UnitMascot>(UNIT_MASCOTS[0]);
  const [selectedClassId, setSelectedClassId] = useState<string>(PATHFINDER_CLASSES[0].id);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('iniciante');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Expedition state
  const [expeditionActive, setExpeditionActive] = useState<boolean>(false);
  const [expeditionMascot, setExpeditionMascot] = useState<UnitMascot>(UNIT_MASCOTS[0]);
  const [currentStageIndex, setCurrentStageIndex] = useState<number>(0);
  const [completedStages, setCompletedStages] = useState<number[]>([]);
  const [score, setScore] = useState<number>(0);
  const [resources, setResources] = useState<ExpeditionResources>(UNIT_MASCOTS[0].startingBonus);
  const [activeStation, setActiveStation] = useState<TrailNode | null>(null);
  const [activeEvent, setActiveEvent] = useState<TrailEvent | null>(null);
  const [eventOutcome, setEventOutcome] = useState<string | null>(null);
  const [earnedBadgesThisRun, setEarnedBadgesThisRun] = useState<string[]>([]);
  const [expeditionLog, setExpeditionLog] = useState<ExpeditionLogEntry[]>([]);
  const [expeditionEnd, setExpeditionEnd] = useState<{ victory: boolean; reason: string } | null>(null);

  // Practice mode state
  const [practiceType, setPracticeType] = useState<ChallengeType | 'bible'>('compass');
  const [practiceRound, setPracticeRound] = useState<number>(0);
  const [practiceFeedback, setPracticeFeedback] = useState<string | null>(null);

  const selectedClass =
    PATHFINDER_CLASSES.find((c) => c.id === selectedClassId) ?? PATHFINDER_CLASSES[0];
  const currentExpedition = getExpeditionForClass(selectedClassId);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage quota errors
    }
  }, [stats]);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
    if (next) soundEngine.playClick();
  };

  const unlockBadge = (badgeId?: string) => {
    if (!badgeId) return;
    setEarnedBadgesThisRun((prev) => (prev.includes(badgeId) ? prev : [...prev, badgeId]));
    setStats((prev) => ({
      ...prev,
      unlockedBadgeIds: prev.unlockedBadgeIds.includes(badgeId)
        ? prev.unlockedBadgeIds
        : [...prev.unlockedBadgeIds, badgeId],
    }));
  };

  const startNewExpedition = (overrideClassId?: string) => {
    soundEngine.playClick();
    const targetClassId = overrideClassId ?? selectedClassId;
    if (overrideClassId) {
      setSelectedClassId(overrideClassId);
    }
    const targetClass =
      PATHFINDER_CLASSES.find((c) => c.id === targetClassId) ?? PATHFINDER_CLASSES[0];
    const targetExp = getExpeditionForClass(targetClassId);
    if (overrideClassId && targetExp.recommendedLevel) {
      setDifficulty(targetExp.recommendedLevel);
    }

    setExpeditionMascot(selectedMascot);
    setExpeditionActive(true);
    setCurrentStageIndex(0);
    setCompletedStages([]);
    setScore(0);
    setResources({ ...selectedMascot.startingBonus });
    setActiveStation(null);
    setActiveEvent(null);
    setEventOutcome(null);
    setEarnedBadgesThisRun([]);
    setExpeditionLog([]);
    setExpeditionEnd(null);
    setStats((prev) => ({
      ...prev,
      unitScores: updateUnitScore(prev, selectedMascot.id, 0, 0, {
        started: true,
        className: targetClass.name,
      }),
    }));
    setSection('expedition');
  };

  const handleStageComplete = (result: { success: boolean; scoreEarned: number; summary: string }) => {
    if (!activeStation) return;

    const gained = result.success
      ? activeStation.pointsReward + Math.round(result.scoreEarned * 0.4)
      : Math.round(result.scoreEarned * 0.5);
    const nextScore = score + gained;
    setScore(nextScore);

    if (result.success && activeStation.badgeRewardId) {
      unlockBadge(activeStation.badgeRewardId);
    }

    const isExtendedRoute = currentExpedition.stages.length > 12;
    const energyDelta = result.success ? (isExtendedRoute ? -4 : -8) : (isExtendedRoute ? -9 : -16);
    const suppliesDelta = result.success ? (isExtendedRoute ? -3 : -6) : (isExtendedRoute ? -8 : -14);
    const moraleDelta = result.success ? (isExtendedRoute ? +5 : +6) : (isExtendedRoute ? -9 : -12);

    const nextResources: ExpeditionResources = {
      energy: Math.max(0, Math.min(120, resources.energy + energyDelta)),
      supplies: Math.max(0, Math.min(120, resources.supplies + suppliesDelta)),
      morale: Math.max(0, Math.min(120, resources.morale + moraleDelta)),
    };
    setResources(nextResources);

    const timeLabel = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const stationLabel = `Estação ${String(activeStation.index + 1).padStart(2, '0')} · ${activeStation.title}`;
    setExpeditionLog((prev) => [
      ...prev,
      {
        id: `log-station-${prev.length + 1}-${Date.now()}`,
        stepNumber: prev.length + 1,
        kind: 'station',
        title: stationLabel,
        decision: `${result.summary} ${
          result.success ? '(Execução aprovada)' : '(Concluída com desgaste)'
        }`,
        outcomeStatus: result.success ? 'success' : 'partial',
        pointsDelta: gained,
        resourceDelta: {
          energy: nextResources.energy - resources.energy,
          supplies: nextResources.supplies - resources.supplies,
          morale: nextResources.morale - resources.morale,
        },
        resourcesAfter: nextResources,
        timestampLabel: timeLabel,
      },
    ]);

    const updatedCompleted = [...completedStages, activeStation.index];
    setCompletedStages(updatedCompleted);
    setActiveStation(null);

    if (nextResources.energy <= 0 || nextResources.supplies <= 0 || nextResources.morale <= 0) {
      soundEngine.playError();
      setStats((prev) => ({
        ...prev,
        bestScore: Math.max(prev.bestScore, nextScore),
        unitScores: updateUnitScore(prev, expeditionMascot.id, gained, nextScore),
      }));
      setExpeditionEnd({
        victory: false,
        reason:
          'Os recursos da unidade esgotaram antes do término da trilha. Planeje as paradas e consulte as dicas rápidas na próxima tentativa.',
      });
      return;
    }

    const totalStations = currentExpedition.stages.length;
    const nextIdx = currentStageIndex + 1;
    if (nextIdx >= totalStations) {
      soundEngine.playFanfare();
      unlockBadge('pioneiria');
      setStats((prev) => ({
        ...prev,
        bestScore: Math.max(prev.bestScore, nextScore),
        expeditionsCompleted: prev.expeditionsCompleted + 1,
        completedClassIds: prev.completedClassIds.includes(selectedClass.id)
          ? prev.completedClassIds
          : [...prev.completedClassIds, selectedClass.id],
        unitScores: updateUnitScore(prev, expeditionMascot.id, gained, nextScore, {
          completed: true,
          className: selectedClass.name,
        }),
      }));
      setExpeditionEnd({
        victory: true,
        reason: `A unidade ${expeditionMascot.name} concluiu todas as ${totalStations} estações da classe ${selectedClass.name} com ${nextScore} pontos de mérito.`,
      });
      return;
    }

    setCurrentStageIndex(nextIdx);
    setStats((prev) => ({
      ...prev,
      bestScore: Math.max(prev.bestScore, nextScore),
      unitScores: updateUnitScore(prev, expeditionMascot.id, gained, nextScore),
    }));

    if (nextIdx % 3 === 0) {
      const ev = TRAIL_EVENTS[(nextIdx / 3 - 1) % TRAIL_EVENTS.length];
      setActiveEvent(ev);
      setEventOutcome(null);
    }
  };

  const handleSelectEventChoice = (choiceIdx: number) => {
    if (!activeEvent) return;
    const choice = activeEvent.choices[choiceIdx];
    soundEngine.playClick();

    const nextResources: ExpeditionResources = {
      energy: Math.max(5, Math.min(120, resources.energy + (choice.effects.energy ?? 0))),
      supplies: Math.max(5, Math.min(120, resources.supplies + (choice.effects.supplies ?? 0))),
      morale: Math.max(5, Math.min(120, resources.morale + (choice.effects.morale ?? 0))),
    };
    setResources(nextResources);

    const pointsDelta = choice.effects.points ?? 0;
    if (pointsDelta) {
      const nextScore = score + pointsDelta;
      setScore(nextScore);
      setStats((prev) => ({
        ...prev,
        bestScore: Math.max(prev.bestScore, nextScore),
        unitScores: updateUnitScore(prev, expeditionMascot.id, pointsDelta, nextScore),
      }));
    }

    const energyDelta = nextResources.energy - resources.energy;
    const suppliesDelta = nextResources.supplies - resources.supplies;
    const moraleDelta = nextResources.morale - resources.morale;
    const hasNetResourceLoss =
      energyDelta + suppliesDelta + moraleDelta < 0 && pointsDelta <= 0;
    const timeLabel = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    setExpeditionLog((prev) => [
      ...prev,
      {
        id: `log-event-${prev.length + 1}-${Date.now()}`,
        stepNumber: prev.length + 1,
        kind: 'event',
        title: `Imprevisto · ${activeEvent.title}`,
        decision: `Escolha: "${choice.label}" — ${choice.outcomeText}`,
        outcomeStatus: hasNetResourceLoss
          ? 'partial'
          : pointsDelta > 0 || energyDelta + suppliesDelta + moraleDelta > 0
          ? 'success'
          : 'neutral',
        pointsDelta,
        resourceDelta: {
          energy: energyDelta,
          supplies: suppliesDelta,
          morale: moraleDelta,
        },
        resourcesAfter: nextResources,
        timestampLabel: timeLabel,
      },
    ]);

    setEventOutcome(choice.outcomeText);
  };

  const handleDismissEvent = () => {
    soundEngine.playClick();
    setActiveEvent(null);
    setEventOutcome(null);
  };

  const handleLaunchPractice = (type: ChallengeType | 'bible') => {
    soundEngine.playClick();
    setPracticeType(type);
    setPracticeFeedback(null);
    setPracticeRound((r) => r + 1);
    setSection('practice');
  };

  const renderChallengeForStation = (stage: TrailNode) => {
    if (stage.challengeType === 'compass') {
      const missionIdx =
        typeof stage.missionIndex === 'number'
          ? stage.missionIndex % COMPASS_MISSIONS.length
          : stage.index % COMPASS_MISSIONS.length;
      const mission = COMPASS_MISSIONS[missionIdx];
      return (
        <CompassChallenge
          key={`exp-compass-${selectedClass.id}-${stage.index}`}
          mission={mission}
          difficulty={difficulty}
          onComplete={handleStageComplete}
        />
      );
    }
    if (stage.challengeType === 'knots') {
      const knot =
        (stage.knotId ? KNOT_CHALLENGES.find((k) => k.id === stage.knotId) : undefined) ??
        KNOT_CHALLENGES[stage.index % KNOT_CHALLENGES.length];
      return (
        <KnotsChallenge
          key={`exp-knot-${selectedClass.id}-${stage.index}`}
          knot={knot}
          difficulty={difficulty}
          onComplete={handleStageComplete}
        />
      );
    }
    if (stage.challengeType === 'campfire') {
      const challenge =
        (stage.campfireId
          ? CAMPFIRE_CHALLENGES.find((c) => c.id === stage.campfireId)
          : undefined) ?? CAMPFIRE_CHALLENGES[stage.index % CAMPFIRE_CHALLENGES.length];
      return (
        <CampfireChallenge
          key={`exp-camp-${selectedClass.id}-${stage.index}`}
          challenge={challenge}
          onComplete={handleStageComplete}
        />
      );
    }

    let slice = stage.questionIds
      ? stage.questionIds
          .map((id) => KNOWLEDGE_QUESTIONS.find((q) => q.id === id))
          .filter((q): q is (typeof KNOWLEDGE_QUESTIONS)[number] => Boolean(q))
      : [];
    if (slice.length === 0) {
      const startIdx = (stage.index * 2) % KNOWLEDGE_QUESTIONS.length;
      slice = [
        KNOWLEDGE_QUESTIONS[startIdx],
        KNOWLEDGE_QUESTIONS[(startIdx + 1) % KNOWLEDGE_QUESTIONS.length],
        KNOWLEDGE_QUESTIONS[(startIdx + 2) % KNOWLEDGE_QUESTIONS.length],
      ];
    }

    return (
      <KnowledgeChallenge
        key={`exp-know-${selectedClass.id}-${stage.index}`}
        questions={slice}
        stationTitle={stage.title}
        onComplete={handleStageComplete}
      />
    );
  };

  const renderPracticeMiniGame = () => {
    const onPracticeComplete = (result: { success: boolean; scoreEarned: number; summary: string }) => {
      if (result.success) {
        if (practiceType === 'compass') unlockBadge('orientacao');
        if (practiceType === 'knots') unlockBadge('nos-amarras');
        if (practiceType === 'campfire') unlockBadge('arte-acampar');
        if (practiceType === 'knowledge' || practiceType === 'bible') unlockBadge('voto-lei');
      }
      setStats((prev) => ({
        ...prev,
        bestScore: Math.max(prev.bestScore, result.scoreEarned),
      }));
      setPracticeFeedback(`${result.summary} (+${result.scoreEarned} pontos de treino)`);
      setPracticeRound((r) => r + 1);
    };

    if (practiceType === 'compass') {
      const mission = COMPASS_MISSIONS[practiceRound % COMPASS_MISSIONS.length];
      return (
        <CompassChallenge
          key={`prac-compass-${practiceRound}`}
          mission={mission}
          difficulty={difficulty}
          onComplete={onPracticeComplete}
        />
      );
    }
    if (practiceType === 'knots') {
      const knot = KNOT_CHALLENGES[practiceRound % KNOT_CHALLENGES.length];
      return (
        <KnotsChallenge
          key={`prac-knot-${practiceRound}`}
          knot={knot}
          difficulty={difficulty}
          onComplete={onPracticeComplete}
        />
      );
    }
    if (practiceType === 'campfire') {
      const challenge = CAMPFIRE_CHALLENGES[practiceRound % CAMPFIRE_CHALLENGES.length];
      return (
        <CampfireChallenge
          key={`prac-camp-${practiceRound}`}
          challenge={challenge}
          onComplete={onPracticeComplete}
        />
      );
    }

    if (practiceType === 'bible') {
      const biblePool = KNOWLEDGE_QUESTIONS.filter((q) => q.topic === 'Leitura Bíblica');
      const startIdx = (practiceRound * 4) % biblePool.length;
      const bibleQuestions = [
        biblePool[startIdx],
        biblePool[(startIdx + 1) % biblePool.length],
        biblePool[(startIdx + 2) % biblePool.length],
        biblePool[(startIdx + 3) % biblePool.length],
      ];
      return (
        <KnowledgeChallenge
          key={`prac-bible-${practiceRound}`}
          questions={bibleQuestions}
          stationTitle="Treino de Leitura Bíblica"
          onComplete={onPracticeComplete}
        />
      );
    }

    const startIdx = (practiceRound * 3) % KNOWLEDGE_QUESTIONS.length;
    const questions = [
      KNOWLEDGE_QUESTIONS[startIdx],
      KNOWLEDGE_QUESTIONS[(startIdx + 1) % KNOWLEDGE_QUESTIONS.length],
      KNOWLEDGE_QUESTIONS[(startIdx + 2) % KNOWLEDGE_QUESTIONS.length],
      KNOWLEDGE_QUESTIONS[(startIdx + 3) % KNOWLEDGE_QUESTIONS.length],
    ];
    return (
      <KnowledgeChallenge
        key={`prac-know-${practiceRound}`}
        questions={questions}
        stationTitle="Treino de Ideais, Ordem Unida e Primeiros Socorros"
        onComplete={onPracticeComplete}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EA] text-[#17231B]">
      <TopBar
        activeSection={section}
        hasActiveExpedition={expeditionActive}
        onNavigate={(next) => {
          soundEngine.playClick();
          if (next === 'expedition' && !expeditionActive) {
            startNewExpedition();
            return;
          }
          setSection(next);
        }}
        onStartNewExpedition={() => startNewExpedition()}
      />

      <div className="flex-1">
        {section === 'home' && (
          <TitleScreen
            selectedMascot={selectedMascot}
            onSelectMascot={(m) => {
              soundEngine.playClick();
              setSelectedMascot(m);
            }}
            selectedClassId={selectedClassId}
            onSelectClassId={(id) => {
              soundEngine.playClick();
              setSelectedClassId(id);
            }}
            completedClassIds={stats.completedClassIds}
            difficulty={difficulty}
            onSelectDifficulty={(d) => {
              soundEngine.playClick();
              setDifficulty(d);
            }}
            hasSavedExpedition={expeditionActive && !expeditionEnd}
            onResumeExpedition={() => {
              soundEngine.playClick();
              setSection('expedition');
            }}
            onStartExpedition={(classId) => startNewExpedition(classId)}
            onLaunchPractice={handleLaunchPractice}
            unlockedBadgeCount={stats.unlockedBadgeIds.length}
            totalBadges={8}
            bestScore={stats.bestScore}
            unitScores={stats.unitScores}
            onResetUnitScores={() => {
              soundEngine.playClick();
              setStats((prev) => ({
                ...prev,
                bestScore: 0,
                unitScores: {},
              }));
            }}
          />
        )}

        {section === 'expedition' && (
          <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 space-y-6">
            {expeditionEnd ? (
              <GameSummaryModal
                victory={expeditionEnd.victory}
                mascot={expeditionMascot}
                expeditionClass={selectedClass}
                expeditionTitle={currentExpedition.title}
                score={score}
                stationsCleared={completedStages.length}
                totalStations={currentExpedition.stages.length}
                earnedBadgeIdsThisRun={earnedBadgesThisRun}
                expeditionLog={expeditionLog}
                reason={expeditionEnd.reason}
                onPlayAgain={() => startNewExpedition()}
                onStartNextClass={(nextId) => startNewExpedition(nextId)}
                onBackHome={() => setSection('home')}
              />
            ) : activeStation ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveStation(null);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg border border-[#14281D]/15 bg-[#FFFDF7] hover:bg-[#EAE4D3] text-xs font-semibold text-[#14281D] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Voltar ao Mapa da Expedição</span>
                  </button>

                  <div className="flex items-center gap-4 text-xs font-mono-tabular text-[#3B4C41]">
                    <span>Classe: <strong>{selectedClass.name}</strong></span>
                    <span>Energia: <strong>{resources.energy}</strong></span>
                    <span>Moral: <strong>{resources.morale}</strong></span>
                  </div>
                </div>

                {(resources.energy <= 65 || resources.morale <= 65) && (
                  <div
                    className={`rounded-xl border px-4 py-3 text-xs sm:text-sm flex items-start gap-2.5 ${
                      resources.energy <= 35 || resources.morale <= 35
                        ? 'border-red-300 bg-red-50 text-red-950'
                        : 'border-amber-300 bg-[#FFFBEB] text-[#14281D]'
                    }`}
                  >
                    <Lightbulb className="w-4 h-4 shrink-0 text-[#B45309] mt-0.5" />
                    <span>
                      <strong>Dica rápida:</strong>{' '}
                      {getContextualQuickTips(resources).tips[0]?.guidance}
                    </span>
                  </div>
                )}

                {renderChallengeForStation(activeStation)}
              </div>
            ) : (
              <TrailMapBoard
                mascot={expeditionMascot}
                selectedClass={selectedClass}
                expedition={currentExpedition}
                completedClassIds={stats.completedClassIds}
                currentStageIndex={currentStageIndex}
                completedStages={completedStages}
                score={score}
                resources={resources}
                expeditionLog={expeditionLog}
                soundEnabled={soundEnabled}
                onToggleSound={toggleSound}
                activeEvent={activeEvent}
                eventOutcome={eventOutcome}
                onSelectEventChoice={handleSelectEventChoice}
                onDismissEvent={handleDismissEvent}
                onStartStage={(stage) => {
                  soundEngine.playClick();
                  setActiveStation(stage);
                }}
                onRestartExpedition={() => startNewExpedition()}
                onSwitchClassExpedition={(nextClassId) => startNewExpedition(nextClassId)}
              />
            )}
          </main>
        )}

        {section === 'practice' && (
          <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#14281D]">
                  Treino Livre de Especialidades
                </h1>
                <p className="text-sm text-[#4B5B50] mt-0.5">
                  Alterne entre as áreas do clube para treinar sem limite de recursos.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label={soundEnabled ? 'Silenciar efeitos sonoros' : 'Ativar efeitos sonoros'}
                  className="min-h-[40px] px-3 py-2 rounded-lg border border-[#14281D]/15 bg-[#FFFDF7] text-xs font-semibold text-[#14281D] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  <span>{soundEnabled ? 'Som ativo' : 'Sem som'}</span>
                </button>
              </div>
            </div>

            {/* Segmented Mode Selector */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EAE4D3] p-1.5 w-fit">
              {(
                [
                  { id: 'compass', label: 'Bússola', icon: Compass },
                  { id: 'knots', label: 'Nós e Amarras', icon: Award },
                  { id: 'campfire', label: 'Fogueira e Mochila', icon: Flame },
                  { id: 'knowledge', label: 'Voto, Lei e Ordem Unida', icon: ShieldCheck },
                  { id: 'bible', label: 'Leitura Bíblica', icon: BookOpen },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = practiceType === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleLaunchPractice(tab.id)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#FFFDF7] text-[#14281D] shadow-sm'
                        : 'text-[#4B5B50] hover:text-[#14281D]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {practiceFeedback && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-950">
                Última rodada concluída: {practiceFeedback}
              </div>
            )}

            {renderPracticeMiniGame()}
          </main>
        )}

        {section === 'bible' && (
          <BibleReadingCatalog
            onStartBibleQuiz={() => handleLaunchPractice('bible')}
            onStartClassExpedition={(classId) => startNewExpedition(classId)}
          />
        )}

        {section === 'badges' && (
          <BadgesCatalog
            unlockedBadgeIds={stats.unlockedBadgeIds}
            bestScore={stats.bestScore}
            expeditionsCompleted={stats.expeditionsCompleted}
            onStartExpedition={() => startNewExpedition()}
          />
        )}
      </div>

      <footer className="border-t border-[#14281D]/10 bg-[#EFE9D8] py-5 px-4 sm:px-6 mt-12">
        <div className="mx-auto max-w-[1200px] flex flex-wrap items-center justify-between gap-4 text-xs text-[#4B5B50]">
          <span>Trilha do Desbravador · Jogo educativo temático do Clube de Desbravadores</span>
          <span>Maranata — O amor de Cristo me motiva</span>
        </div>
      </footer>
    </div>
  );
}
