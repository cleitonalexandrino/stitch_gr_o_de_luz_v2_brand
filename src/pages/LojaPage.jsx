import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import MainFooter from '../components/layout/MainFooter';
import SeoHead from '../components/seo/SeoHead';
import { useCms } from '../context/CmsContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function LojaPage() {
  const { cms, getProductWhatsAppUrl } = useCms();
  const { addToCart } = useCart();
  const toast = useToast();

  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [searchTerm, setSearchTerm] = useState('');

  const products = cms?.products || [];
  const rawCategories = cms?.categories && cms.categories.length > 0 
    ? cms.categories 
    : [...new Set(products.map(p => p.category).filter(Boolean))];
  const categories = ['Todas', ...rawCategories];

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'Todas' || p.category === selectedCategory;
    const matchesSearch = 
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.subtitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.scentPyramid?.top?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.scentPyramid?.heart?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) {
      toast.show('Esta vela está temporariamente esgotada.', 'warning');
      return;
    }
    addToCart(product, 1);
    toast.show(`"${product.title}" adicionada à sua sacola!`, 'success');
  };

  // Schema ItemList para catálogo de produtos
  const catalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'name': 'Catálogo de Velas Aromáticas Grão de Luz',
    'itemListElement': filteredProducts.map((p, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'item': {
        '@type': 'Product',
        'name': p.title,
        'image': p.image,
        'description': p.description || p.subtitle,
        'offers': {
          '@type': 'Offer',
          'price': p.price,
          'priceCurrency': 'BRL',
          'availability': p.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'
        }
      }
    }))
  };

  return (
    <div className="bg-[#EFEBEB] text-[#1A1A1A] flex flex-col min-h-screen">
      <SeoHead
        title="Catálogo de Velas Aromáticas & Botânicas | Grão de Luz"
        description="Explore nossa coleção de velas artesanais de cera de coco: frutadas, rituais com cristais e rechaud. Atendimento humano via WhatsApp e Pix."
        keywords="catálogo velas aromáticas, comprar velas artesanais, velas cera de coco, velas aromaterapia, velas decorativas são paulo"
        canonicalUrl="/loja"
        schemaData={catalogSchema}
      />

      <Navbar />

      <main className="flex-1 pb-24 md:pb-16">
        
        {/* Banner do Catálogo com Halo de Luz */}
        <section className="bg-[#E5DFD9]/60 border-b border-[#B3A374]/30 py-12 sm:py-16 text-center gdl-candlelight-soft">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <span className="gdl-tracked-caps text-xs font-bold text-[#B3A374] block">
              Ateliê Botânico Grão de Luz
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A1A1A]">
              Catálogo Completo de Velas Aromáticas
            </h1>
            <p className="text-sm sm:text-base text-[#59534E] max-w-2xl mx-auto leading-relaxed">
              Feitas à mão com blend de cera 100% vegetal, pavio de algodão puro e essências nobres. Escolha sua vela e finalize facilmente via Pix no WhatsApp com a artesã!
            </p>
          </div>
        </section>

        {/* Barra de Filtros, Categorias e Busca */}
        <section className="sticky top-24 z-20 bg-[#EFEBEB]/95 backdrop-blur-md border-b border-[#B3A374]/30 py-4 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              {/* Categorias (Pills) */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0" role="tablist">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    role="tab"
                    aria-selected={selectedCategory === cat}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all border ${
                      selectedCategory === cat
                        ? 'bg-[#B3A374] text-white border-[#B3A374] shadow-xs'
                        : 'bg-[#FBF9F9] text-[#59534E] border-[#B3A374]/30 hover:border-[#B3A374] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Busca em Tempo Real */}
              <div className="relative w-full md:w-72">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#66615B] text-lg">
                  search
                </span>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar aroma ou vela..."
                  aria-label="Buscar aroma ou vela no catálogo"
                  className="w-full pl-9 pr-4 py-2 rounded-full border border-[#B3A374]/50 bg-[#FBF9F9] text-[#1A1A1A] text-xs focus:ring-2 focus:ring-[#B3A374]/40 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="text-[11px] text-[#66615B] flex items-center justify-between">
              <span>Exibindo <strong>{filteredProducts.length}</strong> criações aromáticas</span>
              <span className="hidden sm:inline gdl-tracked-caps text-[9px] text-[#B3A374]">
                Envio Protegido para Todo o Brasil • Pagamento Direto via Pix
              </span>
            </div>

          </div>
        </section>

        {/* Grid de Produtos */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10" aria-label="Lista de produtos do catálogo">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const whatsappUrl = getProductWhatsAppUrl(product);
              const priceFormatted = Number(product.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

              return (
                <article
                  key={product.id}
                  className="bg-[#FBF9F9] rounded-3xl border border-[#B3A374]/50 overflow-hidden shadow-xs hover:shadow-2xl transition-all flex flex-col group"
                >
                  {/* Foto */}
                  <Link to={product.route || `/loja`} className="relative aspect-square overflow-hidden bg-[#EFEBEB] block">
                    <img
                      src={product.image}
                      alt={`Vela artesanal ${product.title} - Cera 100% Vegetal Grão de Luz`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />

                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {!product.inStock && (
                        <span className="px-2.5 py-0.5 rounded-full bg-rose-700 text-white gdl-tracked-caps text-[9px] font-bold shadow-xs">
                          Esgotado
                        </span>
                      )}
                      {product.featured && product.inStock && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#B3A374] text-white gdl-tracked-caps text-[9px] font-bold shadow-xs">
                          Destaque
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-2 right-2">
                      <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-white text-[9px] font-medium">
                        100% Cera Vegetal
                      </span>
                    </div>
                  </Link>

                  {/* Informações */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="gdl-tracked-caps text-[9px] font-bold text-[#B3A374] block mb-1">
                        {product.category}
                      </span>

                      <Link to={product.route || `/loja`}>
                        <h2 className="font-serif font-bold text-base text-[#1A1A1A] hover:text-[#B3A374] transition-colors line-clamp-1">
                          {product.title}
                        </h2>
                      </Link>

                      <p className="text-xs text-[#59534E] line-clamp-2 mt-1">
                        {product.subtitle || product.description}
                      </p>

                      {product.scentPyramid?.top && (
                        <div className="mt-2.5 pt-2 border-t border-[#B3A374]/20 flex items-center gap-1.5 text-[11px] text-[#59534E]">
                          <span className="material-symbols-outlined text-xs text-[#B3A374]">local_florist</span>
                          <span className="truncate"><strong>Saída:</strong> {product.scentPyramid.top}</span>
                        </div>
                      )}
                    </div>

                    {/* Preço e CTAs */}
                    <div className="pt-3 border-t border-[#B3A374]/20 space-y-3">
                      <div className="flex items-baseline justify-between">
                        <div>
                          <span className="font-serif text-2xl font-bold text-[#1A1A1A]">
                            {priceFormatted}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#66615B]">
                          {product.weight || '180g'} • {product.burnTime || '36h'}
                        </span>
                      </div>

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

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={(e) => handleAddToCart(product, e)}
                            disabled={!product.inStock}
                            className={`py-2 px-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-1 transition-colors border ${
                              product.inStock
                                ? 'bg-[#EFEBEB] hover:bg-[#E5DFD9] text-[#1A1A1A] border-[#B3A374]/40'
                                : 'bg-[#E5DFD9] text-[#66615B]/50 border-transparent cursor-not-allowed'
                            }`}
                          >
                            <span className="material-symbols-outlined text-sm">shopping_bag</span>
                            <span>Sacola</span>
                          </button>

                          <Link
                            to={product.route || '/loja'}
                            className="py-2 px-2.5 rounded-xl bg-[#EFEBEB] hover:bg-[#E5DFD9] text-[#1A1A1A] text-xs font-medium flex items-center justify-center gap-1 transition-colors border border-[#B3A374]/40"
                          >
                            <span>Ver Vela</span>
                            <span className="material-symbols-outlined text-sm">chevron_right</span>
                          </Link>
                        </div>
                      </div>

                    </div>

                  </div>
                </article>
              );
            })}
          </div>
        </section>

      </main>

      <MainFooter />
    </div>
  );
}
