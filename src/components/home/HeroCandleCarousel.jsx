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

  useEffect(() => {
    if (isHovered || totalSlides <= 1) return;
    const interval = setInterval(() => {
      handleNext();
    }, 5200);
    return () => clearInterval(interval);
  }, [isHovered, totalSlides, handleNext]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  const currentSlide = effectiveSlides[currentIndex] || effectiveSlides[0] || fallbackSlide;

  const rawPrice = currentSlide?.price;
  const numericPrice = typeof rawPrice === 'number' ? rawPrice : parseFloat(String(rawPrice || '').replace(/[^\d.-]/g, ''));
  const priceFormatted = !isNaN(numericPrice) && numericPrice > 0
    ? numericPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    : 'R$ 49,90';

  return (
    <figure
      className="relative mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden border border-[#B3A374]/70 bg-[#FAF8F7] shadow-luxe group select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Velas artesanais em destaque"
    >
      {/* Fotografia Principal da Vela */}
      <div className="relative aspect-[4/4.2] sm:aspect-[4/4.1] overflow-hidden bg-[#E6DFD8]">
        <img
          key={currentSlide.id || currentIndex}
          src={currentSlide.image}
          alt={currentSlide.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211C16]/90 via-[#211C16]/25 to-transparent" />

        {/* Topo discreto com identificação e contador */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span className="px-3 py-1 rounded-full bg-[#211C16]/55 backdrop-blur-md text-[#FAF8F7] border border-[#B3A374]/45 text-[11px] font-medium flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFBB3E]" />
            <span>{currentSlide.badge || 'Seleção da artesã'}</span>
          </span>

          {totalSlides > 1 && (
            <span className="px-2.5 py-1 rounded-full bg-[#211C16]/55 backdrop-blur-md text-white/90 text-[11px] font-medium">
              {currentIndex + 1} / {totalSlides}
            </span>
          )}
        </div>

        {/* Setas laterais */}
        {totalSlides > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#211C16]/45 hover:bg-[#806739] text-white backdrop-blur-sm border border-white/25 transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Vela anterior"
            >
              <span className="material-symbols-outlined text-lg">chevron_left</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#211C16]/45 hover:bg-[#806739] text-white backdrop-blur-sm border border-white/25 transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Próxima vela"
            >
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </button>
          </>
        )}

        {/* Legenda Editorial Inferior */}
        <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white space-y-2">
          <h2 className="font-serif font-normal text-xl sm:text-[26px] text-white leading-snug line-clamp-2">
            {currentSlide.title}
          </h2>

          <p className="text-xs sm:text-[13px] text-white/85 line-clamp-2 leading-relaxed">
            {currentSlide.subtitle}
          </p>

          <div className="pt-2 flex items-end justify-between gap-4 border-t border-white/15">
            <div>
              <span className="block text-[11px] text-[#E6DFD8]">
                Valor via Pix · 100% cera vegetal
              </span>
              <span className="font-serif font-normal text-2xl sm:text-[26px] text-[#FFBB3E] leading-none">
                {priceFormatted}
              </span>
            </div>

            <Link
              to={currentSlide.link || '/loja'}
              className="px-4 py-2 rounded-full bg-[#EFEBEB] hover:bg-[#B3A374] text-[#2B2620] hover:text-white text-xs font-semibold transition-colors"
            >
              Conhecer vela
            </Link>
          </div>

          {totalSlides > 1 && (
            <div className="pt-2 flex items-center justify-center gap-1.5">
              {effectiveSlides.map((slide, idx) => (
                <button
                  key={slide.id || idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Ir para vela ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx
                      ? 'w-6 bg-[#FFBB3E]'
                      : 'w-1.5 bg-white/45 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          )}
        </figcaption>
      </div>
    </figure>
  );
}
