import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import screens from '../screensMetadata.json';
import { useAuth } from '../context/AuthContext';

export default function ScreenNavModal() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return null;
  }

  // Group screens by category
  const categories = screens.reduce((acc, screen) => {
    acc[screen.category] = acc[screen.category] || [];
    acc[screen.category].push(screen);
    return acc;
  }, {});

  return (
    <>
      {/* Floating Action Button */}
      <aside aria-label="Navegador de Telas do Projeto" className="fixed bottom-4 right-4 z-[9999]">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary text-on-primary shadow-xl hover:bg-primary-container transition-all hover:scale-105 active:scale-95 border border-primary-container/40"
          title="Ver todas as 17 telas exportadas do Stitch"
        >
          <span className="material-symbols-outlined text-[20px]">
            {isOpen ? 'close' : 'explore'}
          </span>
          <span className="font-label-sm font-semibold tracking-wide">
            {isOpen ? 'Fechar Menu' : 'Telas Stitch (17)'}
          </span>
        </button>
      </aside>

      {/* Modal / Drawer Overlay */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="stitchModalTitle"
          className="fixed inset-0 z-[9998] bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-full sm:max-w-xl max-h-[85vh] bg-surface rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-outline-variant/30"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-outline-variant/30 flex items-center justify-between bg-surface-container-low">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[22px]">auto_stories</span>
                </div>
                <div>
                  <h3 id="stitchModalTitle" className="font-headline-sm text-[18px] text-on-surface font-semibold">
                    Mapa de Telas Stitch
                  </h3>
                  <p className="font-body-sm text-xs text-on-surface-variant">
                    Grão de Luz E-Commerce • 17 telas integradas
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {/* Screens List */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
              {Object.entries(categories).map(([category, items]) => (
                <div key={category} className="space-y-2">
                  <div className="font-label-sm text-xs font-bold text-primary uppercase tracking-wider px-1">
                    {category}
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {items.map((screen) => {
                      const isActive = location.pathname === screen.route;
                      return (
                        <Link
                          key={screen.route}
                          to={screen.route}
                          onClick={() => setIsOpen(false)}
                          className={`flex items-center justify-between p-3 rounded-xl transition-all ${
                            isActive
                              ? 'bg-primary text-on-primary font-semibold shadow-sm'
                              : 'bg-surface-container-low hover:bg-surface-container text-on-surface'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="material-symbols-outlined text-[18px] opacity-75">
                              {isActive ? 'radio_button_checked' : 'arrow_right'}
                            </span>
                            <div className="truncate">
                              <div className="text-sm truncate">{screen.title}</div>
                              <div
                                className={`text-[11px] font-mono truncate ${
                                  isActive ? 'text-on-primary/80' : 'text-on-surface-variant'
                                }`}
                              >
                                {screen.route}
                              </div>
                            </div>
                          </div>
                          {isActive && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20 font-bold uppercase tracking-wider">
                              Atual
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="p-3 bg-surface-container border-t border-outline-variant/20 text-center font-body-sm text-[12px] text-on-surface-variant">
              Clique em qualquer tela para navegar instantaneamente
            </div>
          </div>
        </div>
      )}
    </>
  );
}

