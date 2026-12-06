import React, { useState } from 'react';
import { useCms } from '../../../context/CmsContext';
import { useAuth } from '../../../context/AuthContext';

export default function PitchesTab() {
  const { draftData, updatePitches } = useCms();
  const { isDona } = useAuth();

  const [form, setForm] = useState(() => ({
    heroBadge: draftData.pitches?.heroBadge || '',
    heroTitle: draftData.pitches?.heroTitle || '',
    heroSubtitle: draftData.pitches?.heroSubtitle || '',
    heroCtaText: draftData.pitches?.heroCtaText || '',
    storyQuote: draftData.pitches?.storyQuote || '',
    storyAuthor: draftData.pitches?.storyAuthor || '',
    storyBio: draftData.pitches?.storyBio || '',
    whatsappPitch: draftData.pitches?.whatsappPitch || '',
    values: draftData.pitches?.values || []
  }));

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleValueChange = (index, field, value) => {
    const newValues = [...form.values];
    newValues[index] = { ...newValues[index], [field]: value };
    setForm(prev => ({ ...prev, values: newValues }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updatePitches(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline-variant/30">
        <div>
          <h2 className="font-serif text-2xl font-bold text-on-surface">
            Pitches de Venda & Storytelling
          </h2>
          <p className="text-xs text-on-surface-variant">
            Edite os textos persuasivos, manchetes da página inicial e a história da fundadora. Alterações são salvas em <strong>RASCUNHO</strong> e não afetam o cliente até a publicação.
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

      {/* Seção 1: Hero Principal (Página Inicial) */}
      <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/40 space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold text-sm">
          <span className="material-symbols-outlined text-lg">featured_play_list</span>
          <span>Hero Principal (Topo da Home)</span>
        </div>

        <div>
          <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
            Badge Superior / Tagline Curta
          </label>
          <input
            type="text"
            value={form.heroBadge}
            onChange={(e) => handleChange('heroBadge', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
            Título Principal (Headline / H1)
          </label>
          <input
            type="text"
            value={form.heroTitle}
            onChange={(e) => handleChange('heroTitle', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface font-serif text-lg focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
            Subtítulo Persuasivo
          </label>
          <textarea
            rows={3}
            value={form.heroSubtitle}
            onChange={(e) => handleChange('heroSubtitle', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Texto do Botão de Chamada (CTA)
            </label>
            <input
              type="text"
              value={form.heroCtaText}
              onChange={(e) => handleChange('heroCtaText', e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Chamada WhatsApp (Rodapé do Catálogo)
            </label>
            <input
              type="text"
              value={form.whatsappPitch}
              onChange={(e) => handleChange('whatsappPitch', e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
            />
          </div>
        </div>
      </div>

      {/* Seção 2: Citação da Fundadora & Storytelling */}
      <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/40 space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold text-sm">
          <span className="material-symbols-outlined text-lg">format_quote</span>
          <span>Storytelling da Artesã & Filosofia</span>
        </div>

        <div>
          <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
            Frase / Citação de Destaque
          </label>
          <input
            type="text"
            value={form.storyQuote}
            onChange={(e) => handleChange('storyQuote', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface italic text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
            Nome e Título da Criadora
          </label>
          <input
            type="text"
            value={form.storyAuthor}
            onChange={(e) => handleChange('storyAuthor', e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
            Manifesto / Biografia do Ateliê
          </label>
          <textarea
            rows={3}
            value={form.storyBio}
            onChange={(e) => handleChange('storyBio', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
          />
        </div>
      </div>

      {/* Seção 3: 4 Pilares de Valor (Cards) */}
      <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/40 space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold text-sm">
          <span className="material-symbols-outlined text-lg">workspace_premium</span>
          <span>4 Pilares de Diferencial Competitivo</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {form.values.map((val, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-surface border border-outline-variant/40 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-on-surface uppercase">
                <span className="material-symbols-outlined text-primary text-base">{val.icon}</span>
                <span>Pilar {idx + 1}</span>
              </div>
              <input
                type="text"
                value={val.title}
                onChange={(e) => handleValueChange(idx, 'title', e.target.value)}
                placeholder="Título do pilar"
                className="w-full px-3 py-1.5 rounded-lg border border-outline-variant/50 text-sm font-semibold text-on-surface"
              />
              <textarea
                rows={2}
                value={val.desc}
                onChange={(e) => handleValueChange(idx, 'desc', e.target.value)}
                placeholder="Descrição resumida"
                className="w-full px-3 py-1.5 rounded-lg border border-outline-variant/50 text-xs text-on-surface-variant"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-semibold text-sm shadow-md flex items-center gap-2 transition-transform active:scale-95"
        >
          <span className="material-symbols-outlined text-base">save</span>
          <span>Salvar Alterações no Rascunho</span>
        </button>
      </div>
    </form>
  );
}

