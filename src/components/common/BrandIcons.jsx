import React from 'react';

/**
 * Ícone Oficial WhatsApp (Vetor limpo fiel ao Cartão Grão de Luz - PDF 2)
 */
export function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.97-.31-1.67-.61-2.93-1.27-4.85-4.22-5-4.41-.14-.2-1.19-1.59-1.19-3.03 0-1.44.75-2.15 1.02-2.44.27-.29.59-.37.79-.37.2 0 .39.01.57.01.18.01.43-.07.67.51.25.6.84 2.06.91 2.21.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.29.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.38 1.46.29.15.46.12.63-.07.17-.2.74-.86.94-1.16.2-.29.39-.25.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.08.13.08.72-.16 1.4z" />
    </svg>
  );
}

/**
 * Ícone Oficial Instagram (Vetor limpo fiel ao Cartão Grão de Luz - PDF 2)
 */
export function InstagramIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  );
}

/**
 * Ícone de Mão de Toque com Raios de Clique (Fiel ao PDF 2 "CLIQUE NOS ÍCONES PARA INTERAGIR")
 */
export function TapHandIcon({ className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 48 54"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Raios de toque superiores */}
      <line x1="22" y1="3" x2="22" y2="7" />
      <line x1="13" y1="6.5" x2="16" y2="9.5" />
      <line x1="31" y1="6.5" x2="28" y2="9.5" />
      <line x1="10" y1="14" x2="14" y2="14" />
      <line x1="34" y1="14" x2="30" y2="14" />

      {/* Mão delicada apontando */}
      <path d="M19 31V15.5a3 3 0 0 1 6 0V26" />
      <path d="M25 24.5a2.8 2.8 0 0 1 5.6.4V28" />
      <path d="M30.6 26.5a2.7 2.7 0 0 1 5.4.6v2.4" />
      <path d="M36 28.8a2.5 2.5 0 0 1 4.5 1.6v6.6c0 7.2-5.3 13-12.2 13H24c-5.2 0-9.6-3.1-11.5-7.8l-2.9-7.1a2.8 2.8 0 0 1 4.8-2.8L19 31z" />
    </svg>
  );
}

/**
 * Tripla Faixa Metálica Dourada Escovada (Assinatura Superior do PDF 2)
 */
export function TripleGoldRibbon({ className = '' }) {
  return (
    <div className={`w-full select-none pointer-events-none ${className}`} aria-hidden="true">
      <div className="h-[5px] sm:h-[6px] w-full gdl-metallic-gold-bar" />
      <div className="h-[2.5px] w-full bg-[#EFEBEB]" />
      <div className="h-[5px] sm:h-[6px] w-full gdl-metallic-gold-bar" />
      <div className="h-[2.5px] w-full bg-[#EFEBEB]" />
      <div className="h-[5px] sm:h-[6px] w-full gdl-metallic-gold-bar" />
    </div>
  );
}
