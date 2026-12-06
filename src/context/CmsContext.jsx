import React, { createContext, useContext, useState, useEffect } from 'react';
import { cmsService } from '../services/cmsService';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const CmsContext = createContext(null);

export function CmsProvider({ children }) {
  const { currentUser, isDona } = useAuth();
  const toast = useToast();

  const [publishedData, setPublishedData] = useState(() => cmsService.getPublished());
  const [draftData, setDraftData] = useState(() => cmsService.getDraft());
  const [previewMode, setPreviewMode] = useState('published'); // 'published' ou 'draft'

  // Recarrega do storage
  const reloadFromStorage = () => {
    const pub = cmsService.getPublished();
    const dft = cmsService.getDraft();
    setPublishedData(pub);
    setDraftData(dft);
  };

  // Se o usuário logar no admin, podemos permitir ver o rascunho
  useEffect(() => {
    if (currentUser) {
      // Usuário autenticado pode alternar rascunho
      setDraftData(cmsService.getDraft());
    }
  }, [currentUser]);

  // Conteúdo ativo visível na tela atual
  const activeData = previewMode === 'draft' ? draftData : publishedData;

  // Atualizar rascunho genérico
  const saveToDraft = (partialUpdate, feedbackMsg = 'Rascunho salvo com sucesso!') => {
    try {
      const updated = cmsService.saveDraft(partialUpdate, currentUser);
      setDraftData(updated);
      toast?.show(feedbackMsg, 'info');
      return updated;
    } catch (err) {
      toast?.show(err.message || 'Erro ao salvar rascunho', 'error');
      throw err;
    }
  };

  // Atualizações específicas
  const updatePitches = (newPitches) => {
    return saveToDraft({ pitches: { ...draftData.pitches, ...newPitches } }, 'Pitches de venda atualizados no rascunho!');
  };

  const updateBanners = (newBanners) => {
    return saveToDraft({ banners: { ...draftData.banners, ...newBanners } }, 'Banners atualizados no rascunho!');
  };

  const updateSettings = (newSettings) => {
    return saveToDraft({ settings: { ...draftData.settings, ...newSettings } }, 'WhatsApp e dados do Pix atualizados no rascunho!');
  };

  const updateProduct = (productId, updatedFields) => {
    const currentProducts = draftData.products || [];
    let idx = currentProducts.findIndex(p => p.id === productId);
    if (idx === -1) {
      idx = currentProducts.findIndex(p => p.slug === productId || (p.title && p.title.toLowerCase() === updatedFields.title?.toLowerCase()));
    }

    let newProducts;
    if (idx !== -1) {
      newProducts = [...currentProducts];
      newProducts[idx] = { ...newProducts[idx], ...updatedFields };
    } else {
      newProducts = [{ ...updatedFields, id: productId || `vela-${Date.now()}` }, ...currentProducts];
    }
    return saveToDraft({ products: newProducts }, `Produto "${updatedFields.title || 'Vela'}" atualizado no rascunho!`);
  };

  const addProduct = (newProduct) => {
    const currentProducts = draftData.products || [];
    const productWithId = {
      ...newProduct,
      id: newProduct.id || `vela-${Date.now()}`,
      slug: newProduct.slug || `vela-${Date.now()}`,
      route: `/produto/${newProduct.slug || Date.now()}`
    };
    const newProducts = [productWithId, ...currentProducts];
    return saveToDraft({ products: newProducts }, `Nova vela "${productWithId.title}" adicionada ao rascunho!`);
  };

  const deleteProduct = (productId) => {
    const currentProducts = draftData.products || [];
    const newProducts = currentProducts.filter(p => p.id !== productId);
    return saveToDraft({ products: newProducts }, 'Produto removido do rascunho.');
  };

  // Funções do Carrossel de Velas em Destaque (Hero)
  const updateHeroCarousel = (slides) => {
    return saveToDraft({ heroCarousel: slides }, 'Carrossel de velas atualizado no rascunho!');
  };

  const addHeroCarouselSlide = (slide) => {
    const current = draftData.heroCarousel || [];
    const newSlide = {
      ...slide,
      id: slide.id || `slide-${Date.now()}`,
      active: slide.active !== undefined ? slide.active : true
    };
    return saveToDraft({ heroCarousel: [newSlide, ...current] }, 'Nova vela adicionada ao carrossel!');
  };

  const deleteHeroCarouselSlide = (slideId) => {
    const current = draftData.heroCarousel || [];
    const filtered = current.filter(s => s.id !== slideId);
    return saveToDraft({ heroCarousel: filtered }, 'Vela removida do carrossel.');
  };

  const toggleHeroCarouselSlide = (slideId) => {
    const current = draftData.heroCarousel || [];
    const updated = current.map(s => s.id === slideId ? { ...s, active: !s.active } : s);
    return saveToDraft({ heroCarousel: updated }, 'Visibilidade do slide atualizada!');
  };

  const reorderHeroCarouselSlide = (fromIndex, toIndex) => {
    const current = [...(draftData.heroCarousel || [])];
    if (fromIndex < 0 || toIndex < 0 || fromIndex >= current.length || toIndex >= current.length) return;
    const [moved] = current.splice(fromIndex, 1);
    current.splice(toIndex, 0, moved);
    return saveToDraft({ heroCarousel: current }, 'Ordem das velas no carrossel atualizada!');
  };

  // Publicação oficial no site (Apenas Dona)
  const publishSite = () => {
    if (!isDona) {
      toast?.show('Apenas a Dona do ateliê tem permissão para publicar alterações no ar.', 'error');
      return;
    }

    try {
      const published = cmsService.publishDraft(currentUser);
      setPublishedData(published);
      setDraftData(published);
      setPreviewMode('published');
      toast?.show('🎉 Alterações publicadas com sucesso! Todos os clientes já estão vendo a versão atualizada.', 'success');
      return published;
    } catch (err) {
      toast?.show(err.message, 'error');
    }
  };

  // Descartar rascunho
  const discardDraft = () => {
    const restored = cmsService.discardDraft();
    setDraftData(restored);
    toast?.show('Rascunho descartado. O painel voltou a espelhar a versão publicada no ar.', 'warning');
  };

  // Categorias de Coleções
  const categories = activeData?.categories || draftData?.categories || [];

  const addCategory = (name, autoPublish = true) => {
    try {
      const updated = cmsService.addCategory(name, currentUser, autoPublish);
      setDraftData(updated);
      if (autoPublish) setPublishedData(updated);
      toast?.show(`Coleção "${name}" criada com sucesso!`, 'success');
      return updated;
    } catch (err) {
      toast?.show(err.message, 'error');
      throw err;
    }
  };

  const renameCategory = (oldName, newName, autoPublish = true) => {
    try {
      const updated = cmsService.renameCategory(oldName, newName, currentUser, autoPublish);
      setDraftData(updated);
      if (autoPublish) setPublishedData(updated);
      toast?.show(`Coleção alterada para "${newName}" e produtos atualizados!`, 'success');
      return updated;
    } catch (err) {
      toast?.show(err.message, 'error');
      throw err;
    }
  };

  const deleteCategory = (catName, fallback = '', autoPublish = true) => {
    try {
      const updated = cmsService.deleteCategory(catName, fallback, currentUser, autoPublish);
      setDraftData(updated);
      if (autoPublish) setPublishedData(updated);
      toast?.show(`Coleção "${catName}" removida. Produtos vinculados foram transferidos!`, 'info');
      return updated;
    } catch (err) {
      toast?.show(err.message, 'error');
      throw err;
    }
  };

  // Métodos de FAQ (Perguntas Frequentes)
  const faq = activeData?.faq || draftData?.faq || [];

  const updateFaq = (newFaqList, autoPublish = true) => {
    try {
      const updated = cmsService.updateFaq(newFaqList, currentUser, autoPublish);
      setDraftData(updated);
      if (autoPublish) setPublishedData(updated);
      toast?.show('FAQ atualizado com sucesso!', 'success');
      return updated;
    } catch (err) {
      toast?.show(err.message, 'error');
      throw err;
    }
  };

  const addFaqItem = (item, autoPublish = true) => {
    try {
      const updated = cmsService.addFaqItem(item, currentUser, autoPublish);
      setDraftData(updated);
      if (autoPublish) setPublishedData(updated);
      toast?.show('Nova pergunta adicionada ao FAQ!', 'success');
      return updated;
    } catch (err) {
      toast?.show(err.message, 'error');
      throw err;
    }
  };

  const editFaqItem = (faqId, item, autoPublish = true) => {
    try {
      const updated = cmsService.editFaqItem(faqId, item, currentUser, autoPublish);
      setDraftData(updated);
      if (autoPublish) setPublishedData(updated);
      toast?.show('Pergunta atualizada com sucesso!', 'success');
      return updated;
    } catch (err) {
      toast?.show(err.message, 'error');
      throw err;
    }
  };

  const deleteFaqItem = (faqId, autoPublish = true) => {
    try {
      const updated = cmsService.deleteFaqItem(faqId, currentUser, autoPublish);
      setDraftData(updated);
      if (autoPublish) setPublishedData(updated);
      toast?.show('Pergunta removida do FAQ.', 'info');
      return updated;
    } catch (err) {
      toast?.show(err.message, 'error');
      throw err;
    }
  };

  // Restaurar Backup Completo
  const importBackup = (data) => {
    return saveToDraft(data, '🎉 Backup completo restaurado no rascunho com sucesso!');
  };

  // Helpers de WhatsApp
  const getProductWhatsAppUrl = (product) => {
    return cmsService.generateProductWhatsAppUrl(product, activeData.settings);
  };

  const getCartWhatsAppUrl = (cartItems, cartTotal) => {
    return cmsService.generateCartWhatsAppUrl(cartItems, cartTotal, activeData.settings);
  };

  // Verifica se há rascunho com alterações pendentes de publicação
  const hasUnpublishedChanges = Boolean(draftData?.hasUnpublishedChanges);

  return (
    <CmsContext.Provider
      value={{
        cms: activeData,
        draftData,
        publishedData,
        previewMode,
        setPreviewMode,
        hasUnpublishedChanges,
        updatePitches,
        updateBanners,
        updateSettings,
        updateProduct,
        addProduct,
        deleteProduct,
        categories,
        addCategory,
        renameCategory,
        deleteCategory,
        faq,
        updateFaq,
        addFaqItem,
        editFaqItem,
        deleteFaqItem,
        updateHeroCarousel,
        addHeroCarouselSlide,
        deleteHeroCarouselSlide,
        toggleHeroCarouselSlide,
        reorderHeroCarouselSlide,
        publishSite,
        discardDraft,
        importBackup,
        reloadFromStorage,
        getProductWhatsAppUrl,
        getCartWhatsAppUrl
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms deve ser utilizado dentro de um <CmsProvider>');
  }
  return ctx;
}

