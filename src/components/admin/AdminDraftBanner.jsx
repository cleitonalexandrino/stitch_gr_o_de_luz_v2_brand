import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCms } from '../../context/CmsContext';

export default function AdminDraftBanner() {
  const { currentUser, isDona, isAuthenticated, logout } = useAuth();
  const { previewMode, setPreviewMode, hasUnpublishedChanges, publishSite } = useCms();

  if (!isAuthenticated) return null;

  return (
    <aside aria-label="Aviso do modo administrativo" className="bg-amber-950 text-amber-100 border-b border-amber-800/80 px-4 py-2 text-xs z-50 sticky top-0 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        
        {/* Identificação e Status */}
        <div className="flex items-center gap-2 flex-wrap text-center sm:text-left">
          <span className="px-2 py-0.5 rounded bg-amber-800 text-amber-200 font-bold uppercase tracking-wider text-[10px]">
            {isDona ? 'Dona (Super Admin)' : 'Colaborador (Editor)'}
          </span>
          <span className="font-medium">
            Olá, <strong>{currentUser?.name}</strong>!
          </span>
          {hasUnpublishedChanges ? (
            <span className="inline-flex items-center gap-1 text-amber-300 font-semibold bg-amber-900/60 px-2 py-0.5 rounded">
              <span className="material-symbols-outlined text-sm text-amber-400">pending</span>
              Há alterações em RASCUNHO pendentes de publicação
            </span>
          ) : (
            <span className="text-emerald-400 font-medium hidden md:inline">
              ✓ Tudo em dia com a versão pública
            </span>
          )}
        </div>

        {/* Controles de Prévia e Publicação */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Alternador de Modo de Visualização */}
          <div className="bg-amber-900/80 rounded-lg p-0.5 flex items-center border border-amber-700">
            <button
              onClick={() => setPreviewMode('published')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition-all ${
                previewMode === 'published'
                  ? 'bg-amber-200 text-amber-950 font-bold shadow-xs'
                  : 'text-amber-300 hover:text-white'
              }`}
              title="Ver o site exatamente como os clientes estão vendo agora"
            >
              Ver Publicado
            </button>
            <button
              onClick={() => setPreviewMode('draft')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition-all ${
                previewMode === 'draft'
                  ? 'bg-amber-400 text-amber-950 font-bold shadow-xs'
                  : 'text-amber-300 hover:text-white'
              }`}
              title="Ver prévia secreta com todas as alterações do rascunho"
            >
              Prévia do Rascunho
            </button>
          </div>

          {/* Botão de Publicar no Ar (Apenas Dona) */}
          {isDona && hasUnpublishedChanges && (
            <button
              onClick={publishSite}
              className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1 shadow-sm transition-transform active:scale-95"
              title="Aprovar e publicar as alterações imediatamente no site público"
            >
              <span className="material-symbols-outlined text-sm">rocket_launch</span>
              <span>Publicar no Ar</span>
            </button>
          )}

          {/* Atalho para o Painel */}
          <Link
            to="/admin"
            className="px-2.5 py-1 rounded bg-amber-800 hover:bg-amber-700 text-white font-medium flex items-center gap-1 transition-colors"
          >
            <span className="material-symbols-outlined text-sm">dashboard</span>
            <span>Painel</span>
          </Link>

          {/* Sair */}
          <button
            onClick={logout}
            className="p-1 text-amber-400 hover:text-amber-200 transition-colors"
            title="Encerrar sessão administrativa"
          >
            <span className="material-symbols-outlined text-base">logout</span>
          </button>
        </div>

      </div>
    </aside>
  );
}

