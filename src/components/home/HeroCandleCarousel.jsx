import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCms } from '../../context/CmsContext';

export default function HeroCandleCarousel() {
  const { cms } = useCms();

  const fallbackSlide = {
    id: 'slide-oceano',
    badge: 'Edição Especial Artesanal',
    title: 'Vela Oceano & Ametista Glow',
    subtitle: 'Cristais naturais energizados com cera translúcida vegetal e aroma calmante de lavanda francesa.',
    price: 59.90,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=80',
    link: '/loja'
  };

  const slides = (cms?.heroCarousel && Array.isArray(cms.heroCarousel) && cms.heroCarousel.length > 0)
    ? cms.heroCarousel.filter(s => s && s.active !== false)
    : [fallbackSlide];

  const effectiveSlides = slides.length > 0 ? slides : [fallbackSlide];
  const totalSlides = effectiveSlides.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Garante que o índice não fique fora de alcance se slides forem removidos
  useEffect(() => {
    if (currentIndex >= totalSlides && totalSlides > 0) {
      setCurrentIndex(0);
    }
  }, [totalSlides, currentIndex]);

  const handleNext = useCallback(() => {
    if (totalSlides <= 1) return;
    setCurrentIndex(prev => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    if (totalSlides <= 1) return;
    setCurrentIndex(prev => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const handleGoTo = (idx) => {
    setCurrentIndex(idx);
  };

  // Autoplay com pausa ao passar o mouse
  useEffect(() => {
    if (isHovered || totalSlides <= 1) return;

    const interval = setInterval(() => {
      handleNext();
    }, 4500);

    return () => clearInterval(interval);
  }, [isHovered, totalSlides, handleNext]);

  // Suporte a gestos touch (swipe em smartphones e tablets)
  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNext(); // Swipe para a esquerda -> próximo
      } else {
        handlePrev(); // Swipe para a direita -> anterior
      }
    }
  };

  const currentSlide = effectiveSlides[currentIndex] || effectiveSlides[0] || fallbackSlide;

  const rawPrice = currentSlide?.price;
  const numericPrice = typeof rawPrice === 'number' ? rawPrice : parseFloat(String(rawPrice || '').replace(/[^\d.-]/g, ''));
  const priceFormatted = !isNaN(numericPrice) && numericPrice > 0
    ? numericPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    : 'R$ 49,90';

  return (
    <div
      className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border-2 border-[#B3A374] bg-[#FBF9F9] group select-none aspect-[4/3] sm:aspect-square lg:aspect-auto lg:h-[480px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Carrossel de Velas Artesanais em Destaque"
    >
      {/* Auréola Dourada Mística no Fundo */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#FFBB3E]/30 blur-2xl pointer-events-none -z-10"></div>

      {/* Imagem do Slide com Transição Suave */}
      <div className="relative w-full h-full overflow-hidden">
        <img
          key={currentSlide.id || currentIndex}
          src={currentSlide.image}
          alt={currentSlide.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 animate-fade-in"
          loading="eager"
        />
        {/* Gradiente de Proteção de Leitura */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/95 via-[#1A1A1A]/35 to-transparent"></div>
      </div>

      {/* Badge Superior: Contador de Slides e Status */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
        <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-[#FFBB3E] border border-[#B3A374]/50 gdl-tracked-caps text-[9px] font-bold shadow-xs flex items-center gap-1.5 pointer-events-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FFBB3E] animate-pulse"></span>
          <span>Destaques da Artesã</span>
        </span>

        {totalSlides > 1 && (
          <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-white/90 text-[10px] font-semibold border border-white/20 tracking-wider">
            {currentIndex + 1} / {totalSlides}
          </span>
        )}
      </div>

      {/* Botões de Navegação Lateral (< e >) */}
      {totalSlides > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-[#B3A374] text-white backdrop-blur-md border border-white/30 transition-all flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 shadow-md active:scale-90 z-20 cursor-pointer"
            aria-label="Vela anterior"
            title="Vela anterior"
          >
            <span className="material-symbols-outlined text-lg sm:text-xl">chevron_left</span>
          </button>

          <button
            onClick={handleNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-[#B3A374] text-white backdrop-blur-md border border-white/30 transition-all flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 shadow-md active:scale-90 z-20 cursor-pointer"
            aria-label="Próxima vela"
            title="Próxima vela"
          >
            <span className="material-symbols-outlined text-lg sm:text-xl">chevron_right</span>
          </button>
        </>
      )}

      {/* Conteúdo Informativo da Vela (Inferior) */}
      <div className="absolute bottom-6 left-6 right-6 text-white space-y-2 z-10">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-3 py-1 rounded-full bg-[#B3A374] text-white gdl-tracked-caps text-[10px] font-bold shadow-xs">
            {currentSlide.badge || 'Edição Especial Artesanal'}
          </span>
          <span className="text-[10px] text-white/80 font-medium hidden sm:inline">
            100% Cera Vegetal
          </span>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white drop-shadow-md leading-tight line-clamp-1">
          {currentSlide.title}
        </h2>

        <p className="text-xs text-white/90 line-clamp-2 font-light leading-relaxed">
          {currentSlide.subtitle}
        </p>

        <div className="pt-2 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-[#B3A374] font-semibold uppercase tracking-wider">
              Valor Especial Pix
            </span>
            <span className="font-serif text-2xl font-bold text-[#FFBB3E]">
              {priceFormatted}
            </span>
          </div>

          <Link
            to={currentSlide.link || '/loja'}
            className="px-5 py-2.5 rounded-full bg-[#FBF9F9] hover:bg-[#B3A374] text-[#1A1A1A] hover:text-white font-semibold text-xs transition-all border border-[#B3A374] shadow-md flex items-center gap-1.5 active:scale-95"
          >
            <span>Ver Detalhes</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>

        {/* Indicadores / Pontos do Carrossel (Dots) */}
        {totalSlides > 1 && (
          <div className="pt-2 flex items-center justify-center gap-1.5">
            {effectiveSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleGoTo(idx)}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  currentIndex === idx
                    ? 'w-6 h-1.5 bg-[#FFBB3E] shadow-xs'
                    : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/80'
                }`}
                aria-label={`Ir para a vela ${idx + 1}`}
                title={`Ir para a vela ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

