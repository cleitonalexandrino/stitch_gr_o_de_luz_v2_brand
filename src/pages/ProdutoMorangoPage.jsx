import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import MainFooter from '../components/layout/MainFooter';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useCms } from '../context/CmsContext';

export default function ProdutoMorangoPage() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const toast = useToast();
  const { cms, getProductWhatsAppUrl } = useCms();

  const [quantity, setQuantity] = useState(1);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  // Busca vela no CMS ativo (draft ou publicado) ou fallback
  const product = cms?.products?.find(p => p.id === 'vela-pianezza-morango') || {
    id: 'vela-pianezza-morango',
    title: 'Vela Aromática Pianezza Geleia de Morango',
    subtitle: 'Pote Hermético Vintage com Gel Translúcido e Morangos Botânicos',
    category: 'Coleção Frutada & Afeto',
    price: 59.90,
    originalPrice: 64.90,
    weight: '210g',
    burnTime: 'Aprox. 42 horas',
    waxType: 'Cera de Coco e Gel Cristal Vegetal',
    wick: 'Pavio duplo de algodão trançado',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=80',
    description: 'Doçura reconfortante inspirada nas tardes de domingo na cozinha da avó. Geleia de morango artesanal com toques cremosos de fava de baunilha de Madagascar e frutas vermelhas frescas colhidas à mão.',
    scentPyramid: {
      top: 'Morango Silvestre Fresco, Framboesa e Limão Siciliano',
      heart: 'Geleia de Frutas Vermelhas, Jasmim e Flor de Amora',
      base: 'Fava de Baunilha de Madagascar e Açúcar Mascavo'
    }
  };

  const galleryImages = [
    product.image,
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1000&q=80'
  ];

  const whatsappUrl = getProductWhatsAppUrl(product);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.show(`${quantity}x "${product.title}" adicionado à sacola!`, 'success');
  };

  return (
    <div className="bg-surface text-on-surface flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 w-full">
        
        {/* Breadcrumbs de Navegação */}
        <nav className="flex items-center gap-2 text-xs text-on-surface-variant mb-6">
          <Link to="/" className="hover:text-primary transition-colors">Início</Link>
          <span>/</span>
          <Link to="/loja" className="hover:text-primary transition-colors">Catálogo</Link>
          <span>/</span>
          <span className="text-on-surface font-semibold truncate max-w-[200px]">{product.title}</span>
        </nav>

        {/* Layout Responsivo: 2 Colunas no Desktop (`lg:grid lg:grid-cols-12`) / 1 Coluna no Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Coluna Esquerda: Galeria de Fotos (7 Colunas no Desktop) */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Foto Principal em Alta Resolução */}
            <div className="relative aspect-[4/3] sm:aspect-square rounded-3xl overflow-hidden bg-surface-container shadow-sm border border-outline-variant/40 group">
              <img
                src={galleryImages[selectedPhotoIndex] || product.image}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                <span className="px-3 py-1 rounded-full bg-surface/90 backdrop-blur-md text-primary font-bold text-[11px] shadow-sm flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">spa</span>
                  <span>100% Cera Vegetal</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-surface/90 backdrop-blur-md text-on-surface font-semibold text-[11px] shadow-sm">
                  {product.weight || '210g'} • {product.burnTime || '42h de queima'}
                </span>
              </div>
            </div>

            {/* Miniaturas Interativas */}
            <div className="grid grid-cols-3 gap-3">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedPhotoIndex(idx)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                    selectedPhotoIndex === idx
                      ? 'border-primary ring-2 ring-primary/30 shadow-md'
                      : 'border-outline-variant/40 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Foto miniatura ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Informações de Sustentabilidade & Artesanato */}
            <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-3 mt-6">
              <h3 className="font-serif font-bold text-base text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-xl">verified</span>
                <span>Garantia de Pureza Grão de Luz</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-on-surface-variant">
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-emerald-700 text-sm">check</span>
                  <span>Blend natural de coco e palma</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-emerald-700 text-sm">check</span>
                  <span>Pavio de algodão puro sem chumbo</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-emerald-700 text-sm">check</span>
                  <span>Zero parafina e derivados de petróleo</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-emerald-700 text-sm">check</span>
                  <span>Embalagem reutilizável ou reciclável</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Coluna Direita: Detalhes, Pirâmide Olfativa e Compra (5 Colunas no Desktop) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            
            <div className="space-y-2">
              <span className="text-xs uppercase font-bold tracking-widest text-primary block">
                {product.category}
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface leading-tight">
                {product.title}
              </h1>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                {product.subtitle}
              </p>
            </div>

            {/* Preço e Parcelamento */}
            <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/40 flex items-baseline justify-between">
              <div>
                <span className="font-serif text-3xl font-bold text-on-surface">
                  {Number(product.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
                {product.originalPrice && (
                  <span className="ml-2 text-sm text-on-surface-variant line-through">
                    {Number(product.originalPrice).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                )}
                <span className="block text-[11px] text-emerald-700 font-semibold mt-0.5">
                  Pagamento facilitado via Pix com confirmação direta
                </span>
              </div>
              <span className="text-xs text-on-surface-variant font-medium">
                Pronta-entrega
              </span>
            </div>

            {/* Pirâmide Olfativa Completa */}
            <div className="p-5 rounded-2xl bg-surface border border-outline-variant/40 space-y-3">
              <span className="font-serif font-bold text-sm text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-base">local_florist</span>
                <span>Pirâmide Olfativa & Notas Aromáticas</span>
              </span>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-surface-container-low">
                  <strong className="text-primary block text-[10px] uppercase tracking-wider">Notas de Saída (Primeiro Impacto):</strong>
                  <span className="text-on-surface">{product.scentPyramid?.top || 'Morango silvestre e framboesa'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-surface-container-low">
                  <strong className="text-primary block text-[10px] uppercase tracking-wider">Notas de Corpo (A Alma da Vela):</strong>
                  <span className="text-on-surface">{product.scentPyramid?.heart || 'Geleia de frutas vermelhas e jasmim'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-surface-container-low">
                  <strong className="text-primary block text-[10px] uppercase tracking-wider">Notas de Fundo (Fixação no Ambiente):</strong>
                  <span className="text-on-surface">{product.scentPyramid?.base || 'Baunilha de Madagascar'}</span>
                </div>
              </div>
            </div>

            {/* Stepper de Quantidade & Botões de Ação */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-on-surface">Quantidade:</span>
                <div className="flex items-center bg-surface-container rounded-xl p-1 border border-outline-variant/40">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg text-on-surface hover:bg-surface-container-high flex items-center justify-center font-bold"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-on-surface">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-lg text-on-surface hover:bg-surface-container-high flex items-center justify-center font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* BOTÃO PRINCIPAL: PEDIR NO WHATSAPP COM A ARTESÃ */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-98"
              >
                <span className="material-symbols-outlined text-xl">chat</span>
                <span>Pedir no WhatsApp da Artesã (Pix)</span>
              </a>

              {/* BOTÃO SECUNDÁRIO: ADICIONAR À SACOLA */}
              <button
                onClick={handleAddToCart}
                className="w-full py-3 px-6 rounded-2xl bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold text-xs border border-outline-variant/50 transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">shopping_bag</span>
                <span>Adicionar à Sacola de Compras</span>
              </button>
            </div>

            {/* Atendimento Humanizado Card */}
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 flex items-center gap-3 text-xs text-on-surface">
              <span className="material-symbols-outlined text-primary text-xl">sentiment_satisfied</span>
              <p>
                Dúvidas sobre o aroma? Fale diretamente com a artesã <strong>{cms?.settings?.artisanName || 'Ludimilla'}</strong> pelo WhatsApp.
              </p>
            </div>

          </div>

        </div>

      </main>

      <MainFooter />
    </div>
  );
}
