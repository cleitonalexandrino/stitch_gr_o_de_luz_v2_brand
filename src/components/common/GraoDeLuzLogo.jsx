import React from 'react';

/**
 * Emblema e Símbolo Oficial Grão de Luz - Vetor SVG de Alta Definição
 * Alinhado com as diretrizes do Ateliê:
 * 1. Gotas no centro: MÁXIMO DESTAQUE (traço dourado forte, nítido e proeminente, espessura ~2.8px)
 * 2. Folhas laterais: MENOS DESTAQUE (traço fino ~0.85px e opacidade suave ~0.45 para não competir)
 * 3. Luz no logo de brilho: Feixes solares radiantes e auréola de brilho âmbar (#FFBB3E) da vela
 * 4. Tipografia de apoio: The Seasons + Open Sans
 * 5. Paleta Oficial: #B3A374 (Ouro), #EFEBEB (Linho), #FFBB3E (Luz da Vela)
 */
export default function GraoDeLuzLogo({ size = 'md', className = '', animated = true }) {
  const sizeClasses = {
    xs: 'w-7 h-7',
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
    '2xl': 'w-28 h-28'
  };

  const containerSize = sizeClasses[size] || sizeClasses.md;

  // 24 raios de luz solar / feixes radiantes emanando do centro (50, 48)
  const sunRays = [
    { x1: 50, y1: 18, x2: 50, y2: 12, w: 1.5, o: 0.65 },
    { x1: 58, y1: 20, x2: 63, y2: 14, w: 1.2, o: 0.50 },
    { x1: 66, y1: 24, x2: 73, y2: 19, w: 1.5, o: 0.60 },
    { x1: 72, y1: 30, x2: 81, y2: 26, w: 1.1, o: 0.45 },
    { x1: 78, y1: 38, x2: 87, y2: 36, w: 1.5, o: 0.60 },
    { x1: 80, y1: 48, x2: 90, y2: 48, w: 1.5, o: 0.65 },
    { x1: 78, y1: 58, x2: 87, y2: 60, w: 1.2, o: 0.50 },
    { x1: 72, y1: 66, x2: 81, y2: 70, w: 1.5, o: 0.60 },
    { x1: 66, y1: 72, x2: 73, y2: 77, w: 1.1, o: 0.45 },
    { x1: 58, y1: 76, x2: 63, y2: 82, w: 1.5, o: 0.60 },
    { x1: 50, y1: 78, x2: 50, y2: 84, w: 1.5, o: 0.65 },
    { x1: 42, y1: 76, x2: 37, y2: 82, w: 1.2, o: 0.50 },
    { x1: 34, y1: 72, x2: 27, y2: 77, w: 1.5, o: 0.60 },
    { x1: 28, y1: 66, x2: 19, y2: 70, w: 1.1, o: 0.45 },
    { x1: 22, y1: 58, x2: 13, y2: 60, w: 1.5, o: 0.60 },
    { x1: 20, y1: 48, x2: 10, y2: 48, w: 1.5, o: 0.65 },
    { x1: 22, y1: 38, x2: 13, y2: 36, w: 1.2, o: 0.50 },
    { x1: 28, y1: 30, x2: 19, y2: 26, w: 1.5, o: 0.60 },
    { x1: 34, y1: 24, x2: 27, y2: 19, w: 1.1, o: 0.45 },
    { x1: 42, y1: 20, x2: 37, y2: 14, w: 1.5, o: 0.60 },
  ];

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 rounded-full select-none ${containerSize} ${className}`}
      title="Ateliê Grão de Luz • Velas Botânicas"
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-sm transition-transform duration-300 hover:scale-105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Luz Radiante de Brilho da Vela (Âmbar #FFBB3E com núcleo branco brilhante) */}
          <radialGradient id="gdlRadiantGlow" cx="50%" cy="47%" r="48%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="22%" stopColor="#FFF1B8" stopOpacity="0.85" />
            <stop offset="48%" stopColor="#FFBB3E" stopOpacity="0.55" />
            <stop offset="78%" stopColor="#FFBB3E" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#B3A374" stopOpacity="0" />
          </radialGradient>

          {/* Ouro de Alto Destaque para as Gotas Centrais (#967E42 -> #B3A374) */}
          <linearGradient id="gdlDropletGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8C733B" />
            <stop offset="45%" stopColor="#B3A374" />
            <stop offset="100%" stopColor="#7E6631" />
          </linearGradient>

          {/* Ouro Suave e Delicado para as Folhas Laterais */}
          <linearGradient id="gdlLeavesGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B3A374" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#9C8B5C" stopOpacity="0.45" />
          </linearGradient>

          {/* Feixes de Luz Dourada */}
          <linearGradient id="gdlRayGold" x1="50%" y1="47%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF1B8" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#FFBB3E" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FFBB3E" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Base Circular de Fundo em Linho Suave (#EFEBEB / #FDFCF9) */}
        <circle cx="50" cy="50" r="48" fill="#FDFBF7" stroke="#B3A374" strokeWidth="1.8" />

        {/* 2. Anel Interno Fino de Precisão */}
        <circle cx="50" cy="50" r="45" stroke="#B3A374" strokeWidth="0.5" strokeDasharray="1.5 2" opacity="0.35" />

        {/* 3. LUZ DE BRILHO: Feixes Solares Radiantes (Sunburst Rays) */}
        <g className={animated ? "animate-pulse" : ""} style={{ animationDuration: '3.2s' }}>
          {/* Cunhas de Luz Âmbar Suaves Radiantes */}
          <polygon points="50,47 68,14 76,20" fill="url(#gdlRadiantGlow)" opacity="0.45" />
          <polygon points="50,47 84,34 88,43" fill="url(#gdlRadiantGlow)" opacity="0.45" />
          <polygon points="50,47 88,54 84,63" fill="url(#gdlRadiantGlow)" opacity="0.45" />
          <polygon points="50,47 74,77 65,83" fill="url(#gdlRadiantGlow)" opacity="0.45" />
          <polygon points="50,47 35,83 26,77" fill="url(#gdlRadiantGlow)" opacity="0.45" />
          <polygon points="50,47 16,63 12,54" fill="url(#gdlRadiantGlow)" opacity="0.45" />
          <polygon points="50,47 12,43 16,34" fill="url(#gdlRadiantGlow)" opacity="0.45" />
          <polygon points="50,47 24,20 32,14" fill="url(#gdlRadiantGlow)" opacity="0.45" />

          {/* Raios Lineares de Precisão */}
          {sunRays.map((ray, idx) => (
            <line
              key={idx}
              x1={ray.x1}
              y1={ray.y1}
              x2={ray.x2}
              y2={ray.y2}
              stroke="#FFBB3E"
              strokeWidth={ray.w}
              strokeLinecap="round"
              opacity={ray.o}
            />
          ))}
        </g>

        {/* 4. LUZ DE BRILHO: Auréola Central Brilhante (Candlelight Glow) */}
        <circle
          cx="50"
          cy="47"
          r="26"
          fill="url(#gdlRadiantGlow)"
          className={animated ? "animate-pulse" : ""}
          style={{ animationDuration: '2.4s' }}
        />

        {/* 5. FOLHAS DO LADO: Ramos de Louro Botânicos (MENOS DESTAQUE, traço fino 0.85px e suave) */}
        <g fill="none" stroke="url(#gdlLeavesGold)" strokeWidth="0.85" strokeLinecap="round" strokeLinejoin="round" opacity="0.5">
          {/* Haste Curva Esquerda */}
          <path d="M 50 73 C 34 72 22 59 21 38 C 21 34 23 30 25 27" />
          
          {/* Folhas da Esquerda (delicadas, discretas) */}
          <path d="M 24 29 C 22 26 21 22 23 19 C 26 21 27 25 25 28" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 23 35 C 18 34 16 31 18 28 C 21 29 23 32 23 35" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 24 36 C 27 34 29 31 30 28 C 30 32 27 35 24 36" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 22 44 C 17 44 14 42 16 39 C 19 39 21 42 22 44" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 23 45 C 27 44 30 41 31 38 C 30 42 27 45 23 45" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 24 54 C 19 56 17 55 18 51 C 21 51 23 53 24 54" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 26 55 C 29 55 32 52 33 49 C 32 53 29 56 26 55" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 30 64 C 25 67 23 67 24 63 C 27 62 29 64 30 64" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 32 65 C 35 65 38 62 38 59 C 38 63 35 65 32 65" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 40 71 C 36 74 34 74 34 71 C 37 69 39 71 40 71" fill="#B3A374" fillOpacity="0.15" />

          {/* Haste Curva Direita */}
          <path d="M 50 73 C 66 72 78 59 79 38 C 79 34 77 30 75 27" />

          {/* Folhas da Direita (delicadas, discretas) */}
          <path d="M 76 29 C 78 26 79 22 77 19 C 74 21 73 25 75 28" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 77 35 C 82 34 84 31 82 28 C 79 29 77 32 77 35" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 76 36 C 73 34 71 31 70 28 C 70 32 73 35 76 36" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 78 44 C 83 44 86 42 84 39 C 81 39 79 42 78 44" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 77 45 C 73 44 70 41 69 38 C 70 42 73 45 77 45" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 76 54 C 81 56 83 55 82 51 C 79 51 77 53 76 54" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 74 55 C 71 55 68 52 67 49 C 68 53 71 56 74 55" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 70 64 C 75 67 77 67 76 63 C 73 62 71 64 70 64" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 68 65 C 65 65 62 62 62 59 C 62 63 65 65 68 65" fill="#B3A374" fillOpacity="0.15" />
          <path d="M 60 71 C 64 74 66 74 66 71 C 63 69 61 71 60 71" fill="#B3A374" fillOpacity="0.15" />

          {/* Nó / Laço dos Ramos */}
          <path d="M 46 73 C 48 71 52 71 54 73 C 52 75 48 75 46 73 Z" fill="#B3A374" fillOpacity="0.4" />
        </g>

        {/* 6. GOTAS NO CENTRO: MÁXIMO DESTAQUE (Traço Ouro Forte, Espesso ~2.8px, Nítido e Proeminente) */}
        <g fill="none" stroke="url(#gdlDropletGold)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Gota / Asa Esquerda (Flor de Lótus / Chama) */}
          <path d="M 50 65 C 37 63 29 53 30 37 C 40 41 46 36 50 27" />
          
          {/* Gota / Asa Direita (Flor de Lótus / Chama) */}
          <path d="M 50 65 C 63 63 71 53 70 37 C 60 41 54 36 50 27" />
          
          {/* Gota / Semente Central (Gotícula Central Perfeita) */}
          <path d="M 50 65 C 42 55 42 42 50 27 C 58 42 58 55 50 65 Z" fill="#FFFFFF" fillOpacity="0.2" />

          {/* Pavio Central da Vela com extensão marcante */}
          <line x1="50" y1="69" x2="50" y2="48" strokeWidth="2.6" />
        </g>

        {/* 7. Chama Viva Radiante no Centro da Vela */}
        <circle cx="50" cy="46" r="3.4" fill="#FFBB3E" />
        <circle cx="50" cy="46" r="1.8" fill="#FFFFFF" />
      </svg>
    </div>
  );
}
