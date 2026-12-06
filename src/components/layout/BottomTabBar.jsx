import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useCms } from '../../context/CmsContext';

export default function BottomTabBar() {
  const location = useLocation();
  const { totalItems } = useCart();
  const { cms } = useCms();

  const phone = (cms?.settings?.whatsappNumber || '5511922415893').replace(/\D/g, '');
  const artisanName = cms?.settings?.artisanName || 'Ludimilla';
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(`Olá ${artisanName}! Vim pelo site da Grão de Luz e gostaria de atendimento pelo WhatsApp.`)}`;

  const tabs = [
    { label: 'Início', path: '/', icon: 'home' },
    { label: 'Catálogo', path: '/loja', icon: 'storefront' },
    { label: 'WhatsApp', isExternal: true, href: whatsappUrl, icon: 'chat', isHighlight: true },
    { label: 'Sacola', path: '/carrinho', icon: 'shopping_bag', badge: totalItems },
    { label: 'Eventos', path: '/orcamento-eventos', icon: 'celebration' }
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#EFEBEB]/95 backdrop-blur-md border-t border-[#B3A374]/40 px-2 py-1 shadow-lg">
      <div className="flex items-center justify-around h-14">
        {tabs.map((tab, idx) => {
          if (tab.isExternal) {
            return (
              <a
                key={idx}
                href={tab.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center -mt-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-[#B3A374] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform border-2 border-white ring-2 ring-[#FFBB3E]/50">
                  <span className="material-symbols-outlined text-2xl">chat</span>
                </div>
                <span className="gdl-tracked-caps text-[9px] font-bold text-[#B3A374] mt-0.5">
                  {tab.label}
                </span>
              </a>
            );
          }

          const active = isActive(tab.path);

          return (
            <Link
              key={idx}
              to={tab.path}
              className={`flex flex-col items-center justify-center relative py-1 px-3 rounded-lg transition-colors ${
                active ? 'text-[#B3A374]' : 'text-[#66615B] hover:text-[#1A1A1A]'
              }`}
            >
              <div className="relative">
                <span className={`material-symbols-outlined text-2xl ${active ? 'fill-current' : ''}`}>
                  {tab.icon}
                </span>
                {tab.badge > 0 && (
                  <span className="absolute -top-1 -right-2 bg-[#FFBB3E] text-[#1A1A1A] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-medium tracking-tight mt-0.5 ${active ? 'font-bold' : ''}`}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
