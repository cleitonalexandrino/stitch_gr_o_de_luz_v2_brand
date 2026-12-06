import React from 'react';

/**
 * Emblema Oficial Grão de Luz
 * Fiel aos anexos oficiais (PDF 2 & Imagem 3):
 * - Modo "medallion": Medalhão circular creme luminoso (#F6F1EE) com a ilustração botânica oficial
 *   de alta definição e feixes solares radiantes (#FFBB3E), idêntico ao Cartão Oficial da marca.
 * - Modo vetorial ("badge"): Traçado SVG fiel às 3 pétalas entrelaçadas formando a gota central,
 *   pavio vertical reto (sem bolinha no topo), luz solar radiante na base e ramos botânicos suaves.
 */
export default function GraoDeLuzLogo({
  size = 'md',
  variant = 'badge',
  className = '',
  animated = false
}) {
  const sizeClasses = {
    xs: 'w-8 h-8',
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
    hero: 'w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64'
  };

  const containerSize = sizeClasses[size] || sizeClasses.md;

  // Medalhão Circular Oficial (Fiel ao PDF 2 & Imagem 3, sem bordas horizontais de recorte)
  if (variant === 'medallion' || size === 'hero') {
    return (
      <div
        className={`relative inline-flex items-center justify-center shrink-0 rounded-full overflow-hidden bg-[#F5EFEA] select-none ${containerSize} ${className}`}
        style={{
          boxShadow: '0 18px 50px -12px rgba(92, 74, 38, 0.28), 0 0 42px rgba(255, 187, 62, 0.2)'
        }}
        title="Ateliê Grão de Luz — Velas Aromáticas"
      >
        {/* Fundo luminoso contínuo em 360° que prolonga os raios solares acima e abaixo da gravura */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 52%, #FFFDF5 0%, #FFE094 26%, #F6D88E 42%, #F5EFEA 72%, #F5EFEA 100%)'
          }}
        />
        <img
          src="/images/emblema-oficial-grao-de-luz.jpg"
          alt="Emblema botânico oficial Grão de Luz com flor de lótus, ramos de louro e brilho da vela"
          className="relative z-10 w-[96%] aspect-[635/380] object-cover mix-blend-multiply"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 48% 47% at 50% 50%, black 54%, rgba(0,0,0,0.55) 74%, transparent 97%)',
            maskImage:
              'radial-gradient(ellipse 48% 47% at 50% 50%, black 54%, rgba(0,0,0,0.55) 74%, transparent 97%)'
          }}
        />
      </div>
    );
  }

  // Raios solares emanando do ponto luminoso central-inferior (50, 56), fiel à Imagem 3
  const sunRays = [
    { x1: 50, y1: 56, x2: 50, y2: 10, w: 2.2, o: 0.55 },
    { x1: 50, y1: 56, x2: 68, y2: 13, w: 1.8, o: 0.45 },
    { x1: 50, y1: 56, x2: 83, y2: 24, w: 2.4, o: 0.50 },
    { x1: 50, y1: 56, x2: 91, y2: 40, w: 1.8, o: 0.45 },
    { x1: 50, y1: 56, x2: 92, y2: 57, w: 2.2, o: 0.50 },
    { x1: 50, y1: 56, x2: 86, y2: 73, w: 1.8, o: 0.45 },
    { x1: 50, y1: 56, x2: 72, y2: 86, w: 2.0, o: 0.48 },
    { x1: 50, y1: 56, x2: 50, y2: 92, w: 2.2, o: 0.52 },
    { x1: 50, y1: 56, x2: 28, y2: 86, w: 2.0, o: 0.48 },
    { x1: 50, y1: 56, x2: 14, y2: 73, w: 1.8, o: 0.45 },
    { x1: 50, y1: 56, x2: 8, y2: 57, w: 2.2, o: 0.50 },
    { x1: 50, y1: 56, x2: 9, y2: 40, w: 1.8, o: 0.45 },
    { x1: 50, y1: 56, x2: 17, y2: 24, w: 2.4, o: 0.50 },
    { x1: 50, y1: 56, x2: 32, y2: 13, w: 1.8, o: 0.45 }
  ];

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 rounded-full select-none ${containerSize} ${className}`}
      title="Ateliê Grão de Luz — Velas Aromáticas"
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Luz Radiante de Brilho da Vela (Núcleo branco brilhante + Âmbar #FFBB3E) */}
          <radialGradient id="gdlCoreSunburst" cx="50%" cy="56%" r="44%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="24%" stopColor="#FFF7D6" stopOpacity="0.95" />
            <stop offset="52%" stopColor="#FFBB3E" stopOpacity="0.58" />
            <stop offset="82%" stopColor="#FFBB3E" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F6F1EE" stopOpacity="0" />
          </radialGradient>

          {/* Ouro Botânico Oficial para as Pétalas Centrais Entrelaçadas */}
          <linearGradient id="gdlLotusGold" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#9E8D5E" />
            <stop offset="50%" stopColor="#B3A374" />
            <stop offset="100%" stopColor="#8C7B4E" />
          </linearGradient>

          <clipPath id="gdlSealClip">
            <circle cx="50" cy="50" r="47.5" />
          </clipPath>
        </defs>

        {/* 1. Fundo Circular Creme Luminoso (Fiel ao selo do PDF 2) */}
        <circle cx="50" cy="50" r="48" fill="#F6F1EE" stroke="#B3A374" strokeWidth="1.2" strokeOpacity="0.55" />

        <g clipPath="url(#gdlSealClip)">
          {/* 2. Auréola e Feixes Solares Radiantes */}
          <circle
            cx="50"
            cy="56"
            r="42"
            fill="url(#gdlCoreSunburst)"
            className={animated ? 'animate-pulse' : ''}
          />

          <g opacity="0.65">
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

          {/* Brilho branco puro atrás da base da gota central (exatamente como na Imagem 3) */}
          <circle cx="50" cy="58" r="15" fill="#FFFFFF" fillOpacity="0.9" />

          {/* 3. Ramos Botânicos Laterais Delicados (Menos destaque, traço fino ~0.75px) */}
          <g
            fill="none"
            stroke="#9B8B5E"
            strokeWidth="0.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.62"
          >
            {/* Ramo Esquerdo */}
            <path d="M 50 76 C 34 74 22 61 20 39 C 19.5 32 21 25 23 20" />
            <path d="M 22 25 C 19 22 18 18 20 15 C 22 18 23 22 22 25" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 20.5 33 C 16 31 14 28 15 24 C 18 26 20 29 20.5 33" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 21 35 C 24 32 26 28 26.5 24 C 26.5 29 24 33 21 35" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 20.5 44 C 15 43 12 40 13 36 C 17 37 19.5 40 20.5 44" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 21.5 46 C 25 43 27.5 39 28 35 C 28 40 25 44 21.5 46" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 23 55 C 17 56 14 54 15 50 C 19 50 21.5 53 23 55" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 24.5 57 C 28 55 30 51 30.5 47 C 30.5 52 28 55 24.5 57" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 29 65 C 23 67 20 66 21 62 C 25 62 27.5 64 29 65" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 38 72 C 33 75 30 74 31 71 C 34 70 36.5 71 38 72" fill="#B3A374" fillOpacity="0.18" />

            {/* Ramo Direito */}
            <path d="M 50 76 C 66 74 78 61 80 39 C 80.5 32 79 25 77 20" />
            <path d="M 78 25 C 81 22 82 18 80 15 C 78 18 77 22 78 25" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 79.5 33 C 84 31 86 28 85 24 C 82 26 80 29 79.5 33" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 79 35 C 76 32 74 28 73.5 24 C 73.5 29 76 33 79 35" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 79.5 44 C 85 43 88 40 87 36 C 83 37 80.5 40 79.5 44" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 78.5 46 C 75 43 72.5 39 72 35 C 72 40 75 44 78.5 46" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 77 55 C 83 56 86 54 85 50 C 81 50 78.5 53 77 55" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 75.5 57 C 72 55 70 51 69.5 47 C 69.5 52 72 55 75.5 57" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 71 65 C 77 67 80 66 79 62 C 75 62 72.5 64 71 65" fill="#B3A374" fillOpacity="0.18" />
            <path d="M 62 72 C 67 75 70 74 69 71 C 66 70 63.5 71 62 72" fill="#B3A374" fillOpacity="0.18" />

            {/* Laço delicado na base dos ramos */}
            <path d="M 50 76 C 46 78 43 80 41 82" />
            <path d="M 50 76 C 54 78 57 80 59 82" />
            <path d="M 50 76 L 48.5 84" />
            <path d="M 50 76 L 51.5 84" />
          </g>

          {/* 4. Pétalas Centrais Entrelaçadas + Gota Interna + Pavio Reto (Geometria exata da Imagem 3) */}
          <g
            fill="none"
            stroke="url(#gdlLotusGold)"
            strokeWidth="2.7"
            strokeLinecap="butt"
            strokeLinejoin="miter"
            strokeMiterlimit="6"
          >
            {/* Pétala Externa Esquerda cruzando para formar o lado direito da gota central */}
            <path d="M 50 64 C 35 62 29 49 32 28 C 46 33 56 43 56 53 C 56 58 53.5 62 50 64 Z" />

            {/* Pétala Externa Direita cruzando para formar o lado esquerdo da gota central */}
            <path d="M 50 64 C 65 62 71 49 68 28 C 54 33 44 43 44 53 C 44 58 46.5 62 50 64 Z" />

            {/* Pétala Central Alta Pontiaguda */}
            <path d="M 50 64 C 38 59 37 41 50 20 C 63 41 62 59 50 64 Z" />

            {/* Pavio Vertical Reto (da base até o interior da gota central, sem bolinha) */}
            <line x1="50" y1="70" x2="50" y2="49" strokeWidth="2.6" />
          </g>
        </g>
      </svg>
    </div>
  );
}
