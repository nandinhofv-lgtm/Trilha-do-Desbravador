import React from 'react';
import type { KnotId } from '../data/pathfinderData';

interface KnotDiagramProps {
  knotId: KnotId;
}

export const KnotDiagram: React.FC<KnotDiagramProps> = ({ knotId }) => {
  return (
    <div className="relative flex items-center justify-center rounded-xl border border-[#14281D]/15 bg-[#EFE9D8] p-4">
      <svg
        viewBox="0 0 280 150"
        className="h-36 w-full max-w-[280px]"
        role="img"
        aria-label={`Diagrama ilustrativo de nó: ${knotId}`}
      >
        <defs>
          <pattern id="woodgrain" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M0 14 Q14 11 28 14" stroke="#D8CEB4" strokeWidth="1" fill="none" />
          </pattern>
        </defs>
        <rect width="280" height="150" rx="10" fill="url(#woodgrain)" opacity="0.7" />

        {knotId === 'no-direito' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Corda esquerda (verde musgo) e direita (âmbar) entrelaçadas em dois seios */}
            <path d="M 20 55 L 95 55 C 125 55, 130 95, 155 95 C 180 95, 185 55, 155 55 C 135 55, 130 70, 120 75" stroke="#1E3A2B" strokeWidth="12" />
            <path d="M 20 55 L 95 55 C 125 55, 130 95, 155 95 C 180 95, 185 55, 155 55" stroke="#2D5A42" strokeWidth="7" />
            <path d="M 260 95 L 185 95 C 155 95, 150 55, 125 55 C 100 55, 95 95, 125 95 C 145 95, 150 80, 160 75" stroke="#B45309" strokeWidth="12" />
            <path d="M 260 95 L 185 95 C 155 95, 150 55, 125 55 C 100 55, 95 95, 125 95" stroke="#F59E0B" strokeWidth="7" />
            <path d="M 20 95 L 105 95" stroke="#1E3A2B" strokeWidth="10" />
            <path d="M 175 55 L 260 55" stroke="#B45309" strokeWidth="10" />
          </g>
        )}

        {knotId === 'lais-de-guia' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Alça fixa grande à direita e olhal à esquerda */}
            <path d="M 25 75 L 95 75" stroke="#1E3A2B" strokeWidth="11" />
            <circle cx="112" cy="75" r="22" stroke="#B45309" strokeWidth="11" />
            <path d="M 134 75 C 175 30, 240 35, 240 75 C 240 115, 175 120, 134 75" stroke="#1E3A2B" strokeWidth="11" />
            <path d="M 134 75 C 175 30, 240 35, 240 75 C 240 115, 175 120, 134 75" stroke="#2D5A42" strokeWidth="6" />
            {/* Coelho entrando/saindo da toca */}
            <path d="M 112 53 C 112 32, 92 38, 92 60 C 92 85, 112 95, 112 115" stroke="#D97706" strokeWidth="9" />
          </g>
        )}

        {knotId === 'volta-do-fiel' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Tronco vertical de madeira */}
            <rect x="115" y="12" width="50" height="126" rx="8" fill="#8B5A2B" stroke="#5C3A1B" strokeWidth="3" />
            {/* Duas voltas com cruzamento em X */}
            <path d="M 35 60 L 115 60 C 140 60, 165 55, 165 72 C 165 88, 115 88, 115 72" stroke="#1E3A2B" strokeWidth="10" />
            <path d="M 115 62 L 165 86" stroke="#D97706" strokeWidth="10" />
            <path d="M 165 62 L 115 86" stroke="#1E3A2B" strokeWidth="10" />
            <path d="M 165 92 L 245 92" stroke="#D97706" strokeWidth="10" />
          </g>
        )}

        {knotId === 'no-de-escota' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Cabo grosso fazendo seio à esquerda */}
            <path d="M 28 52 L 125 52 C 155 52, 155 98, 125 98 L 28 98" stroke="#1E3A2B" strokeWidth="14" />
            <path d="M 28 52 L 125 52 C 155 52, 155 98, 125 98 L 28 98" stroke="#2D5A42" strokeWidth="8" />
            {/* Cabo fino passando por dentro e travando */}
            <path d="M 252 75 L 152 75 C 132 75, 120 42, 145 42 C 168 42, 172 108, 145 108 C 125 108, 130 75, 108 75" stroke="#D97706" strokeWidth="8" />
            <path d="M 252 75 L 152 75" stroke="#F59E0B" strokeWidth="5" />
          </g>
        )}

        {knotId === 'volta-da-ribeira' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Tronco horizontal para arraste */}
            <rect x="70" y="50" width="160" height="50" rx="10" fill="#8B5A2B" stroke="#5C3A1B" strokeWidth="3" />
            {/* Laço e 3 espirais mordendo o tronco */}
            <path d="M 20 75 L 95 75 C 95 40, 175 40, 175 75 C 175 110, 95 110, 95 75" stroke="#1E3A2B" strokeWidth="9" />
            <path d="M 125 46 L 125 104 M 142 46 L 142 104 M 159 46 L 159 104" stroke="#D97706" strokeWidth="8" />
          </g>
        )}

        {knotId === 'no-oito' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Formato de número 8 deitado */}
            <path d="M 25 75 L 82 75 C 82 40, 132 40, 140 75 C 148 110, 198 110, 198 75 C 198 40, 148 40, 140 75 C 132 110, 82 110, 82 75" stroke="#1E3A2B" strokeWidth="12" />
            <path d="M 140 75 C 148 110, 198 110, 198 75 C 198 40, 148 40, 140 75" stroke="#D97706" strokeWidth="8" />
            <path d="M 198 75 L 255 75" stroke="#1E3A2B" strokeWidth="11" />
          </g>
        )}
      </svg>
    </div>
  );
};
