import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCms } from '../../context/CmsContext';
import GraoDeLuzLogo from '../../components/common/GraoDeLuzLogo';

export default function AdminLayout({ activeTab, setActiveTab, children }) {
  const { currentUser, isDona, logout } = useAuth();
  const { previewMode, setPreviewMode, hasUnpublishedChanges, publishSite, discardDraft } = useCms();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { id: 'carousel', label: 'Carrossel de Velas (Hero)', icon: 'view_carousel' },
    { id: 'pitches', label: 'Pitches & Textos', icon: 'auto_stories' },
    { id: 'banners', label: 'Banners & Imagens', icon: 'collections' },
    { id: 'products', label: 'Catálogo de Velas', icon: 'inventory_2' },
    { id: 'faq', label: 'Perguntas Frequentes (FAQ)', icon: 'quiz' },
    { id: 'settings', label: 'WhatsApp & Chave Pix', icon: 'contact_phone' },
    { id: 'team', label: 'Equipe & Permissões', icon: 'group', requiresDona: true }
  ];

  return (
    <div className="min-h-screen bg-surface flex flex-col md:flex-row">
      
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-72 bg-surface-container border-r border-outline-variant/40 shrink-0">
        {/* Topo da Sidebar com Logo */}
        <div className="p-6 border-b border-outline-variant/30 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <GraoDeLuzLogo size="sm" />
            <div>
              <span className="font-serif text-lg font-bold text-on-surface block leading-tight">
                Grão de Luz
              </span>
              <span className="text-[10px] text-primary uppercase tracking-widest font-semibold">
                Painel do Ateliê
              </span>
            </div>
          </Link>
        </div>

        {/* Perfil do Usuário Logado */}
        <div className="p-4 mx-4 my-4 rounded-2xl bg-surface-container-low border border-outline-variant/40 flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
            isDona ? 'bg-amber-800 text-amber-100' : 'bg-surface-container-highest text-on-surface'
          }`}>
            {currentUser?.name?.charAt(0) || 'U'}
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-xs font-bold text-on-surface truncate block">
              {currentUser?.name}
            </span>
            <span className="text-[10px] text-primary uppercase font-bold tracking-wider">
              {isDona ? 'Dona (Super Admin)' : 'Editor (Rascunhos)'}
            </span>
          </div>
        </div>

        {/* Navegação de Abas */}
        <nav className="flex-1 px-4 space-y-1.5">
          {navItems.map((item) => {
            if (item.requiresDona && !isDona) return null;
            const active = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  active
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                }`}
              >
                <span className="material-symbols-outlined text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Rodapé da Sidebar */}
        <div className="p-4 border-t border-outline-variant/30 space-y-2">
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-surface text-on-surface hover:bg-surface-container-high text-xs font-medium border border-outline-variant/40 transition-colors"
          >
            <span className="material-symbols-outlined text-base">storefront</span>
            <span>Ver Loja ao Vivo</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-rose-600 hover:bg-rose-50 text-xs font-medium transition-colors"
          >
            <span className="material-symbols-outlined text-base">logout</span>
            <span>Sair do Painel</span>
          </button>
        </div>
      </aside>

      {/* Menu Gaveta Mobile */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 md:hidden flex">
          <div className="w-72 bg-surface-container h-full p-6 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-xl">spa</span>
                  </div>
                  <span className="font-serif font-bold text-on-surface">Grão de Luz</span>
                </div>
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-high"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <nav className="mt-6 space-y-1">
                {navItems.map((item) => {
                  if (item.requiresDona && !isDona) return null;
                  const active = activeTab === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileSidebarOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold ${
                        active
                          ? 'bg-primary text-on-primary'
                          : 'text-on-surface hover:bg-surface-container-high'
                      }`}
                    >
                      <span className="material-symbols-outlined text-lg">{item.icon}</span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-2 pt-4 border-t border-outline-variant/30">
              <Link
                to="/"
                onClick={() => setMobileSidebarOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-surface text-on-surface text-xs font-medium"
              >
                <span className="material-symbols-outlined text-base">storefront</span>
                <span>Ir para a Loja</span>
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-rose-600 text-xs font-medium"
              >
                <span className="material-symbols-outlined text-base">logout</span>
                <span>Sair</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Conteúdo Principal + Top Bar */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Barra Superior de Ações */}
        <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-outline-variant/40 px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="md:hidden p-2 rounded-xl text-on-surface hover:bg-surface-container"
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-on-surface">
                {navItems.find(i => i.id === activeTab)?.label || 'Painel de Gestão'}
              </span>
              <span className="text-[10px] text-on-surface-variant hidden sm:inline">
                Ambiente de Edição Seguro do Ateliê
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Indicador de Rascunho / Publicado */}
            {hasUnpublishedChanges ? (
              <span className="text-[10px] sm:text-xs font-semibold px-2 sm:px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                <span>Rascunho não publicado</span>
              </span>
            ) : (
              <span className="text-[10px] sm:text-xs font-semibold px-2 sm:px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 hidden sm:flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">check_circle</span>
                <span>Sincronizado no ar</span>
              </span>
            )}

            {/* Botão de Publicar no Ar (Apenas Dona) */}
            {isDona && hasUnpublishedChanges && (
              <button
                onClick={publishSite}
                className="px-3 sm:px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5 transition-transform active:scale-95 animate-pulse"
                title="Publicar rascunho imediatamente no site público"
              >
                <span className="material-symbols-outlined text-base">rocket_launch</span>
                <span>Publicar no Ar</span>
              </button>
            )}

            {/* Descartar Rascunho */}
            {hasUnpublishedChanges && (
              <button
                onClick={() => {
                  if (window.confirm('Descartar todas as alterações salvas em rascunho e voltar ao que está no ar?')) {
                    discardDraft();
                  }
                }}
                className="p-2 rounded-xl text-on-surface-variant hover:text-rose-600 hover:bg-rose-50 text-xs transition-colors"
                title="Descartar rascunho"
              >
                <span className="material-symbols-outlined text-base">undo</span>
              </button>
            )}
          </div>
        </header>

        {/* Área de Visualização da Aba */}
        <div className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {children}
        </div>

      </main>

    </div>
  );
}

