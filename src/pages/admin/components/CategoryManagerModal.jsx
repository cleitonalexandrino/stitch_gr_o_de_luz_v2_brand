import React, { useState } from 'react';
import { useCms } from '../../../context/CmsContext';

export default function CategoryManagerModal({ isOpen, onClose, selectedCategoryForAction = null }) {
  const { categories, draftData, addCategory, renameCategory, deleteCategory } = useCms();

  const [newCatName, setNewCatName] = useState('');
  const [editingCat, setEditingCat] = useState(selectedCategoryForAction);
  const [editingValue, setEditingValue] = useState(selectedCategoryForAction || '');
  const [deletingCat, setDeletingCat] = useState(null);
  const [fallbackCat, setFallbackCat] = useState('');
  const [autoPublish, setAutoPublish] = useState(true);

  if (!isOpen) return null;

  const products = draftData?.products || [];

  // Conta quantas velas estão vinculadas a uma categoria
  const getProductCount = (catName) => {
    return products.filter(p => p.category === catName).length;
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    try {
      addCategory(newCatName.trim(), autoPublish);
      setNewCatName('');
    } catch (_) {}
  };

  const handleStartEdit = (cat) => {
    setEditingCat(cat);
    setEditingValue(cat);
  };

  const handleSaveEdit = (oldCat) => {
    if (!editingValue.trim() || editingValue.trim() === oldCat) {
      setEditingCat(null);
      return;
    }
    try {
      renameCategory(oldCat, editingValue.trim(), autoPublish);
      setEditingCat(null);
    } catch (_) {}
  };

  const handleStartDelete = (cat) => {
    setDeletingCat(cat);
    const remaining = categories.filter(c => c !== cat);
    setFallbackCat(remaining[0] || 'Velas Botânicas');
  };

  const handleConfirmDelete = () => {
    if (!deletingCat) return;
    try {
      deleteCategory(deletingCat, fallbackCat, autoPublish);
      setDeletingCat(null);
    } catch (_) {}
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-[#FAF7F2] rounded-3xl border border-[#B3A374]/50 shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Cabeçalho */}
        <div className="px-6 py-5 border-b border-[#B3A374]/30 flex items-center justify-between bg-[#EFEBEB]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#B3A374]/20 border border-[#B3A374]/50 flex items-center justify-center text-[#B3A374]">
              <span className="material-symbols-outlined text-xl">category</span>
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">
                Gerenciador de Categorias & Coleções
              </h3>
              <p className="text-xs text-[#59534E]">
                Edite nomes, exclua coleções ou crie novas categorias com sincronização instantânea.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#B3A374]/20 text-[#1A1A1A] transition-colors"
            title="Fechar"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Corpo com Scroll */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Banner de Sincronização Automática */}
          <div className="p-3.5 rounded-2xl bg-[#E5DFD9]/50 border border-[#B3A374]/40 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#B3A374] text-xl">sync</span>
              <div>
                <span className="text-xs font-bold text-[#1A1A1A] block">
                  Atualização Automática na Página Principal
                </span>
                <span className="text-[11px] text-[#59534E]">
                  Ao editar ou excluir, a página inicial (vitrine) e a loja são atualizadas no mesmo instante.
                </span>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={autoPublish}
                onChange={(e) => setAutoPublish(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-[#D4CEC5] peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#B3A374]"></div>
            </label>
          </div>

          {/* Formulário: Adicionar Nova Categoria */}
          <form onSubmit={handleCreate} className="space-y-2 bg-white/70 p-4 rounded-2xl border border-[#B3A374]/30">
            <label className="gdl-tracked-caps text-[10px] font-bold text-[#66615B] block">
              + Cadastrar Nova Categoria / Coleção
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="Ex: Coleção Lavanda & Calma, Velas Botânicas de Natal..."
                className="flex-1 px-3.5 py-2 rounded-xl border border-[#B3A374]/40 bg-white text-xs sm:text-sm text-[#1A1A1A] focus:outline-hidden focus:ring-2 focus:ring-[#B3A374]/50"
              />
              <button
                type="submit"
                disabled={!newCatName.trim()}
                className="px-4 py-2 rounded-xl bg-[#B3A374] hover:bg-[#967E42] disabled:opacity-50 text-white font-semibold text-xs sm:text-sm shadow-xs flex items-center gap-1.5 transition-colors shrink-0"
              >
                <span className="material-symbols-outlined text-base">add</span>
                <span>Adicionar</span>
              </button>
            </div>
          </form>

          {/* Modal de Confirmação de Exclusão (Sobreposto) */}
          {deletingCat && (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 space-y-3 animate-fade-in">
              <div className="flex items-center gap-2 text-red-800 font-bold text-sm">
                <span className="material-symbols-outlined text-lg">warning</span>
                <span>Excluir Categoria "{deletingCat}"?</span>
              </div>
              
              {getProductCount(deletingCat) > 0 ? (
                <div className="space-y-2 text-xs text-red-900">
                  <p>
                    Esta categoria possui <strong>{getProductCount(deletingCat)} vela(s)</strong> vinculada(s). Para não deixar velas sem coleção, selecione para onde deseja transferi-las:
                  </p>
                  <select
                    value={fallbackCat}
                    onChange={(e) => setFallbackCat(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-red-300 bg-white text-xs text-gray-800 focus:outline-hidden"
                  >
                    {categories.filter(c => c !== deletingCat).map(cat => (
                      <option key={cat} value={cat}>Transferir velas para: {cat}</option>
                    ))}
                  </select>
                </div>
              ) : (
                <p className="text-xs text-red-700">
                  Nenhuma vela está vinculada a esta categoria. Ela será removida dos filtros e menus.
                </p>
              )}

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setDeletingCat(null)}
                  className="px-3 py-1.5 rounded-xl border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-bold text-white shadow-xs transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">delete_forever</span>
                  <span>Confirmar Exclusão</span>
                </button>
              </div>
            </div>
          )}

          {/* Lista de Categorias Ativas */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="gdl-tracked-caps text-[10px] font-bold text-[#66615B]">
                Categorias Ativas ({categories.length})
              </span>
              <span className="text-[10px] text-[#8C827A]">
                Clique no lápis para renomear ou na lixeira para excluir
              </span>
            </div>

            <div className="divide-y divide-[#B3A374]/20 rounded-2xl border border-[#B3A374]/30 bg-white overflow-hidden shadow-xs">
              {categories.map((cat) => {
                const count = getProductCount(cat);
                const isEditing = editingCat === cat;

                return (
                  <div
                    key={cat}
                    className={`p-3.5 flex items-center justify-between gap-3 transition-colors ${
                      isEditing ? 'bg-[#FFFDF9]' : 'hover:bg-[#FAF7F2]'
                    }`}
                  >
                    {isEditing ? (
                      <div className="flex-1 flex items-center gap-2">
                        <input
                          type="text"
                          value={editingValue}
                          onChange={(e) => setEditingValue(e.target.value)}
                          className="flex-1 px-3 py-1.5 rounded-lg border border-[#B3A374] bg-white text-xs sm:text-sm text-[#1A1A1A] focus:outline-hidden focus:ring-2 focus:ring-[#B3A374]/40"
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveEdit(cat);
                            if (e.key === 'Escape') setEditingCat(null);
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveEdit(cat)}
                          className="px-3 py-1.5 rounded-lg bg-[#B3A374] hover:bg-[#967E42] text-white text-xs font-bold flex items-center gap-1 transition-colors"
                          title="Salvar alteração"
                        >
                          <span className="material-symbols-outlined text-sm">check</span>
                          <span>Salvar</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingCat(null)}
                          className="px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs text-gray-600 hover:bg-gray-100 transition-colors"
                          title="Cancelar edição"
                        >
                          Cancelar
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-[#B3A374] text-lg">
                            label
                          </span>
                          <div>
                            <span className="font-serif text-sm font-semibold text-[#1A1A1A] block">
                              {cat}
                            </span>
                            <span className="text-[11px] text-[#59534E]">
                              {count === 1 ? '1 vela vinculada' : `${count} velas vinculadas`}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleStartEdit(cat)}
                            className="p-1.5 rounded-lg hover:bg-[#B3A374]/15 text-[#66615B] hover:text-[#B3A374] transition-colors"
                            title={`Editar nome de "${cat}"`}
                          >
                            <span className="material-symbols-outlined text-base">edit</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleStartDelete(cat)}
                            className="p-1.5 rounded-lg hover:bg-red-100 text-gray-400 hover:text-red-600 transition-colors"
                            title={`Excluir categoria "${cat}"`}
                          >
                            <span className="material-symbols-outlined text-base">delete</span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Rodapé do Modal */}
        <div className="px-6 py-4 border-t border-[#B3A374]/30 bg-[#EFEBEB] flex justify-between items-center">
          <span className="text-[11px] text-[#59534E]">
            💡 Qualquer alteração atualiza o rascunho e a vitrine em tempo real.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#1A1A1A] hover:bg-black text-white text-xs font-semibold shadow-xs transition-colors"
          >
            Concluir & Fechar
          </button>
        </div>

      </div>
    </div>
  );
}

