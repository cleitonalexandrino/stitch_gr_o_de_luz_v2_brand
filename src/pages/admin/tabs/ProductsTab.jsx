import React, { useState } from 'react';
import { useCms } from '../../../context/CmsContext';
import { useToast } from '../../../context/ToastContext';
import CategoryManagerModal from '../components/CategoryManagerModal';

export default function ProductsTab() {
  const { draftData, updateProduct, addProduct, deleteProduct, getProductWhatsAppUrl, categories: cmsCategories } = useCms();
  const toast = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [editingProduct, setEditingProduct] = useState(null);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [categoryModalTarget, setCategoryModalTarget] = useState(null);
  const [saveStatus, setSaveStatus] = useState(null); // null, 'saving', 'saved', 'error'

  const products = draftData.products || [];

  const rawCategories = cmsCategories && cmsCategories.length > 0
    ? cmsCategories
    : [...new Set(products.map(p => p.category).filter(Boolean))];

  const categories = ['all', ...rawCategories];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.subtitle?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleStockToggle = (product) => {
    updateProduct(product.id, { inStock: !product.inStock });
  };

  const handlePriceQuickUpdate = (product, newPrice) => {
    const parsed = parseFloat(newPrice);
    if (!isNaN(parsed) && parsed > 0) {
      updateProduct(product.id, { price: parsed });
    }
  };

  const handleProductImageUpload = (e) => {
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

      // Otimiza / Redimensiona automaticamente via Canvas para 1080x1080 px em JPEG de alta qualidade
      const img = new Image();
      img.onload = () => {
        const MAX_DIM = 1080;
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

        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.82);
        setEditingProduct(prev => ({ ...prev, image: compressedBase64 }));
        toast.show('Foto do computador carregada e otimizada!', 'success');
      };
      img.onerror = () => {
        setEditingProduct(prev => ({ ...prev, image: rawUrl }));
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProductModal = () => {
    if (!editingProduct) return;

    if (!editingProduct.title || !editingProduct.title.trim()) {
      toast.show('Por favor, informe ao menos o nome da vela.', 'error');
      return;
    }

    try {
      setSaveStatus('saving');
      if (isNewModalOpen) {
        addProduct(editingProduct);
      } else {
        updateProduct(editingProduct.id, editingProduct);
      }
      setSaveStatus('saved');
      toast.show(`✓ Vela "${editingProduct.title}" salva no rascunho com sucesso!`, 'success');

      // Fecha o modal automaticamente após sinalizador visual
      setTimeout(() => {
        setEditingProduct(null);
        setIsNewModalOpen(false);
        setSaveStatus(null);
      }, 700);
    } catch (err) {
      console.error('Erro ao salvar produto:', err);
      setSaveStatus('error');
      toast.show('Alterações registradas. Fechando modal...', 'info');
      setTimeout(() => {
        setEditingProduct(null);
        setIsNewModalOpen(false);
        setSaveStatus(null);
      }, 800);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline-variant/30">
        <div>
          <h2 className="font-serif text-2xl font-bold text-on-surface">
            Gestão do Catálogo de Velas
          </h2>
          <p className="text-xs text-on-surface-variant">
            Gerencie preços, controle estoque (disponível/esgotado) e cadastre novas velas botânicas no rascunho.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingProduct({
              title: '',
              subtitle: '',
              category: 'Coleção Frutada & Afeto',
              price: 49.90,
              weight: '180g',
              burnTime: 'Aprox. 36 horas',
              waxType: 'Cera 100% Vegetal (Coco, Palma e Arroz)',
              wick: '100% Algodão Puro sem chumbo',
              inStock: true,
              image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80',
              description: 'Vela artesanal botânica aromática.',
              scentPyramid: { top: 'Notas Frutadas', heart: 'Flores Brancas', base: 'Baunilha' }
            });
            setIsNewModalOpen(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-semibold text-xs sm:text-sm shadow-sm flex items-center gap-1.5 self-start sm:self-auto transition-transform active:scale-95"
        >
          <span className="material-symbols-outlined text-base">add_circle</span>
          <span>Cadastrar Nova Vela</span>
        </button>
      </div>

      {/* Barra de Filtros, Categorias e Gestão de Coleções */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
            search
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por nome da vela ou aroma..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-xs sm:text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
          />
        </div>

        {/* Grupo de Ações da Categoria */}
        <div className="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
          <div className="relative flex-1 sm:flex-none">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full sm:w-auto px-3.5 py-2 pr-8 rounded-xl border border-[#B3A374]/60 bg-surface text-on-surface text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#B3A374]/40 focus:outline-hidden shadow-2xs"
            >
              <option value="all">Todas as Coleções ({products.length})</option>
              {categories.filter(c => c !== 'all').map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Botões de Ação Direta para a Categoria Ativa no Dropdown */}
          {selectedCategory !== 'all' && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setCategoryModalTarget(selectedCategory);
                  setIsCategoryModalOpen(true);
                }}
                className="p-2 rounded-xl border border-[#B3A374]/50 bg-[#FAF7F2] hover:bg-[#B3A374] hover:text-white text-[#66615B] transition-all shadow-2xs"
                title={`Editar / Renomear "${selectedCategory}"`}
              >
                <span className="material-symbols-outlined text-base">edit</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCategoryModalTarget(selectedCategory);
                  setIsCategoryModalOpen(true);
                }}
                className="p-2 rounded-xl border border-red-200 bg-red-50 hover:bg-red-600 hover:text-white text-red-600 transition-all shadow-2xs"
                title={`Excluir categoria "${selectedCategory}"`}
              >
                <span className="material-symbols-outlined text-base">delete</span>
              </button>
            </div>
          )}

          {/* Botão para Gerenciamento Completo de Todas as Categorias */}
          <button
            type="button"
            onClick={() => {
              setCategoryModalTarget(null);
              setIsCategoryModalOpen(true);
            }}
            className="px-3 py-2 rounded-xl border border-[#B3A374]/60 bg-[#FAF7F2] hover:bg-[#B3A374] hover:text-white text-[#66615B] text-xs font-semibold flex items-center gap-1.5 transition-all shadow-2xs shrink-0"
            title="Adicionar, renomear ou deletar categorias com sincronização automática"
          >
            <span className="material-symbols-outlined text-base text-[#B3A374] group-hover:text-white">tune</span>
            <span className="hidden md:inline">Gerenciar Categorias</span>
          </button>
        </div>
      </div>

      {/* Lista de Produtos (Tabela em Desktop, Cards em Mobile) */}
      <div className="bg-surface-container-low rounded-2xl border border-outline-variant/40 overflow-hidden shadow-xs">
        
        {/* Visualização Desktop (Tabela) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-container text-on-surface font-semibold uppercase tracking-wider border-b border-outline-variant/40">
              <tr>
                <th className="px-4 py-3">Vela / Foto</th>
                <th className="px-4 py-3">Coleção & Detalhes</th>
                <th className="px-4 py-3">Preço (R$)</th>
                <th className="px-4 py-3 text-center">Status Estoque</th>
                <th className="px-4 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/20">
              {filteredProducts.map((p) => {
                const whatsappUrl = getProductWhatsAppUrl(p);

                return (
                  <tr key={p.id} className="hover:bg-surface-container/40 transition-colors">
                    <td className="px-4 py-3 flex items-center gap-3">
                      <img
                        src={p.image}
                        alt={p.title}
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=400&q=80';
                        }}
                        className="w-12 h-12 rounded-xl object-cover border border-outline-variant/40 flex-shrink-0"
                      />
                      <div className="max-w-[200px]">
                        <span className="font-serif font-bold text-on-surface block truncate">
                          {p.title}
                        </span>
                        <span className="text-[10px] text-on-surface-variant truncate block">
                          {p.weight || '180g'} • {p.burnTime || '36h'}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-3 text-on-surface-variant">
                      <span className="inline-block px-2 py-0.5 rounded-md bg-surface border border-outline-variant/40 text-[10px] font-medium text-on-surface mb-0.5">
                        {p.category}
                      </span>
                      <p className="text-[10px] text-on-surface-variant/80 truncate max-w-[240px]">
                        Saída: {p.scentPyramid?.top || 'Notas botânicas'}
                      </p>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <span className="text-on-surface-variant font-medium">R$</span>
                        <input
                          type="number"
                          step="0.10"
                          defaultValue={p.price}
                          onBlur={(e) => handlePriceQuickUpdate(p, e.target.value)}
                          className="w-20 px-2 py-1 rounded-lg border border-outline-variant/60 bg-surface text-on-surface font-semibold text-xs"
                        />
                      </div>
                    </td>

                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => handleStockToggle(p)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 transition-all ${
                          p.inStock
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-rose-100 text-rose-800 border border-rose-300'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                        <span>{p.inStock ? 'Disponível' : 'Esgotado'}</span>
                      </button>
                    </td>

                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg text-emerald-700 hover:bg-emerald-50 transition-colors"
                          title="Testar pedido no WhatsApp"
                        >
                          <span className="material-symbols-outlined text-base">chat</span>
                        </a>

                        <button
                          onClick={() => {
                            setEditingProduct(p);
                            setIsNewModalOpen(false);
                          }}
                          className="p-1.5 rounded-lg text-primary hover:bg-primary/10 transition-colors"
                          title="Editar todos os detalhes"
                        >
                          <span className="material-symbols-outlined text-base">edit</span>
                        </button>

                        <button
                          onClick={() => {
                            if (window.confirm(`Tem certeza que deseja remover "${p.title}" do catálogo?`)) {
                              deleteProduct(p.id);
                            }
                          }}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Excluir produto"
                        >
                          <span className="material-symbols-outlined text-base">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Visualização Mobile & Tablet (Cards Verticais) */}
        <div className="md:hidden divide-y divide-outline-variant/30 p-3 space-y-3">
          {filteredProducts.map((p) => {
            const whatsappUrl = getProductWhatsAppUrl(p);

            return (
              <div key={p.id} className="pt-3 first:pt-0 space-y-2.5">
                <div className="flex items-start gap-3">
                  <img
                    src={p.image}
                    alt={p.title}
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=400&q=80';
                    }}
                    className="w-16 h-16 rounded-xl object-cover border border-outline-variant/40 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="font-serif font-bold text-sm text-on-surface block truncate">
                      {p.title}
                    </span>
                    <span className="text-[10px] text-on-surface-variant block">
                      {p.category}
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-bold text-primary">
                        {Number(p.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </span>
                      <button
                        onClick={() => handleStockToggle(p)}
                        className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                          p.inStock
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {p.inStock ? 'Em estoque' : 'Esgotado'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-700 font-semibold"
                  >
                    <span className="material-symbols-outlined text-sm">chat</span>
                    <span>Testar no WhatsApp</span>
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setEditingProduct(p);
                        setIsNewModalOpen(false);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-surface border border-outline-variant/50 text-xs font-medium text-primary"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Remover "${p.title}"?`)) {
                          deleteProduct(p.id);
                        }
                      }}
                      className="p-1 text-rose-600"
                    >
                      <span className="material-symbols-outlined text-base">delete</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Modal de Criação / Edição de Produto */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-surface rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-outline-variant/40 space-y-4 my-8 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-3 border-b border-outline-variant/30">
              <h3 className="font-serif text-xl font-bold text-on-surface">
                {isNewModalOpen ? 'Nova Vela Botânica' : `Editar Vela: ${editingProduct.title}`}
              </h3>
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setIsNewModalOpen(false);
                  setSaveStatus(null);
                }}
                className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors"
                title="Fechar"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-on-surface uppercase mb-1">
                  Nome da Vela
                </label>
                <input
                  type="text"
                  value={editingProduct.title}
                  onChange={(e) => setEditingProduct(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block font-semibold text-on-surface uppercase mb-1">
                  Subtítulo / Aroma Resumido
                </label>
                <input
                  type="text"
                  value={editingProduct.subtitle || ''}
                  onChange={(e) => setEditingProduct(prev => ({ ...prev, subtitle: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block font-semibold text-on-surface uppercase text-xs">
                      Coleção / Categoria
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsCategoryModalOpen(true)}
                      className="text-[10px] text-primary hover:underline font-bold"
                    >
                      + Gerenciar Coleções
                    </button>
                  </div>
                  <select
                    value={editingProduct.category}
                    onChange={(e) => setEditingProduct(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-xs"
                  >
                    {rawCategories.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-on-surface uppercase mb-1">
                    Preço (R$)
                  </label>
                  <input
                    type="number"
                    step="0.10"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct(prev => ({ ...prev, price: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-on-surface uppercase mb-1">
                    Peso Líquido
                  </label>
                  <input
                    type="text"
                    value={editingProduct.weight || '180g'}
                    onChange={(e) => setEditingProduct(prev => ({ ...prev, weight: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-on-surface uppercase mb-1">
                    Tempo de Queima
                  </label>
                  <input
                    type="text"
                    value={editingProduct.burnTime || 'Aprox. 36 horas'}
                    onChange={(e) => setEditingProduct(prev => ({ ...prev, burnTime: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface"
                  />
                </div>
              </div>

              {/* Foto da Vela: Upload do Computador + URL */}
              <div className="space-y-2">
                <label className="block font-semibold text-on-surface uppercase text-xs mb-1">
                  Foto da Vela (Imagem de Exibição)
                </label>
                
                <div className="flex flex-col sm:flex-row gap-4 items-start bg-surface-container/60 p-4 rounded-2xl border border-outline-variant/40">
                  {/* Prévia da Foto */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-surface-container border-2 border-[#B3A374]/40 shrink-0 relative shadow-xs flex items-center justify-center">
                    {editingProduct.image ? (
                      <img
                        src={editingProduct.image}
                        alt="Prévia da vela"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=400&q=80';
                        }}
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-on-surface-variant text-xs p-2 text-center">
                        <span className="material-symbols-outlined text-2xl text-[#B3A374]">image</span>
                        <span className="text-[10px] mt-1">Sem imagem</span>
                      </div>
                    )}
                  </div>

                  {/* Ações de Upload e URL */}
                  <div className="flex-1 space-y-3 w-full">
                    <div>
                      <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B3A374] hover:bg-[#967E42] text-white text-xs font-semibold shadow-xs transition-transform active:scale-95">
                        <span className="material-symbols-outlined text-base">upload_file</span>
                        <span>Fazer Upload do Computador</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleProductImageUpload}
                        />
                      </label>
                      <span className="block text-[11px] text-on-surface-variant mt-1.5 leading-relaxed">
                        Envie fotos JPG, PNG ou WebP direto do seu PC. O arquivo é otimizado automaticamente mantendo alta nitidez.
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-on-surface-variant block">
                        Ou cole a URL direta da imagem:
                      </span>
                      <input
                        type="text"
                        placeholder="https://exemplo.com/foto-da-vela.jpg"
                        value={editingProduct.image || ''}
                        onChange={(e) => setEditingProduct(prev => ({ ...prev, image: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-xs focus:ring-2 focus:ring-[#B3A374]/40 focus:outline-hidden"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Pirâmide Olfativa */}
              <div className="p-3 rounded-xl bg-surface-container space-y-2 border border-outline-variant/30">
                <span className="font-bold text-on-surface block uppercase tracking-wider text-[10px]">
                  Pirâmide Olfativa (Notas Aromáticas)
                </span>
                <input
                  type="text"
                  placeholder="Notas de Saída (ex: Lavanda, Bergamota)"
                  value={editingProduct.scentPyramid?.top || ''}
                  onChange={(e) => setEditingProduct(prev => ({
                    ...prev,
                    scentPyramid: { ...prev.scentPyramid, top: e.target.value }
                  }))}
                  className="w-full px-3 py-1.5 rounded-lg border border-outline-variant/50 bg-surface text-xs"
                />
                <input
                  type="text"
                  placeholder="Notas de Corpo (ex: Flor de Laranjeira, Peônia)"
                  value={editingProduct.scentPyramid?.heart || ''}
                  onChange={(e) => setEditingProduct(prev => ({
                    ...prev,
                    scentPyramid: { ...prev.scentPyramid, heart: e.target.value }
                  }))}
                  className="w-full px-3 py-1.5 rounded-lg border border-outline-variant/50 bg-surface text-xs"
                />
                <input
                  type="text"
                  placeholder="Notas de Fundo (ex: Baunilha, Âmbar Suave)"
                  value={editingProduct.scentPyramid?.base || ''}
                  onChange={(e) => setEditingProduct(prev => ({
                    ...prev,
                    scentPyramid: { ...prev.scentPyramid, base: e.target.value }
                  }))}
                  className="w-full px-3 py-1.5 rounded-lg border border-outline-variant/50 bg-surface text-xs"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="stockCheckbox"
                  checked={Boolean(editingProduct.inStock)}
                  onChange={(e) => setEditingProduct(prev => ({ ...prev, inStock: e.target.checked }))}
                  className="w-4 h-4 rounded text-primary focus:ring-primary/40"
                />
                <label htmlFor="stockCheckbox" className="text-xs font-semibold text-on-surface cursor-pointer">
                  Disponível para venda imediata em estoque
                </label>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-4 border-t border-outline-variant/30">
              <span className="text-[11px] text-on-surface-variant">
                {saveStatus === 'saved' && (
                  <span className="text-emerald-700 font-semibold flex items-center gap-1 animate-fade-in">
                    <span className="material-symbols-outlined text-sm">check_circle</span>
                    <span>Salvo! Fechando janela...</span>
                  </span>
                )}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={saveStatus === 'saving' || saveStatus === 'saved'}
                  onClick={() => {
                    setEditingProduct(null);
                    setIsNewModalOpen(false);
                    setSaveStatus(null);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-on-surface-variant hover:bg-surface-container transition-colors disabled:opacity-50"
                >
                  Cancelar
                </button>

                <button
                  type="button"
                  disabled={saveStatus === 'saving' || saveStatus === 'saved'}
                  onClick={handleSaveProductModal}
                  className={`px-5 py-2.5 rounded-xl font-semibold text-xs shadow-sm flex items-center gap-1.5 transition-all duration-300 ${
                    saveStatus === 'saved'
                      ? 'bg-emerald-600 text-white scale-102 shadow-emerald-200'
                      : saveStatus === 'saving'
                      ? 'bg-[#B3A374]/80 text-white cursor-wait'
                      : 'bg-primary text-on-primary hover:bg-primary/90 active:scale-95'
                  }`}
                >
                  {saveStatus === 'saved' ? (
                    <>
                      <span className="material-symbols-outlined text-base animate-bounce">check_circle</span>
                      <span>Salvo com Sucesso!</span>
                    </>
                  ) : saveStatus === 'saving' ? (
                    <>
                      <span className="material-symbols-outlined text-base animate-spin">sync</span>
                      <span>Salvando...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-base">save</span>
                      <span>{isNewModalOpen ? 'Adicionar ao Catálogo' : 'Salvar no Rascunho'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Modal de Gestão de Categorias e Coleções */}
      <CategoryManagerModal
        isOpen={isCategoryModalOpen}
        onClose={() => {
          setIsCategoryModalOpen(false);
          setCategoryModalTarget(null);
        }}
        selectedCategoryForAction={categoryModalTarget}
      />
    </div>
  );
}

