import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import MainFooter from '../components/layout/MainFooter';
import SeoHead from '../components/seo/SeoHead';
import FaqSection from '../components/sections/FaqSection';
import HeroCandleCarousel from '../components/home/HeroCandleCarousel';
import GraoDeLuzLogo from '../components/common/GraoDeLuzLogo';
import { WhatsAppIcon, InstagramIcon, TapHandIcon } from '../components/common/BrandIcons';
import { useCms } from '../context/CmsContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function LandingPage() {
  const { cms, getProductWhatsAppUrl } = useCms();
  const { addToCart } = useCart();
  const toast = useToast();

  const pitches = cms?.pitches || {};
  const banners = cms?.banners || {};
  const settings = cms?.settings || {};
  const products = cms?.products || [];

  const [selectedCategory, setSelectedCategory] = useState('Todas');

  const rawCategories = cms?.categories && cms.categories.length > 0
    ? cms.categories
    : [...new Set(products.map(p => p.category).filter(Boolean))];
  const categories = ['Todas', ...rawCategories];

  const displayCandles = selectedCategory === 'Todas'
    ? products.slice(0, 4)
    : products.filter(p => p.category === selectedCategory);

  const phone = (settings.whatsappNumber || '5511922415893').replace(/\D/g, '');
  const artisanName = settings.artisanName || 'Ludimilla';
  const directWhatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(`Olá ${artisanName}! Vim pelo site da Grão de Luz e gostaria de conhecer as velas aromáticas.`)}`;
  const instagramUrl = settings.instagramUrl || 'https://www.instagram.com/grao.de_luz/';

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.show(`"${product.title}" adicionada à sacola.`, 'success');
  };

  return (
    <div className="bg-[#EFEBEB] text-[#2B2620] flex flex-col min-h-screen">
      <SeoHead
        title="Velas Aromáticas Artesanais 100% Vegetais | Grão de Luz"
        description="Velas botânicas derramadas à mão em São Paulo Capital com cera de coco e pavio de algodão. Aromaterapia pura e acolhedora. Peça via Pix no WhatsApp!"
        keywords="velas aromáticas, velas artesanais, vela cera de coco, velas botânicas, aromaterapia, velas sem parafina, ateliê grão de luz, são paulo"
        canonicalUrl="/"
        ogImage={banners.heroDesktop || 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=80'}
      />

      <Navbar />

      <main className="flex-1">
        {/* 1. ABERTURA EDITORIAL DO ATELIÊ */}
        <section
          className="relative overflow-hidden py-12 sm:py-16 lg:py-20 border-b border-[#B3A374]/35 gdl-candlelight-soft"
          aria-label="Apresentação do Ateliê Grão de Luz"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Coluna Editorial Esquerda */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <p className="text-xs sm:text-[13px] text-[#806739] font-medium tracking-wide">
                  {pitches.heroBadge || 'Feito à mão em São Paulo · Cera 100% vegetal'}
                </p>

                <h1 className="font-serif font-normal text-4xl sm:text-5xl lg:text-[58px] text-[#2B2620] leading-[1.06]">
                  {pitches.heroTitle || 'Aqueça sua alma com a luz pura da natureza'}
                </h1>

                <p className="text-base sm:text-[17px] text-[#5E5850] max-w-[54ch] mx-auto lg:mx-0 leading-[1.68]">
                  {pitches.heroSubtitle || 'Velas botânicas aromáticas com cera de coco, pavio de puro algodão e fragrâncias que transformam sua casa em um refúgio acolhedor.'}
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                  <Link
                    to={pitches.heroCtaLink || '/loja'}
                    className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#806739] hover:bg-[#6B552D] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-candle"
                  >
                    <span>{pitches.heroCtaText || 'Explorar catálogo'}</span>
                  </Link>

                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#FAF8F7] hover:bg-[#E6DFD8] text-[#2B2620] border border-[#B3A374] font-semibold text-sm transition-colors flex items-center justify-center gap-2.5"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#806739]" />
                    <span>Pedir pelo WhatsApp (Pix)</span>
                  </a>
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs text-[#5E5850] border-t border-[#B3A374]/25">
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center text-[#FFBB3E]" aria-hidden="true">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className="material-symbols-outlined text-[15px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <span className="font-semibold text-[#2B2620]">4.9</span>
                    <span>Mais de 500 lares iluminados</span>
                  </div>

                  <span className="hidden sm:inline text-[#B3A374]" aria-hidden="true">|</span>

                  <span>Derramadas artesanalmente por {artisanName}</span>
                </div>
              </div>

              {/* Coluna Direita: Vitrine Rotativa da Artesã */}
              <div className="lg:col-span-5">
                <HeroCandleCarousel />
              </div>
            </div>
          </div>
        </section>

        {/* 2. TOTEM ARQUITETÔNICO OFICIAL DA MARCA (Fiel ao PDF 2: Horizonte Bipartido + Medalhão Luminoso + Interação) */}
        <section aria-label="Cartão interativo oficial Grão de Luz" className="border-b border-[#B3A374]/35">
          {/* Horizonte Superior (#DDD9D2) encontrando o Campo Ouro Botânico (#B3A374) */}
          <div className="gdl-horizon-split pt-12 pb-10 sm:pt-14 sm:pb-12 px-4">
            <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
              {/* Medalhão Circular Creme Luminoso sobre a linha do horizonte */}
              <GraoDeLuzLogo size="hero" variant="medallion" />

              {/* Dois Círculos Bronze-Ouro Interativos (WhatsApp & Instagram Oficiais) */}
              <div className="mt-7 flex items-center justify-center gap-7 sm:gap-9">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gdl-bronze-circle w-16 h-16 sm:w-[72px] sm:h-[72px] shadow-md"
                  title={`Conversar com ${artisanName} no WhatsApp`}
                  aria-label={`Conversar com ${artisanName} no WhatsApp`}
                >
                  <WhatsAppIcon className="w-8 h-8 sm:w-9 sm:h-9" />
                </a>

                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gdl-bronze-circle w-16 h-16 sm:w-[72px] sm:h-[72px] shadow-md"
                  title="Visitar Instagram @grao.de_luz"
                  aria-label="Visitar Instagram oficial Grão de Luz"
                >
                  <InstagramIcon className="w-8 h-8 sm:w-9 sm:h-9" />
                </a>
              </div>

              {/* Ícone de Mão de Toque + Pílula Oficial "CLIQUE NOS ÍCONES PARA INTERAGIR" */}
              <div className="mt-4 flex flex-col items-center gap-2">
                <TapHandIcon className="w-9 h-10 text-[#7A6234]" />
                <div className="px-6 py-1.5 rounded-full bg-[#806739] text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase shadow-xs">
                  CLIQUE NOS ÍCONES PARA INTERAGIR
                </div>
              </div>
            </div>
          </div>

          {/* Faixa de Assinatura Tipográfica em Linho (#EFEBEB) com The Seasons + Open Sans */}
          <div className="bg-[#EFEBEB] py-7 px-4 text-center border-t border-[#B3A374]/25">
            <p className="font-serif font-normal text-4xl sm:text-5xl text-[#B3A374] leading-none">
              Grão de Luz
            </p>
            <p className="gdl-brand-sub text-[11px] sm:text-xs text-[#B3A374] font-semibold mt-2">
              VELAS AROMÁTICAS
            </p>
          </div>
        </section>

        {/* 3. ESSÊNCIA DO ATELIÊ ( Livro-Razão Botânico em 4 Colunas com Filetes Finos, sem caixas genéricas ) */}
        <section
          className="py-14 sm:py-16 bg-[#F8F6F5] border-b border-[#B3A374]/35"
          aria-labelledby="diferenciais-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2
                id="diferenciais-heading"
                className="font-serif font-normal text-3xl sm:text-4xl text-[#2B2620]"
              >
                A essência do ateliê
              </h2>
              <p className="text-sm text-[#5E5850] mt-2 leading-relaxed">
                Matérias-primas limpas, perfumaria botânica e produção em pequenos lotes.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#B3A374]/30 border-t border-b border-[#B3A374]/30">
              {(pitches.values || []).map((val, idx) => (
                <article
                  key={idx}
                  className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-2.5"
                >
                  <span className="material-symbols-outlined text-2xl text-[#806739]">
                    {val.icon}
                  </span>
                  <h3 className="font-serif font-normal text-xl text-[#2B2620]">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#5E5850] leading-relaxed">
                    {val.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. VITRINE DE VELAS AROMÁTICAS */}
        <section
          className="py-16 sm:py-20 bg-[#EFEBEB] border-b border-[#B3A374]/35"
          aria-labelledby="vitrine-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2
                  id="vitrine-heading"
                  className="font-serif font-normal text-3xl sm:text-4xl text-[#2B2620]"
                >
                  Velas aromáticas em destaque
                </h2>
                <p className="text-sm text-[#5E5850] mt-1">
                  Escolha sua coleção ou encomende direto pelo WhatsApp via Pix.
                </p>
              </div>
              <Link
                to="/loja"
                className="text-sm font-semibold text-[#806739] hover:text-[#2B2620] underline underline-offset-4 transition-colors"
              >
                Ver catálogo completo
              </Link>
            </div>

            {/* Filtros de Coleções Limpos */}
            <div className="flex flex-wrap items-center gap-2 pb-7" role="tablist">
              {categories.map((cat) => {
                const selected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    role="tab"
                    aria-selected={selected}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors border cursor-pointer ${
                      selected
                        ? 'bg-[#806739] text-white border-[#806739]'
                        : 'bg-[#FAF8F7] text-[#5E5850] border-[#B3A374]/40 hover:border-[#806739] hover:text-[#2B2620]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Grade Editorial de Velas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayCandles.map((product) => {
                const whatsappUrl = getProductWhatsAppUrl(product);
                const priceFormatted = Number(product.price).toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                });

                return (
                  <article
                    key={product.id}
                    className="bg-[#FAF8F7] rounded-xl border border-[#B3A374]/45 overflow-hidden flex flex-col group transition-shadow hover:shadow-luxe"
                  >
                    <Link
                      to={product.route || '/loja'}
                      className="relative aspect-square overflow-hidden bg-[#E6DFD8] block"
                    >
                      <img
                        src={product.image}
                        alt={`Vela aromática ${product.title} — ${product.category}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                      {product.featured && (
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#FAF8F7]/90 backdrop-blur-xs text-[#806739] border border-[#B3A374]/50 text-[11px] font-medium">
                          Destaque
                        </span>
                      )}
                    </Link>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <span className="text-[11px] text-[#806739] font-medium block">
                          {product.category}
                        </span>
                        <Link
                          to={product.route || '/loja'}
                          className="hover:text-[#806739] transition-colors"
                        >
                          <h3 className="font-serif font-normal text-xl text-[#2B2620] mt-1 leading-snug line-clamp-2">
                            {product.title}
                          </h3>
                        </Link>
                        <p className="text-xs text-[#5E5850] line-clamp-2 mt-1.5 leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#B3A374]/25 space-y-3">
                        <div className="flex items-baseline justify-between">
                          <span className="font-serif font-normal text-2xl text-[#2B2620]">
                            {priceFormatted}
                          </span>
                          <span className="text-[11px] text-[#5E5850]">
                            {product.weight || '180g'}
                          </span>
                        </div>

                        <div className="space-y-2">
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-2.5 px-3 rounded-lg bg-[#806739] hover:bg-[#6B552D] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                          >
                            <WhatsAppIcon className="w-4 h-4" />
                            <span>Pedir via Pix no WhatsApp</span>
                          </a>

                          <button
                            type="button"
                            onClick={(e) => handleAddToCart(product, e)}
                            className="w-full py-2 px-3 rounded-lg bg-transparent hover:bg-[#EFEBEB] text-[#2B2620] text-xs font-medium flex items-center justify-center gap-1.5 transition-colors border border-[#B3A374]/50 cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[16px]">shopping_bag</span>
                            <span>Adicionar à sacola</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. LEMBRANCINHAS PERSONALIZADAS & EVENTOS */}
        <section
          className="py-16 bg-[#F8F6F5] border-b border-[#B3A374]/35"
          aria-labelledby="eventos-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#B3A374]/50 bg-[#E6DFD8]">
                  <img
                    src={banners.eventsBanner || '/images/vela-casamento-botanico.jpg'}
                    alt={banners.eventsTitle || 'Lembrancinhas personalizadas Grão de Luz'}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs text-[#806739] font-medium">
                  Noivas, maternidade, batizados e eventos
                </p>
                <h2
                  id="eventos-heading"
                  className="font-serif font-normal text-3xl sm:text-4xl text-[#2B2620] leading-tight"
                >
                  {banners.eventsTitle || 'Lembrancinhas Especiais & Eventos'}
                </h2>
                <p className="text-sm sm:text-base text-[#5E5850] max-w-[56ch] leading-relaxed">
                  {banners.eventsSubtitle || 'Casamentos, maternidade, batizados e presentes corporativos feitos sob medida para a sua história, com descontos progressivos a partir de 30 unidades.'}
                </p>
                <div className="pt-2">
                  <Link
                    to="/orcamento-eventos"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B3A374] hover:bg-[#806739] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Simular orçamento para meu evento</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. PERGUNTAS FREQUENTES & CUIDADOS BOTÂNICOS */}
        <FaqSection />

        {/* 7. PALAVRA DA ARTESÃ */}
        <section className="py-16 sm:py-20 bg-[#F8F6F5]" aria-labelledby="manifesto-heading">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <blockquote className="font-serif font-normal italic text-2xl sm:text-3xl text-[#2B2620] leading-relaxed">
              “{pitches.storyQuote || 'Cada vela é derramada à mão em pequenos lotes com intenção de paz, afeto e presença.'}”
            </blockquote>
            <div className="pt-2 space-y-1.5">
              <h2 id="manifesto-heading" className="text-xs font-semibold text-[#806739] tracking-wide">
                {pitches.storyAuthor || `${artisanName || 'Ludimilla Galo'} — Mestra Artesã e Fundadora`}
              </h2>
              <p className="text-xs sm:text-sm text-[#5E5850] max-w-xl mx-auto leading-relaxed">
                {pitches.storyBio || 'O Ateliê Grão de Luz nasceu em São Paulo do desejo de desacelerar o ritmo do dia a dia e resgatar momentos sagrados de autocuidado através da chama e de aromas naturais da flora brasileira.'}
              </p>
            </div>
          </div>
        </section>
      </main>

      <MainFooter />
    </div>
  );
}
