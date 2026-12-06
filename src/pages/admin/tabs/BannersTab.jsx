import React, { useState } from 'react';
import { useCms } from '../../../context/CmsContext';

// Galeria de Fotos Curadas de Velas Artesanais Botânicas em Alta Definição
const BOTANICAL_PRESETS = [
  {
    title: 'Vela Botânica Luz do Sol',
    url: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1600&q=80'
  },
  {
    title: 'Vela no Pote de Vidro Minimalista',
    url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1600&q=80'
  },
  {
    title: 'Flores Secas & Lavanda Francesa',
    url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1600&q=80'
  },
  {
    title: 'Artesanato Casamento & Mesa Posta',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80'
  },
  {
    title: 'Vela Aconchego & Canela',
    url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=80'
  },
  {
    title: 'Composição de Cristais & Chamas',
    url: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=1600&q=80'
  }
];

export default function BannersTab() {
  const { draftData, updateBanners } = useCms();

  const [form, setForm] = useState(() => ({
    heroDesktop: draftData.banners?.heroDesktop || '',
    heroMobile: draftData.banners?.heroMobile || '',
    promoBannerText: draftData.banners?.promoBannerText || '',
    eventsBanner: draftData.banners?.eventsBanner || '',
    eventsTitle: draftData.banners?.eventsTitle || '',
    eventsSubtitle: draftData.banners?.eventsSubtitle || ''
  }));

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleApplyPreset = (targetField, url) => {
    setForm(prev => ({ ...prev, [targetField]: url }));
  };

  const handleFileUpload = (targetField, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Converte para Base64 local para prévia imediata no navegador
    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const base64Url = uploadEvent.target?.result;
      if (base64Url) {
        setForm(prev => ({ ...prev, [targetField]: base64Url }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateBanners(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline-variant/30">
        <div>
          <h2 className="font-serif text-2xl font-bold text-on-surface">
            Gestão de Banners & Imagens
          </h2>
          <p className="text-xs text-on-surface-variant">
            Troque as fotos principais de capa, banner de promoções e imagens de eventos sem que o cliente veja antes de você publicar.
          </p>
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-semibold text-sm shadow-sm flex items-center gap-2 self-start sm:self-auto transition-transform active:scale-95"
        >
          <span className="material-symbols-outlined text-base">save</span>
          <span>Salvar Rascunho</span>
        </button>
      </div>

      {/* Destaque / Atalho para o Carrossel de Velas Hero */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-primary/15 via-primary/5 to-transparent border-2 border-primary/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-sm">
            <span className="material-symbols-outlined text-2xl">view_carousel</span>
          </div>
          <div>
            <span className="font-serif font-bold text-base text-on-surface block">
              Carrossel de Velas em Destaque (Topo / Hero)
            </span>
            <span className="text-xs text-on-surface-variant">
              Adicione e alterne as opções de velas com foto, nome e preço que rodam no topo da página inicial.
            </span>
          </div>
        </div>
      </div>

      {/* Banner Superior Promocional */}
      <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/40 space-y-3">
        <div className="flex items-center gap-2 text-primary font-semibold text-sm">
          <span className="material-symbols-outlined text-lg">campaign</span>
          <span>Faixa de Destaque no Topo da Loja</span>
        </div>
        <div>
          <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
            Texto do Aviso Promocional
          </label>
          <input
            type="text"
            value={form.promoBannerText}
            onChange={(e) => handleChange('promoBannerText', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
          />
        </div>
      </div>

      {/* Imagem de Capa Principal (Hero) */}
      <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/40 space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold text-sm">
          <span className="material-symbols-outlined text-lg">panorama</span>
          <span>Banner Principal (Hero - Topo do Site)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Imagem Desktop / Tablet (URL ou Upload)
            </label>
            <input
              type="text"
              value={form.heroDesktop}
              onChange={(e) => handleChange('heroDesktop', e.target.value)}
              placeholder="https://..."
              className="w-full px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-xs focus:ring-2 focus:ring-primary/40 focus:outline-hidden mb-2"
            />
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-outline-variant/60 text-xs font-medium text-on-surface cursor-pointer hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-sm">cloud_upload</span>
              <span>Enviar foto do seu computador</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload('heroDesktop', e)}
                className="hidden"
              />
            </label>
          </div>

          {/* Pré-visualização Desktop */}
          <div>
            <span className="block text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
              Pré-visualização
            </span>
            <div className="h-28 rounded-xl overflow-hidden border border-outline-variant/40 bg-surface flex items-center justify-center">
              {form.heroDesktop ? (
                <img
                  src={form.heroDesktop}
                  alt="Prévia Banner Desktop"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xs text-on-surface-variant">Sem imagem configurada</span>
              )}
            </div>
          </div>
        </div>

        {/* Presets Botânicos Rápidos */}
        <div className="pt-2">
          <span className="block text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
            💡 Ou escolha uma foto da biblioteca botânica para o Banner Principal:
          </span>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {BOTANICAL_PRESETS.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleApplyPreset('heroDesktop', item.url)}
                className="group relative rounded-lg overflow-hidden border border-outline-variant/50 aspect-video hover:ring-2 hover:ring-primary transition-all"
                title={`Aplicar "${item.title}"`}
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-[10px] font-semibold p-1 text-center transition-opacity">
                  Usar
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Banner de Lembrancinhas e Eventos */}
      <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/40 space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold text-sm">
          <span className="material-symbols-outlined text-lg">celebration</span>
          <span>Banner de Lembrancinhas & Eventos (Noivas)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Título da Seção de Eventos
            </label>
            <input
              type="text"
              value={form.eventsTitle}
              onChange={(e) => handleChange('eventsTitle', e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm mb-3"
            />

            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Subtítulo
            </label>
            <textarea
              rows={2}
              value={form.eventsSubtitle}
              onChange={(e) => handleChange('eventsSubtitle', e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-xs mb-3"
            />

            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              URL da Foto de Eventos
            </label>
            <input
              type="text"
              value={form.eventsBanner}
              onChange={(e) => handleChange('eventsBanner', e.target.value)}
              placeholder="https://..."
              className="w-full px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-xs mb-2"
            />

            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-outline-variant/60 text-xs font-medium text-on-surface cursor-pointer hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-sm">cloud_upload</span>
              <span>Enviar foto de casamento/evento</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload('eventsBanner', e)}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <span className="block text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
              Pré-visualização Eventos
            </span>
            <div className="h-44 rounded-xl overflow-hidden border border-outline-variant/40 bg-surface flex items-center justify-center">
              {form.eventsBanner ? (
                <img
                  src={form.eventsBanner}
                  alt="Prévia Banner Eventos"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xs text-on-surface-variant">Sem foto configurada</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-semibold text-sm shadow-md flex items-center gap-2 transition-transform active:scale-95"
        >
          <span className="material-symbols-outlined text-base">save</span>
          <span>Salvar Alterações de Imagens</span>
        </button>
      </div>
    </form>
  );
}

