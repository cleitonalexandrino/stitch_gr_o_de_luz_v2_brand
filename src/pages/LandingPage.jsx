import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import MainFooter from '../components/layout/MainFooter';
import SeoHead from '../components/seo/SeoHead';
import FaqSection from '../components/sections/FaqSection';
import HeroCandleCarousel from '../components/home/HeroCandleCarousel';
import { useCms } from '../context/CmsContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function LandingPage() {
  const navigate = useNavigate();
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
    toast.show(`"${product.title}" adicionada à sua sacola!`, 'success');
  };

  return (
    <div className="bg-[#EFEBEB] text-[#1A1A1A] flex flex-col min-h-screen">
      {/* Otimização de SEO On-Page, Open Graph e E-E-A-T */}
      <SeoHead
        title="Velas Aromáticas Artesanais 100% Vegetais | Grão de Luz"
        description="Velas botânicas derramadas à mão em São Paulo Capital com cera de coco e pavio de algodão. Aromaterapia pura e acolhedora. Peça via Pix no WhatsApp!"
        keywords="velas aromáticas, velas artesanais, vela cera de coco, velas botânicas, aromaterapia, velas sem parafina, ateliê grão de luz, são paulo"
        canonicalUrl="/"
        ogImage={banners.heroDesktop || 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=80'}
      />

      <Navbar />

      <main className="flex-1">
        
        {/* HERO SECTION COM HALO LUMINOSO DE VELA & MOLDURA FINA DOURADA */}
        <section className="relative overflow-hidden py-12 lg:py-20 border-b border-[#B3A374]/30 gdl-candlelight-soft" aria-label="Apresentação do Ateliê Botânico">
          
          {/* Luz de Fundo Difusa Candlelight Bloom */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#FFBB3E]/20 blur-3xl pointer-events-none -z-10"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              
              {/* Coluna da Esquerda: Storytelling, Tipografia The Seasons & Badges de Ação */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                
                {/* Badge Botânico com Moldura Fina Dourada */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FBF9F9] text-[#1A1A1A] border border-[#B3A374] shadow-xs">
                  <span className="material-symbols-outlined text-sm text-[#FFBB3E]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    spa
                  </span>
                  <span className="gdl-tracked-caps text-[10px] font-semibold text-[#1A1A1A]">
                    {pitches.heroBadge || 'Ateliê Botânico • Feito à Mão em São Paulo'}
                  </span>
                </div>

                {/* H1 Semântico Único com The Seasons (Foco na Palavra-chave Principal) */}
                <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1A1A1A] leading-[1.12]">
                  {pitches.heroTitle || 'Velas Aromáticas Artesanais em Cera 100% Vegetal'}
                </h1>

                {/* Subtítulo em Open Sans com respiro */}
                <p className="text-base sm:text-lg text-[#59534E] max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                  {pitches.heroSubtitle || 'Velas botânicas com blend exclusivo de ceras 100% vegetais de coco e palma, pavio de puro algodão e fragrâncias que transformam sua casa em um refúgio acolhedor.'}
                </p>

                {/* Botões de Ação com Estilo Dourado / Cartão Digital */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                  <Link
                    to="/loja"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#B3A374] hover:bg-[#A39263] text-white font-semibold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-lg">storefront</span>
                    <span>{pitches.heroCtaText || 'Explorar Coleções'}</span>
                  </Link>

                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#FBF9F9] hover:bg-[#F2ECE8] text-[#1A1A1A] border border-[#B3A374] font-semibold text-xs uppercase tracking-wider shadow-xs transition-all flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-lg text-[#B3A374]">chat</span>
                    <span>Pedir no WhatsApp (Pix)</span>
                  </a>
                </div>

                {/* Bloco Cartão Digital de Interação Rápida */}
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 text-xs text-[#66615B] border-t border-[#B3A374]/20">
                  <div className="flex items-center gap-2">
                    <span className="gdl-tracked-caps text-[9px] font-bold text-[#B3A374]">
                      Interaja com a Artesã:
                    </span>
                    <a
                      href={directWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gdl-action-circle w-9 h-9"
                      title={`Falar no WhatsApp da Artesã ${artisanName}`}
                    >
                      <span className="material-symbols-outlined text-base">chat</span>
                    </a>
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gdl-action-circle w-9 h-9 bg-[#B3A374]/80 hover:bg-[#B3A374]"
                      title="Instagram Oficial Grão de Luz"
                    >
                      <span className="material-symbols-outlined text-base">photo_camera</span>
                    </a>
                  </div>

                  <span className="hidden sm:inline text-[#B3A374]">•</span>

                  <div className="flex items-center gap-1 text-[#FFBB3E]">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                        star
                      </span>
                    ))}
                    <span className="text-xs text-[#1A1A1A] font-semibold ml-1">
                      4.9 (Mais de 500 lares iluminados)
                    </span>
                  </div>
                </div>

              </div>

              {/* Coluna da Direita: Carrossel de Velas em Destaque com Moldura Dourada & Halo */}
              <div className="lg:col-span-5">
                <HeroCandleCarousel />
              </div>

            </div>
          </div>
        </section>

        {/* 4 PILARES COM MOLDURA DOURADA & PAPEL TIMBRADO */}
        <section className="py-16 bg-[#EFEBEB] border-b border-[#B3A374]/30 relative" aria-labelledby="diferenciais-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="gdl-tracked-caps text-xs font-bold text-[#B3A374] block mb-1">
                Autenticidade &amp; Luz Pura
              </span>
              <h2 id="diferenciais-heading" className="font-serif text-2xl sm:text-4xl font-bold text-[#1A1A1A]">
                A Essência do Ateliê Grão de Luz
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(pitches.values || []).map((val, idx) => (
                <article
                  key={idx}
                  className="p-6 rounded-2xl bg-[#FBF9F9] border border-[#B3A374]/60 hover:border-[#B3A374] hover:shadow-lg transition-all flex flex-col items-center text-center space-y-3 relative group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#B3A374]/15 border border-[#B3A374] text-[#B3A374] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-2xl">{val.icon}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">
                    {val.title}
                  </h3>
                  <p className="text-xs text-[#59534E] leading-relaxed">
                    {val.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* VITRINE DE PRODUTOS BOTÂNICOS */}
        <section className="py-16 bg-[#E5DFD9]/40 border-b border-[#B3A374]/30" aria-labelledby="vitrine-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="gdl-tracked-caps text-xs font-bold text-[#B3A374] block mb-1">
                  Feitas à Mão sob Encomenda
                </span>
                <h2 id="vitrine-heading" className="font-serif text-2xl sm:text-4xl font-bold text-[#1A1A1A]">
                  Velas Aromáticas em Destaque no Ateliê
                </h2>
              </div>
              <Link
                to="/loja"
                className="inline-flex items-center gap-1.5 text-xs font-bold gdl-tracked-caps text-[#B3A374] hover:text-[#1A1A1A] transition-colors"
              >
                <span>Explorar Loja Completa</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>

            {/* Filtros de Coleções Interativos na Vitrine Principal */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-6 mb-2" role="tablist">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all border ${
                    selectedCategory === cat
                      ? 'bg-[#B3A374] text-white border-[#B3A374] shadow-xs'
                      : 'bg-[#FBF9F9] text-[#59534E] border-[#B3A374]/30 hover:border-[#B3A374] hover:text-[#1A1A1A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid Responsivo de Produtos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayCandles.map((product) => {
                const whatsappUrl = getProductWhatsAppUrl(product);
                const priceFormatted = Number(product.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

                return (
                  <article
                    key={product.id}
                    className="bg-[#FBF9F9] rounded-2xl border border-[#B3A374]/50 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col group"
                  >
                    {/* Imagem do Produto */}
                    <div className="relative aspect-square overflow-hidden bg-[#EFEBEB]">
                      <img
                        src={product.image}
                        alt={`Vela aromática ${product.title} - ${product.category} Grão de Luz`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      {product.featured && (
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#B3A374] text-white gdl-tracked-caps text-[9px] font-bold shadow-xs">
                          Destaque
                        </span>
                      )}
                    </div>

                    {/* Detalhes do Produto */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <span className="gdl-tracked-caps text-[9px] font-bold text-[#B3A374] block">
                          {product.category}
                        </span>
                        <Link to={product.route || '/loja'} className="hover:text-[#B3A374] transition-colors">
                          <h3 className="font-serif font-bold text-base text-[#1A1A1A] mt-1 line-clamp-1">
                            {product.title}
                          </h3>
                        </Link>
                        <p className="text-xs text-[#59534E] line-clamp-2 mt-1">
                          {product.description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[#B3A374]/20">
                        <div className="flex items-baseline justify-between mb-3">
                          <span className="font-serif text-xl font-bold text-[#1A1A1A]">
                            {priceFormatted}
                          </span>
                          <span className="text-[10px] text-[#66615B]">
                            {product.weight || '180g'}
                          </span>
                        </div>

                        {/* Botões de Ação: WhatsApp Direto (Pix) + Sacola */}
                        <div className="space-y-2">
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-2.5 px-3 rounded-xl bg-[#B3A374] hover:bg-[#A39263] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                          >
                            <span className="material-symbols-outlined text-base">chat</span>
                            <span>Pedir no WhatsApp (Pix)</span>
                          </a>

                          <button
                            onClick={(e) => handleAddToCart(product, e)}
                            className="w-full py-2 px-3 rounded-xl bg-[#EFEBEB] hover:bg-[#E5DFD9] text-[#1A1A1A] text-xs font-medium flex items-center justify-center gap-1.5 transition-colors border border-[#B3A374]/40"
                          >
                            <span className="material-symbols-outlined text-base">shopping_bag</span>
                            <span>Adicionar à Sacola</span>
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

        {/* SEÇÃO DE PERGUNTAS FREQUENTES (INFORMATION GAIN & AI OVERVIEWS) */}
        <FaqSection />

        {/* CITAÇÃO DA FUNDADORA COM MOLDURA DOURADA PAPEL TIMBRADO (E-E-A-T) */}
        <section className="py-20 bg-[#EFEBEB]" aria-labelledby="manifesto-heading">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
            <div className="w-12 h-12 rounded-full bg-[#B3A374]/15 border border-[#B3A374] text-[#B3A374] mx-auto flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">format_quote</span>
            </div>
            <blockquote className="font-serif text-xl sm:text-3xl text-[#1A1A1A] italic leading-relaxed">
              "{pitches.storyQuote || 'Cada vela é derramada à mão em pequenos lotes com intenção de paz, afeto e presença.'}"
            </blockquote>
            <div className="space-y-1">
              <h2 id="manifesto-heading" className="gdl-tracked-caps text-xs font-bold text-[#B3A374] block">
                {pitches.storyAuthor || `${artisanName || 'Ludimilla Galo'} • Mestra Artesã e Criadora`}
              </h2>
              <p className="text-xs text-[#59534E] max-w-lg mx-auto leading-relaxed">
                {pitches.storyBio || 'O Ateliê Grão de Luz nasceu do desejo de desacelerar o ritmo do dia a dia e resgatar momentos sagrados de autocuidado através da chama e de aromas naturais da flora brasileira.'}
              </p>
            </div>
          </div>
        </section>

      </main>

      <MainFooter />
    </div>
  );
}
