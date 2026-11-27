import React, { useEffect, useState } from 'react';
import { Compass, Flag, RotateCcw, Waves, Mountain, Trees, CheckCircle2, AlertTriangle } from 'lucide-react';
import {
  DIRECTION_VECTORS,
  type CompassMission,
  type DifficultyLevel,
  type DirectionKey,
} from '../data/pathfinderData';
import { soundEngine } from '../utils/sound';

interface CompassChallengeProps {
  mission: CompassMission;
  difficulty: DifficultyLevel;
  onComplete: (result: { success: boolean; scoreEarned: number; summary: string }) => void;
}

const COMPASS_BUTTONS: Array<{ key: DirectionKey; row: number; col: number }> = [
  { key: 'NO', row: 0, col: 0 },
  { key: 'N', row: 0, col: 1 },
  { key: 'NE', row: 0, col: 2 },
  { key: 'O', row: 1, col: 0 },
  { key: 'L', row: 1, col: 2 },
  { key: 'SO', row: 2, col: 0 },
  { key: 'S', row: 2, col: 1 },
  { key: 'SE', row: 2, col: 2 },
];

export const CompassChallenge: React.FC<CompassChallengeProps> = ({
  mission,
  difficulty,
  onComplete,
}) => {
  const [pos, setPos] = useState(mission.start);
  const [movesUsed, setMovesUsed] = useState(0);
  const [lastAzimuth, setLastAzimuth] = useState<number>(0);
  const [trail, setTrail] = useState<Array<{ x: number; y: number }>>([mission.start]);
  const [statusMessage, setStatusMessage] = useState<string>('Leia os azimutes e conduza a unidade até a bandeira.');
  const [finished, setFinished] = useState<'none' | 'won' | 'failed'>('none');

  const maxMoves = difficulty === 'lider' ? mission.maxMoves - 1 : mission.maxMoves + 2;

  useEffect(() => {
    setPos(mission.start);
    setMovesUsed(0);
    setLastAzimuth(0);
    setTrail([mission.start]);
    setStatusMessage('Leia os azimutes e conduza a unidade até a bandeira.');
    setFinished('none');
  }, [mission]);

  const handleMove = (dir: DirectionKey) => {
    if (finished !== 'none') return;
    const vec = DIRECTION_VECTORS[dir];
    const nextX = pos.x + vec.dx;
    const nextY = pos.y + vec.dy;
    setLastAzimuth(vec.azimuth);

    if (nextX < 0 || nextX >= mission.gridSize || nextY < 0 || nextY >= mission.gridSize) {
      soundEngine.playError();
      setStatusMessage(`Limite da carta topográfica atingido ao tentar seguir para ${vec.label} (${vec.azimuth}°).`);
      return;
    }

    const hitObstacle = mission.obstacles.find((obs) => obs.x === nextX && obs.y === nextY);
    if (hitObstacle) {
      soundEngine.playError();
      const nextMoves = movesUsed + 1;
      setMovesUsed(nextMoves);
      setStatusMessage(`Terreno bloqueado: ${hitObstacle.label} impede passagem a ${vec.label} (${vec.azimuth}°).`);
      if (nextMoves >= maxMoves) {
        setFinished('failed');
      }
      return;
    }

    soundEngine.playCompassTick();
    const nextMoves = movesUsed + 1;
    setPos({ x: nextX, y: nextY });
    setMovesUsed(nextMoves);
    setTrail((prev) => [...prev, { x: nextX, y: nextY }]);

    if (nextX === mission.goal.x && nextY === mission.goal.y) {
      soundEngine.playSuccess();
      setFinished('won');
      setStatusMessage('Bandeira alcançada! Navegação por bússola concluída com precisão.');
      return;
    }

    if (nextMoves >= maxMoves) {
      soundEngine.playError();
      setFinished('failed');
      setStatusMessage('Passos esgotados antes de chegar ao acampamento.');
      return;
    }

    setStatusMessage(`Avançou para ${vec.label} (${vec.azimuth}°).`);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (finished !== 'none') return;
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        handleMove('N');
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        handleMove('S');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleMove('O');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleMove('L');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleReset = () => {
    soundEngine.playClick();
    setPos(mission.start);
    setMovesUsed(0);
    setLastAzimuth(0);
    setTrail([mission.start]);
    setStatusMessage('Posição reiniciada no marco inicial.');
    setFinished('none');
  };

  const renderObstacleIcon = (kind: 'river' | 'cliff' | 'swamp') => {
    if (kind === 'river') return <Waves className="w-5 h-5 text-sky-700" />;
    if (kind === 'cliff') return <Mountain className="w-5 h-5 text-stone-700" />;
    return <Trees className="w-5 h-5 text-emerald-900" />;
  };

  const scoreEarned = finished === 'won' ? Math.max(80, 160 - movesUsed * 8) : 35;

  return (
    <div className="rounded-2xl border border-[#14281D]/15 bg-[#FFFDF7] p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#14281D]/10 pb-4">
        <div>
          <div className="text-xs font-medium text-[#526458]">
            Orientação e Bússola · Azimute
          </div>
          <h2 className="font-display text-2xl font-bold text-[#14281D] mt-0.5">
            {mission.title}
          </h2>
          <p className="text-sm text-[#4B5B50] mt-1 max-w-2xl">{mission.briefing}</p>
        </div>

        <div className="flex items-center gap-4 text-sm font-mono-tabular text-[#14281D]">
          <div>
            Passos: <strong>{movesUsed}/{maxMoves}</strong>
          </div>
          <div>
            Azimute: <strong>{lastAzimuth}°</strong>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Topographic 5x5 Map */}
        <div className="lg:col-span-7 space-y-3">
          <div
            className="grid grid-cols-5 gap-2 rounded-xl border border-[#14281D]/15 bg-[#E9E3D0] p-3 topo-pattern"
            role="grid"
            aria-label="Mapa topográfico de orientação"
          >
            {Array.from({ length: mission.gridSize * mission.gridSize }).map((_, idx) => {
              const x = idx % mission.gridSize;
              const y = Math.floor(idx / mission.gridSize);
              const isPlayer = pos.x === x && pos.y === y;
              const isGoal = mission.goal.x === x && mission.goal.y === y;
              const obstacle = mission.obstacles.find((o) => o.x === x && o.y === y);
              const visited = trail.some((t) => t.x === x && t.y === y);

              return (
                <div
                  key={`${x}-${y}`}
                  className={`aspect-square rounded-lg border flex flex-col items-center justify-center p-1 text-center transition-colors ${
                    isPlayer
                      ? 'bg-[#14281D] border-[#14281D] text-[#FFFDF7] shadow-sm'
                      : isGoal
                      ? 'bg-amber-100 border-amber-500 text-amber-900'
                      : obstacle
                      ? 'bg-[#D6CEB8] border-[#14281D]/20 text-[#3B4C41]'
                      : visited
                      ? 'bg-[#DCE8D8] border-emerald-700/25'
                      : 'bg-[#F8F5EC] border-[#14281D]/10'
                  }`}
                >
                  {isPlayer ? (
                    <>
                      <Compass className="w-6 h-6 text-amber-400" />
                      <span className="text-[10px] font-bold mt-0.5">Unidade</span>
                    </>
                  ) : isGoal ? (
                    <>
                      <Flag className="w-6 h-6 text-[#DC2626]" />
                      <span className="text-[10px] font-bold mt-0.5">Meta</span>
                    </>
                  ) : obstacle ? (
                    <>
                      {renderObstacleIcon(obstacle.kind)}
                      <span className="text-[10px] font-medium leading-tight mt-0.5 truncate max-w-full">
                        {obstacle.label}
                      </span>
                    </>
                  ) : (
                    <span className="text-[10px] font-mono-tabular text-[#738377]">
                      {x + 1},{mission.gridSize - y}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div
            className={`flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium ${
              finished === 'won'
                ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                : finished === 'failed'
                ? 'bg-red-50 text-red-900 border border-red-200'
                : 'bg-[#F6F3EA] text-[#14281D] border border-[#14281D]/12'
            }`}
          >
            {finished === 'won' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" />
            ) : finished === 'failed' ? (
              <AlertTriangle className="w-4 h-4 shrink-0 text-red-700" />
            ) : (
              <Compass className="w-4 h-4 shrink-0 text-amber-700" />
            )}
            <span>{statusMessage}</span>
          </div>
        </div>

        {/* Brass Compass Rose & Azimuth Briefing */}
        <div className="lg:col-span-5 space-y-5">
          {/* Route Clue Card */}
          <div className="rounded-xl border border-[#14281D]/12 bg-[#F6F3EA] p-4 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#526458]">
              Roteiro da Carta Topográfica
            </div>
            <ol className="space-y-1.5 text-sm text-[#14281D]">
              {mission.routeHint.map((step, i) => (
                <li key={i} className="flex items-baseline gap-2">
                  <span className="font-mono-tabular text-xs font-bold text-amber-700">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  <span>
                    {difficulty === 'lider'
                      ? `Azimute ${step.azimuth}° · ${step.steps} ${step.steps > 1 ? 'quadrantes' : 'quadrante'}`
                      : step.clue}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Interactive 8-Way Compass Rose */}
          <div className="rounded-xl border border-[#14281D]/12 bg-[#F6F3EA] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#14281D]">Rosa dos Ventos</span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5B50] hover:text-[#14281D] cursor-pointer min-h-[36px] px-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 max-w-[260px] mx-auto">
              {[0, 1, 2].map((row) =>
                [0, 1, 2].map((col) => {
                  if (row === 1 && col === 1) {
                    return (
                      <div
                        key="center"
                        className="aspect-square rounded-full border-2 border-amber-600 bg-[#14281D] flex items-center justify-center shadow-inner"
                        aria-hidden="true"
                      >
                        <div
                          className="w-2 h-10 rounded-full transition-transform duration-200"
                          style={{
                            transform: `rotate(${lastAzimuth}deg)`,
                            background: 'linear-gradient(to bottom, #DC2626 50%, #FFFDF7 50%)',
                          }}
                        />
                      </div>
                    );
                  }
                  const btn = COMPASS_BUTTONS.find((b) => b.row === row && b.col === col)!;
                  const info = DIRECTION_VECTORS[btn.key];
                  return (
                    <button
                      key={btn.key}
                      type="button"
                      disabled={finished !== 'none'}
                      onClick={() => handleMove(btn.key)}
                      title={`${info.label} (${info.azimuth}°)`}
                      className="min-h-[48px] rounded-xl border border-[#14281D]/20 bg-[#FFFDF7] hover:bg-[#14281D] hover:text-[#FFFDF7] disabled:opacity-50 text-[#14281D] flex flex-col items-center justify-center transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-bold leading-none">{btn.key}</span>
                      <span className="text-[10px] font-mono-tabular opacity-75 mt-1">
                        {info.azimuth}°
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {finished !== 'none' && (
            <button
              type="button"
              onClick={() =>
                onComplete({
                  success: finished === 'won',
                  scoreEarned,
                  summary:
                    finished === 'won'
                      ? `Unidade alcançou o objetivo em ${movesUsed} passos.`
                      : 'Rota não concluída dentro do limite de passos.',
                })
              }
              className="w-full min-h-[44px] rounded-xl bg-[#D97706] hover:bg-[#B45309] text-[#FFFDF7] text-sm font-bold transition-colors cursor-pointer"
            >
              {finished === 'won' ? `Concluir Estação (+${scoreEarned} pts)` : 'Prosseguir na Trilha'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
