import React, { useState } from 'react';
import { useCms } from '../../../context/CmsContext';

export default function SettingsTab() {
  const { draftData, updateSettings } = useCms();

  const [form, setForm] = useState(() => ({
    whatsappNumber: draftData.settings?.whatsappNumber || '5511922415893',
    whatsappDisplay: draftData.settings?.whatsappDisplay || '(11) 92241-5893',
    artisanName: draftData.settings?.artisanName || 'Ludimilla Galo',
    artisanRole: draftData.settings?.artisanRole || 'Mestra Artesã & Proprietária',
    instagramUser: draftData.settings?.instagramUser || '@grao.de_luz',
    instagramUrl: draftData.settings?.instagramUrl || 'https://www.instagram.com/grao.de_luz/',
    pixKey: draftData.settings?.pixKey || '(11) 92241-5893',
    pixKeyType: draftData.settings?.pixKeyType || 'TELEFONE',
    pixBeneficiary: draftData.settings?.pixBeneficiary || 'Ludimilla Galo / Ateliê Grão de Luz',
    city: draftData.settings?.city || 'São Paulo Capital - SP'
  }));

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline-variant/30">
        <div>
          <h2 className="font-serif text-2xl font-bold text-on-surface">
            Configurações de Contato & Pagamento Pix
          </h2>
          <p className="text-xs text-on-surface-variant">
            Defina o número do WhatsApp da artesã que receberá as encomendas dos clientes e a chave Pix oficial do ateliê.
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

      {/* Configuração do WhatsApp da Artesã */}
      <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/40 space-y-4">
        <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
          <span className="material-symbols-outlined text-lg">chat</span>
          <span>WhatsApp Principal de Vendas</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Número Internacional WhatsApp (DDI + DDD + Número)
            </label>
            <input
              type="text"
              value={form.whatsappNumber}
              onChange={(e) => handleChange('whatsappNumber', e.target.value.replace(/\D/g, ''))}
              placeholder="5531998765432"
              className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm font-mono focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
            />
            <span className="text-[10px] text-on-surface-variant mt-1 block">
              Apenas números com DDI do Brasil (ex: 5531998765432)
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Formatação Visível para o Cliente
            </label>
            <input
              type="text"
              value={form.whatsappDisplay}
              onChange={(e) => handleChange('whatsappDisplay', e.target.value)}
              placeholder="(31) 99876-5432"
              className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Nome da Artesã / Responsável
            </label>
            <input
              type="text"
              value={form.artisanName}
              onChange={(e) => handleChange('artisanName', e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Cargo / Apresentação
            </label>
            <input
              type="text"
              value={form.artisanRole}
              onChange={(e) => handleChange('artisanRole', e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm"
            />
          </div>
        </div>
      </div>

      {/* Dados Oficiais do Pix */}
      <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/40 space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold text-sm">
          <span className="material-symbols-outlined text-lg">qr_code_2</span>
          <span>Dados Oficiais do Pix para Recebimento</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Chave Pix
            </label>
            <input
              type="text"
              value={form.pixKey}
              onChange={(e) => handleChange('pixKey', e.target.value)}
              placeholder="contato@ateliegraodeluz.com.br"
              className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm font-mono focus:ring-2 focus:ring-primary/40 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Tipo de Chave
            </label>
            <select
              value={form.pixKeyType}
              onChange={(e) => handleChange('pixKeyType', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm"
            >
              <option value="EMAIL">E-mail</option>
              <option value="CNPJ">CNPJ</option>
              <option value="TELEFONE">Telefone</option>
              <option value="ALEATORIA">Chave Aleatória (EVP)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Nome do Titular / Razão Social
            </label>
            <input
              type="text"
              value={form.pixBeneficiary}
              onChange={(e) => handleChange('pixBeneficiary', e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Cidade / Estado de Registro
            </label>
            <input
              type="text"
              value={form.city}
              onChange={(e) => handleChange('city', e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm"
            />
          </div>
        </div>
      </div>

      {/* Redes Sociais */}
      <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/40 space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold text-sm">
          <span className="material-symbols-outlined text-lg">camera</span>
          <span>Instagram do Ateliê</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Usuário do Instagram
            </label>
            <input
              type="text"
              value={form.instagramUser}
              onChange={(e) => handleChange('instagramUser', e.target.value)}
              placeholder="@ateliegraodeluz"
              className="w-full px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-on-surface uppercase tracking-wider mb-1">
              Link Completo
            </label>
            <input
              type="text"
              value={form.instagramUrl}
              onChange={(e) => handleChange('instagramUrl', e.target.value)}
              placeholder="https://instagram.com/ateliegraodeluz"
              className="w-full px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface text-sm"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-semibold text-sm shadow-md flex items-center gap-2 transition-transform active:scale-95"
        >
          <span className="material-symbols-outlined text-base">save</span>
          <span>Salvar Alterações de Contato</span>
        </button>
      </div>
    </form>
  );
}

