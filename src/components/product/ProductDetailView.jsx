import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../layout/Navbar';
import MainFooter from '../layout/MainFooter';
import SeoHead from '../seo/SeoHead';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { useCms } from '../../context/CmsContext';

export default function ProductDetailView({ product: initialProduct, productId }) {
  const { addToCart } = useCart();
  const toast = useToast();
  const { cms, getProductWhatsAppUrl } = useCms();

  const [quantity, setQuantity] = useState(1);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  const product = cms?.products?.find(p => p.id === productId || p.slug === productId) || initialProduct || {
    id: productId || 'vela-generica',
    title: 'Vela Aromática Artesanal',
    subtitle: '100% Cera Vegetal com Aromas Botânicos Puros',
    category: 'Ateliê Botânico',
    price: 49.90,
    weight: '180g',
    burnTime: 'Aprox. 36 horas',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=80',
    description: 'Vela artesanal botânica feita à mão em São Paulo Capital.',
    scentPyramid: { top: 'Lavanda & Bergamota', heart: 'Flores Brancas', base: 'Baunilha' }
  };

  const galleryImages = [
    product.image,
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1000&q=80'
  ];

  const whatsappUrl = getProductWhatsAppUrl(product);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    image: [product.image, ...galleryImages],
    description: product.description || product.subtitle,
    sku: product.id,
    material: '100% Cera Vegetal (Coco, Palma e Arroz)',
    brand: {
      '@type': 'Brand',
      name: 'Grão de Luz'
    },
    offers: {
      '@type': 'Offer',
      url: `https://graodeluz.com.br/produto/${product.id}`,
      priceCurrency: 'BRL',
      price: Number(product.price).toFixed(2),
      priceValidUntil: '2026-12-31',
      itemCondition: 'https://schema.org/NewCondition',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'Grão de Luz Velas Artesanais'
      }
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '34'
    }
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: 'https://graodeluz.com.br/'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Catálogo',
        item: 'https://graodeluz.com.br/loja'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.title,
        item: `https://graodeluz.com.br/produto/${product.id}`
      }
    ]
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.show(`${quantity}x "${product.title}" adicionada à sua sacola!`, 'success');
  };

  return (
    <div className="bg-[#EFEBEB] text-[#1A1A1A] flex flex-col min-h-screen">
      <SeoHead
        title={`${product.title} | Vela Aromática Artesanal | Grão de Luz`}
        description={`${product.title} - ${product.subtitle}. Feita à mão com 100% cera vegetal e essências botânicas premium em São Paulo Capital. Compre direto com a artesã pelo WhatsApp com Pix.`}
        canonical={`/produto/${product.id}`}
        ogImage={product.image}
        ogType="product"
        schema={[productSchema, breadcrumbSchema]}
      />

      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 w-full">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-[#59534E] mb-8">
          <Link to="/" className="hover:text-[#B3A374] transition-colors">Início</Link>
          <span>/</span>
          <Link to="/loja" className="hover:text-[#B3A374] transition-colors">Catálogo</Link>
          <span>/</span>
          <span className="text-[#1A1A1A] font-semibold truncate max-w-[220px]">{product.title}</span>
        </nav>

        {/* Grid Responsivo de 2 Colunas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Coluna Esquerda: Galeria de Fotos */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] sm:aspect-square rounded-3xl overflow-hidden bg-[#FBF9F9] shadow-md border-2 border-[#B3A374]/60 group">
              <img
                src={galleryImages[selectedPhotoIndex] || product.image}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                <span className="px-3.5 py-1.5 rounded-full bg-[#FBF9F9]/95 backdrop-blur-md text-[#1A1A1A] border border-[#B3A374] font-bold text-[11px] shadow-sm flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-[#FFBB3E]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    spa
                  </span>
                  <span className="gdl-tracked-caps text-[10px]">100% Cera Vegetal</span>
                </span>
                <span className="px-3.5 py-1 rounded-full bg-[#FBF9F9]/95 backdrop-blur-md text-[#59534E] font-medium text-[11px] shadow-sm">
                  {product.weight || '180g'} • {product.burnTime || '36h de queima'}
                </span>
              </div>
            </div>

            {/* Miniaturas */}
            <div className="grid grid-cols-3 gap-3">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedPhotoIndex(idx)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                    selectedPhotoIndex === idx
                      ? 'border-[#B3A374] ring-2 ring-[#FFBB3E]/40 shadow-md scale-102'
                      : 'border-[#B3A374]/30 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Miniatura ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Composição Botânica */}
            <div className="p-6 rounded-3xl bg-[#FBF9F9] border border-[#B3A374]/40 space-y-3 mt-6">
              <h3 className="font-serif font-bold text-base text-[#1A1A1A] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#B3A374] text-xl">eco</span>
                <span>Sobre a Vela &amp; Matéria-Prima Botânica</span>
              </h3>
              <p className="text-xs text-[#59534E] leading-relaxed">
                {product.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 text-xs text-[#59534E] border-t border-[#B3A374]/20">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#B3A374] text-sm">check_circle</span>
                  <span>{product.waxType || 'Blend puro de coco, palma e arroz'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#B3A374] text-sm">check_circle</span>
                  <span>{product.wick || 'Pavio 100% algodão puro sem chumbo'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Informações & Compra */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            
            <div className="space-y-2">
              <span className="gdl-tracked-caps text-xs font-bold text-[#B3A374] block">
                {product.category}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1A1A] leading-tight">
                {product.title}
              </h1>
              <p className="text-xs sm:text-sm text-[#59534E] leading-relaxed">
                {product.subtitle}
              </p>
            </div>

            {/* Preço */}
            <div className="p-5 rounded-3xl bg-[#FBF9F9] border border-[#B3A374]/50 flex items-baseline justify-between shadow-xs">
              <div>
                <span className="font-serif text-3xl font-bold text-[#1A1A1A]">
                  {Number(product.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
                {product.originalPrice && (
                  <span className="ml-2 text-sm text-[#66615B] line-through">
                    {Number(product.originalPrice).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                )}
                <span className="block text-[11px] text-[#B3A374] font-semibold mt-1">
                  Fechamento direto via Pix no WhatsApp da artesã
                </span>
              </div>
              <span className="text-xs text-[#59534E] font-medium">
                Pronta-entrega
              </span>
            </div>

            {/* Pirâmide Olfativa */}
            {product.scentPyramid && (
              <div className="p-5 rounded-3xl bg-[#FBF9F9] border border-[#B3A374]/40 space-y-3">
                <span className="font-serif font-bold text-sm text-[#1A1A1A] flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#B3A374] text-base">local_florist</span>
                  <span>Pirâmide Olfativa (Notas Aromáticas)</span>
                </span>
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#EFEBEB]">
                    <strong className="gdl-tracked-caps text-[9px] text-[#B3A374] block">Notas de Saída:</strong>
                    <span className="text-[#1A1A1A]">{product.scentPyramid.top}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#EFEBEB]">
                    <strong className="gdl-tracked-caps text-[9px] text-[#B3A374] block">Notas de Corpo:</strong>
                    <span className="text-[#1A1A1A]">{product.scentPyramid.heart}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#EFEBEB]">
                    <strong className="gdl-tracked-caps text-[9px] text-[#B3A374] block">Notas de Fundo:</strong>
                    <span className="text-[#1A1A1A]">{product.scentPyramid.base}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Quantidade e Botões de Ação */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-[#1A1A1A]">Quantidade:</span>
                <div className="flex items-center bg-[#FBF9F9] rounded-xl p-1 border border-[#B3A374]/50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg text-[#1A1A1A] hover:bg-[#EFEBEB] flex items-center justify-center font-bold"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-[#1A1A1A]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-lg text-[#1A1A1A] hover:bg-[#EFEBEB] flex items-center justify-center font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Botão WhatsApp da Artesã */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-2xl bg-[#B3A374] hover:bg-[#A39263] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-98"
              >
                <span className="material-symbols-outlined text-xl">chat</span>
                <span>Pedir no WhatsApp da Artesã (Pix)</span>
              </a>

              {/* Botão Adicionar à Sacola */}
              <button
                onClick={handleAddToCart}
                className="w-full py-3 px-6 rounded-2xl bg-[#FBF9F9] hover:bg-[#EFEBEB] text-[#1A1A1A] font-semibold text-xs border border-[#B3A374]/60 transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">shopping_bag</span>
                <span>Adicionar à Sacola de Compras</span>
              </button>
            </div>

            {/* Atendimento Humanizado */}
            <div className="p-4 rounded-2xl bg-[#B3A374]/10 border border-[#B3A374]/30 flex items-center gap-3 text-xs text-[#1A1A1A]">
              <span className="material-symbols-outlined text-[#B3A374] text-xl">sentiment_satisfied</span>
              <p>
                Dúvidas ou personalização para casamentos e presentes? Fale diretamente com a artesã fundadora pelo WhatsApp!
              </p>
            </div>

          </div>

        </div>
      </main>

      <MainFooter />
    </div>
  );
}
