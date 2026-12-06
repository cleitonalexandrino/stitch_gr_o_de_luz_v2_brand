import React, { useState } from 'react';
import { useCms } from '../../../context/CmsContext';
import { useToast } from '../../../context/ToastContext';

export default function FaqTab() {
  const { faq, addFaqItem, editFaqItem, deleteFaqItem, updateFaq } = useCms();
  const toast = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [autoPublish, setAutoPublish] = useState(true);
  const [saveStatus, setSaveStatus] = useState(null); // null, 'saving', 'saved'
  const [deletingId, setDeletingId] = useState(null);

  const [formData, setFormData] = useState({
    question: '',
    shortAnswer: ''
  });

  const faqList = Array.isArray(faq) ? faq : [];

  const filteredFaq = faqList.filter(item => {
    const q = item.question?.toLowerCase() || '';
    const a = item.shortAnswer?.toLowerCase() || '';
    const term = searchTerm.toLowerCase();
    return q.includes(term) || a.includes(term);
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({ question: '', shortAnswer: '' });
    setSaveStatus(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setFormData({
      question: item.question || '',
      shortAnswer: item.shortAnswer || ''
    });
    setSaveStatus(null);
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.question.trim() || !formData.shortAnswer.trim()) {
      toast.show('Preencha a pergunta e a resposta antes de salvar.', 'error');
      return;
    }

    try {
      setSaveStatus('saving');
      if (editingItem) {
        editFaqItem(editingItem.id || editingItem.question, formData, autoPublish);
        toast.show('Pergunta atualizada com sucesso no FAQ!', 'success');
      } else {
        addFaqItem(formData, autoPublish);
        toast.show('Nova pergunta adicionada ao FAQ com sucesso!', 'success');
      }
      setSaveStatus('saved');

      setTimeout(() => {
        setIsModalOpen(false);
        setEditingItem(null);
        setSaveStatus(null);
      }, 700);
    } catch (err) {
      console.error(err);
      toast.show('Erro ao salvar pergunta no FAQ.', 'error');
      setTimeout(() => {
        setIsModalOpen(false);
        setEditingItem(null);
        setSaveStatus(null);
      }, 800);
    }
  };

  const handleConfirmDelete = () => {
    if (!deletingId) return;
    try {
      deleteFaqItem(deletingId, autoPublish);
      toast.show('Pergunta removida do FAQ.', 'info');
      setDeletingId(null);
    } catch (_) {}
  };

  const handleMove = (index, direction) => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= faqList.length) return;
    const reordered = [...faqList];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(newIndex, 0, moved);
    updateFaq(reordered, autoPublish);
    toast.show('Ordem das perguntas atualizada!', 'info');
  };

  return (
    <div className="space-y-6 max-w-5xl">
      
      {/* Cabeçalho da Aba */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline-variant/30">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#B3A374] text-2xl">quiz</span>
            <h2 className="font-serif text-2xl font-bold text-on-surface">
              Perguntas Frequentes &amp; Cuidados (FAQ)
            </h2>
          </div>
          <p className="text-xs text-on-surface-variant mt-1">
            Gerencie as dúvidas dos clientes que aparecem na página principal do site. Adicione novas perguntas, edite respostas ou exclua itens com atualização automática.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-semibold text-xs shadow-sm flex items-center gap-2 self-start sm:self-auto transition-transform active:scale-95"
        >
          <span className="material-symbols-outlined text-base">add_circle</span>
          <span>Adicionar Nova Pergunta</span>
        </button>
      </div>

      {/* Barra de Sincronização Automática & Busca */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
            search
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por pergunta ou palavra-chave..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-xs sm:text-sm focus:ring-2 focus:ring-[#B3A374]/40 focus:outline-hidden"
          />
        </div>

        {/* Toggle de Sincronização Automática */}
        <div className="flex items-center gap-2 bg-[#EFEBEB] px-3.5 py-2 rounded-xl border border-[#B3A374]/40 self-end sm:self-auto">
          <span className="material-symbols-outlined text-[#B3A374] text-lg">sync</span>
          <span className="text-[11px] font-bold text-[#1A1A1A]">
            Atualizar Site Automaticamente
          </span>
          <label className="relative inline-flex items-center cursor-pointer ml-1">
            <input
              type="checkbox"
              checked={autoPublish}
              onChange={(e) => setAutoPublish(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-8 h-4 bg-gray-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#B3A374]"></div>
          </label>
        </div>
      </div>

      {/* Confirmação de Exclusão */}
      {deletingId && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-between gap-4 animate-fade-in">
          <div className="flex items-center gap-2 text-red-800 text-xs sm:text-sm font-semibold">
            <span className="material-symbols-outlined text-lg">warning</span>
            <span>Tem certeza que deseja excluir esta pergunta do site principal?</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setDeletingId(null)}
              className="px-3 py-1.5 rounded-xl border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-100"
            >
              Cancelar
            </button>
            <button
              onClick={handleConfirmDelete}
              className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-bold text-white shadow-xs"
            >
              Confirmar Exclusão
            </button>
          </div>
        </div>
      )}

      {/* Lista de Perguntas (Cards Administrativos) */}
      <div className="space-y-3">
        {filteredFaq.length === 0 ? (
          <div className="p-8 text-center bg-surface-container rounded-2xl border border-outline-variant/40 space-y-2">
            <span className="material-symbols-outlined text-3xl text-on-surface-variant">quiz</span>
            <p className="text-sm font-semibold text-on-surface">Nenhuma pergunta encontrada.</p>
            <p className="text-xs text-on-surface-variant">Clique em "Adicionar Nova Pergunta" para cadastrar orientações aos clientes.</p>
          </div>
        ) : (
          filteredFaq.map((item, idx) => (
            <div
              key={item.id || idx}
              className="p-5 rounded-2xl bg-surface border border-[#B3A374]/30 hover:border-[#B3A374] transition-all shadow-xs space-y-3 group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#B3A374]/20 border border-[#B3A374]/40 flex items-center justify-center text-[11px] font-bold text-[#B3A374] shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#1A1A1A]">
                      {item.question}
                    </h3>
                    <p className="text-xs text-[#59534E] mt-1.5 leading-relaxed bg-[#FAF7F2] p-3 rounded-xl border border-[#B3A374]/20">
                      {item.shortAnswer}
                    </p>
                  </div>
                </div>

                {/* Ações: Reordenar, Editar e Excluir */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, 'up')}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-[#1A1A1A] hover:bg-gray-100 disabled:opacity-30 transition-colors"
                    title="Mover para cima"
                  >
                    <span className="material-symbols-outlined text-base">arrow_upward</span>
                  </button>

                  <button
                    type="button"
                    disabled={idx === faqList.length - 1}
                    onClick={() => handleMove(idx, 'down')}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-[#1A1A1A] hover:bg-gray-100 disabled:opacity-30 transition-colors"
                    title="Mover para baixo"
                  >
                    <span className="material-symbols-outlined text-base">arrow_downward</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenEdit(item)}
                    className="p-1.5 rounded-lg text-[#66615B] hover:text-[#B3A374] hover:bg-[#B3A374]/15 transition-colors"
                    title="Editar pergunta e resposta"
                  >
                    <span className="material-symbols-outlined text-base">edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeletingId(item.id || item.question)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Excluir pergunta"
                  >
                    <span className="material-symbols-outlined text-base">delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal de Criação / Edição de Pergunta */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#FAF7F2] rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-[#B3A374]/50 space-y-5 my-8">
            
            <div className="flex items-center justify-between pb-3 border-b border-[#B3A374]/30">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#B3A374] text-xl">help</span>
                <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">
                  {editingItem ? 'Editar Pergunta do FAQ' : 'Nova Pergunta para o FAQ'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
                title="Fechar"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#1A1A1A] uppercase text-[10px] mb-1">
                  Pergunta (Título Exibido)
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Como cuidar da minha vela para durar mais?"
                  value={formData.question}
                  onChange={(e) => setFormData(prev => ({ ...prev, question: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#B3A374]/40 bg-white text-xs sm:text-sm text-[#1A1A1A] focus:outline-hidden focus:ring-2 focus:ring-[#B3A374]/50 font-serif"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#1A1A1A] uppercase text-[10px] mb-1">
                  Resposta Detalhada
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Descreva a orientação com carinho e clareza para os clientes..."
                  value={formData.shortAnswer}
                  onChange={(e) => setFormData(prev => ({ ...prev, shortAnswer: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#B3A374]/40 bg-white text-xs sm:text-sm text-[#1A1A1A] focus:outline-hidden focus:ring-2 focus:ring-[#B3A374]/50 leading-relaxed resize-none"
                />
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#B3A374]/30">
                <span className="text-[11px] text-[#59534E]">
                  {saveStatus === 'saved' && (
                    <span className="text-emerald-700 font-semibold flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">check_circle</span>
                      <span>Salvo! Fechando...</span>
                    </span>
                  )}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={saveStatus === 'saving' || saveStatus === 'saved'}
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-200 transition-colors"
                  >
                    Cancelar
                  </button>

                  <button
                    type="submit"
                    disabled={saveStatus === 'saving' || saveStatus === 'saved'}
                    className={`px-5 py-2.5 rounded-xl font-semibold text-xs shadow-xs flex items-center gap-1.5 transition-all duration-300 ${
                      saveStatus === 'saved'
                        ? 'bg-emerald-600 text-white scale-102'
                        : saveStatus === 'saving'
                        ? 'bg-[#B3A374]/80 text-white cursor-wait'
                        : 'bg-primary text-on-primary hover:bg-primary/90'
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
                        <span>{editingItem ? 'Salvar Alterações' : 'Adicionar ao FAQ'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

