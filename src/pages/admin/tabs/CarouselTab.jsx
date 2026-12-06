import React, { useState } from 'react';
import { useCms } from '../../../context/CmsContext';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';

// Galeria de fotos curadas para velas do carrossel
const SUGGESTED_PHOTOS = [
  {
    name: 'Vela Oceano & Ametista Glow',
    url: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Vela Pianezza Geleia de Morango',
    url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Vela Casamento Rústico & Botânico',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Mini Velas Rechaud Botânicas',
    url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Vela Chá Revelação Suave',
    url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Vela Aromática Nossa Senhora',
    url: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=1200&q=80'
  }
];

export default function CarouselTab() {
  const {
    draftData,
    updateHeroCarousel,
    deleteHeroCarouselSlide,
    toggleHeroCarouselSlide,
    reorderHeroCarouselSlide
  } = useCms();
  const { isDona } = useAuth();
  const toast = useToast();

  const slides = draftData?.heroCarousel || [];
  const catalogProducts = draftData?.products || [];

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSlideId, setEditingSlideId] = useState(null);

  const initialFormState = {
    title: '',
    subtitle: '',
    badge: 'Edição Especial Artesanal',
    price: 49.90,
    image: '',
    link: '/loja',
    productId: '',
    active: true
  };

  const [formData, setFormData] = useState(initialFormState);

  // Quando o usuário escolhe um produto já existente no catálogo da loja
  const handleSelectCatalogProduct = (e) => {
    const prodId = e.target.value;
    if (!prodId) return;

    const prod = catalogProducts.find(p => p.id === prodId || p.slug === prodId);
    if (!prod) return;

    setFormData(prev => ({
      ...prev,
      productId: prod.id,
      title: prod.title,
      subtitle: prod.subtitle || prod.description || '',
      price: prod.price || 49.90,
      image: prod.image || '',
      link: prod.route || `/produto/${prod.slug || prod.id}`,
      badge: prod.category || 'Destaque do Ateliê'
    }));

    toast.show(`Dados da vela "${prod.title}" importados para o slide!`, 'info');
  };

  const handleOpenAddForm = () => {
    setEditingSlideId(null);
    setFormData(initialFormState);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (slide) => {
    setEditingSlideId(slide.id);
    setFormData({
      title: slide.title || '',
      subtitle: slide.subtitle || '',
      badge: slide.badge || 'Destaque do Ateliê',
      price: slide.price || 49.90,
      image: slide.image || '',
      link: slide.link || '/loja',
      productId: slide.productId || '',
      active: slide.active !== false
    });
    setIsFormOpen(true);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 15 * 1024 * 1024) {
      toast.show('Foto muito pesada. Escolha um arquivo de até 15MB.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const rawUrl = event.target?.result;
      if (!rawUrl) return;

      // Otimiza / Redimensiona automaticamente via Canvas para caber no LocalStorage com máxima qualidade
      const img = new Image();
      img.onload = () => {
        const MAX_DIM = 1200;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_DIM) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          }
        } else {
          if (height > MAX_DIM) {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Exporta em JPEG otimizado a 82% (resulta em ~80KB-140KB super nítido)
        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.82);
        setFormData(prev => ({ ...prev, image: compressedBase64 }));
        toast.show('Foto otimizada automaticamente com sucesso!', 'success');
      };
      img.onerror = () => {
        setFormData(prev => ({ ...prev, image: rawUrl }));
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleSaveSlide = (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.image.trim()) {
      toast.show('Por favor, informe ao menos o título e uma foto para a vela.', 'error');
      return;
    }

    if (editingSlideId) {
      // Edição
      const updated = slides.map(s => {
        if (s.id === editingSlideId) {
          return {
            ...s,
            ...formData,
            price: Number(formData.price) || 0
          };
        }
        return s;
      });
      updateHeroCarousel(updated);
      toast.show('Vela no carrossel atualizada com sucesso no rascunho!', 'success');
    } else {
      // Inclusão de nova vela
      const newSlide = {
        ...formData,
        id: `slide-${Date.now()}`,
        price: Number(formData.price) || 0
      };
      updateHeroCarousel([newSlide, ...slides]);
      toast.show('Nova vela adicionada ao carrossel no rascunho!', 'success');
    }

    setIsFormOpen(false);
    setEditingSlideId(null);
    setFormData(initialFormState);
  };

  return (
    <div className="space-y-8 max-w-5xl">
      
      {/* Cabeçalho da Aba */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline-variant/30">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#B3A374] text-2xl">view_carousel</span>
            <h2 className="font-serif text-2xl font-bold text-on-surface">
              Carrossel de Velas em Destaque (Topo / Hero)
            </h2>
          </div>
          <p className="text-xs text-on-surface-variant mt-1">
            Cadastre as velas artesanais que ficarão rodando no card principal do topo do site. O cliente poderá navegar entre as opções e clicar para ver os detalhes da vela.
          </p>
        </div>

        <button
          onClick={handleOpenAddForm}
          className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-semibold text-xs shadow-sm flex items-center gap-2 self-start sm:self-auto transition-transform active:scale-95"
        >
          <span className="material-symbols-outlined text-base">add_circle</span>
          <span>Adicionar Vela ao Carrossel</span>
        </button>
      </div>

      {/* Formulário de Adicionar / Editar Slide */}
      {isFormOpen && (
        <div className="bg-surface-container-low p-6 sm:p-8 rounded-3xl border-2 border-primary/40 space-y-6 shadow-sm animate-fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-outline-variant/30">
            <h3 className="font-serif font-bold text-lg text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">auto_awesome</span>
              <span>{editingSlideId ? 'Editar Vela do Carrossel' : 'Nova Vela no Carrossel'}</span>
            </h3>
            <button
              onClick={() => setIsFormOpen(false)}
              className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          </div>

          <form onSubmit={handleSaveSlide} className="space-y-5">
            
            {/* Opção Rápida: Puxar do Catálogo */}
            <div className="p-4 rounded-2xl bg-primary/10 border border-primary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-primary block flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm">flash_on</span>
                  <span>Preenchimento Rápido com 1 Clique:</span>
                </span>
                <span className="text-[11px] text-on-surface-variant">
                  Escolha uma vela já cadastrada na loja para importar foto, título, valor e link automaticamente:
                </span>
              </div>
              <select
                onChange={handleSelectCatalogProduct}
                defaultValue=""
                className="px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-xs focus:ring-2 focus:ring-primary/40"
              >
                <option value="" disabled>-- Selecionar vela da loja --</option>
                {catalogProducts.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.title} (R$ {Number(p.price).toFixed(2)})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Título da Vela */}
              <div>
                <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
                  Nome da Vela *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Vela Oceano & Ametista Glow"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
                />
              </div>

              {/* Selo / Badge */}
              <div>
                <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
                  Selo de Destaque (Badge)
                </label>
                <input
                  type="text"
                  placeholder="Ex: Edição Especial Artesanal, Mais Vendida, Lançamento"
                  value={formData.badge}
                  onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
                />
              </div>

            </div>

            {/* Descrição Curta / Aroma */}
            <div>
              <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
                Subtítulo ou Notas Aromáticas *
              </label>
              <textarea
                rows={2}
                placeholder="Ex: Cristais naturais energizados com cera translúcida vegetal e aroma calmante de lavanda francesa."
                value={formData.subtitle}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Preço em Reais */}
              <div>
                <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
                  Preço em Reais (R$) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
                />
              </div>

              {/* Link de Destino */}
              <div>
                <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
                  Link ao Clicar no Botão "Ver Detalhes"
                </label>
                <input
                  type="text"
                  placeholder="/produto/morango ou /loja"
                  value={formData.link}
                  onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
                />
              </div>

            </div>

            {/* Foto da Vela & Upload */}
            <div className="space-y-3 pt-2 border-t border-outline-variant/30">
              <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider">
                Foto em Alta Resolução da Vela *
              </label>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-8 space-y-2">
                  <input
                    type="text"
                    required
                    placeholder="Cole a URL da foto (https://...)"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-xs focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-outline-variant/60 text-xs font-medium text-on-surface cursor-pointer hover:bg-surface-container transition-colors">
                    <span className="material-symbols-outlined text-sm">cloud_upload</span>
                    <span>Ou enviar foto do seu computador</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Prévia da Miniatura */}
                <div className="md:col-span-4">
                  <div className="aspect-video sm:aspect-square w-full rounded-2xl overflow-hidden border border-outline-variant/40 bg-surface-container flex items-center justify-center">
                    {formData.image ? (
                      <img src={formData.image} alt="Prévia" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[11px] text-on-surface-variant">Prévia da Foto</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Sugestões de Fotos Curadas */}
              <div>
                <span className="text-[11px] font-semibold text-on-surface-variant block mb-2">
                  Ou escolha uma foto botânica curada do ateliê:
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {SUGGESTED_PHOTOS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, image: preset.url }))}
                      className="aspect-square rounded-xl overflow-hidden border border-outline-variant/60 hover:border-primary transition-all relative group"
                      title={preset.name}
                    >
                      <img src={preset.url} alt={preset.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Botões do Formulário */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-outline-variant/30">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-outline-variant/60 hover:bg-surface-container text-xs font-semibold text-on-surface transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-on-primary text-xs font-bold shadow-sm transition-transform active:scale-95 flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">save</span>
                <span>{editingSlideId ? 'Atualizar Vela no Carrossel' : 'Salvar no Carrossel'}</span>
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Lista de Velas Atualmente no Carrossel */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif font-bold text-lg text-on-surface flex items-center gap-2">
            <span>Velas Cadastradas no Carrossel</span>
            <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-bold">
              {slides.length} {slides.length === 1 ? 'vela' : 'velas'}
            </span>
          </h3>
          <span className="text-xs text-on-surface-variant">
            Use as setas para reordenar a sequência de exibição
          </span>
        </div>

        {slides.length === 0 ? (
          <div className="p-10 rounded-3xl bg-surface-container-low border border-outline-variant/40 text-center space-y-3">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant">view_carousel</span>
            <p className="text-sm font-semibold text-on-surface">Nenhuma vela cadastrada no carrossel</p>
            <p className="text-xs text-on-surface-variant">
              Clique em "Adicionar Vela ao Carrossel" acima para colocar as primeiras opções no topo do site!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {slides.map((slide, index) => {
              const isActive = slide.active !== false;

              return (
                <div
                  key={slide.id || index}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col sm:flex-row items-center justify-between gap-4 ${
                    isActive
                      ? 'bg-surface-container-low border-outline-variant/40 hover:border-primary/60 shadow-xs'
                      : 'bg-surface-container-lowest/60 border-dashed border-outline-variant/40 opacity-60'
                  }`}
                >
                  {/* Foto e Detalhes da Vela */}
                  <div className="flex items-center gap-4 w-full sm:w-auto min-w-0">
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 border border-outline-variant/50 bg-surface-container">
                      <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                      <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded-md bg-black/60 text-white text-[9px] font-bold">
                        #{index + 1}
                      </span>
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-primary/15 text-primary text-[10px] font-bold uppercase tracking-wider">
                          {slide.badge || 'Destaque'}
                        </span>
                        {isActive ? (
                          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            Visível no Site
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] text-rose-500 font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                            Oculto
                          </span>
                        )}
                      </div>

                      <h4 className="font-serif font-bold text-base text-on-surface truncate">
                        {slide.title}
                      </h4>

                      <p className="text-xs text-on-surface-variant line-clamp-1 max-w-md">
                        {slide.subtitle}
                      </p>

                      <div className="flex items-center gap-3 pt-1 text-xs">
                        <span className="font-serif font-bold text-primary text-sm">
                          {Number(slide.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                        <span className="text-on-surface-variant">•</span>
                        <span className="text-[11px] text-on-surface-variant truncate max-w-[200px]">
                          Destino: {slide.link}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Ações e Controles */}
                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    
                    {/* Botões Reordenar Ordem (Subir / Descer) */}
                    <div className="flex items-center bg-surface rounded-xl border border-outline-variant/40 p-0.5">
                      <button
                        onClick={() => reorderHeroCarouselSlide(index, index - 1)}
                        disabled={index === 0}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container disabled:opacity-30 disabled:pointer-events-none"
                        title="Mover para cima"
                      >
                        <span className="material-symbols-outlined text-sm">arrow_upward</span>
                      </button>
                      <button
                        onClick={() => reorderHeroCarouselSlide(index, index + 1)}
                        disabled={index === slides.length - 1}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container disabled:opacity-30 disabled:pointer-events-none"
                        title="Mover para baixo"
                      >
                        <span className="material-symbols-outlined text-sm">arrow_downward</span>
                      </button>
                    </div>

                    {/* Alternar Ativo / Ocultar */}
                    <button
                      onClick={() => toggleHeroCarouselSlide(slide.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1 ${
                        isActive
                          ? 'bg-surface text-on-surface border-outline-variant/60 hover:bg-surface-container'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100'
                      }`}
                      title={isActive ? 'Ocultar temporariamente do site' : 'Tornar visível no site'}
                    >
                      <span className="material-symbols-outlined text-sm">
                        {isActive ? 'visibility_off' : 'visibility'}
                      </span>
                      <span>{isActive ? 'Ocultar' : 'Exibir'}</span>
                    </button>

                    {/* Botão Editar */}
                    <button
                      onClick={() => handleOpenEditForm(slide)}
                      className="w-8 h-8 rounded-xl bg-surface border border-outline-variant/60 hover:border-primary text-on-surface flex items-center justify-center transition-colors"
                      title="Editar dados desta vela"
                    >
                      <span className="material-symbols-outlined text-sm">edit</span>
                    </button>

                    {/* Botão Excluir */}
                    <button
                      onClick={() => {
                        if (window.confirm(`Tem certeza que deseja remover "${slide.title}" do carrossel?`)) {
                          deleteHeroCarouselSlide(slide.id);
                        }
                      }}
                      className="w-8 h-8 rounded-xl bg-surface border border-outline-variant/60 hover:border-rose-300 text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors"
                      title="Excluir do carrossel"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>

                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}

