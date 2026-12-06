import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useCms } from '../../context/CmsContext';
import { useAuth } from '../../context/AuthContext';
import GraoDeLuzLogo from '../common/GraoDeLuzLogo';

export default function Navbar() {
  const { totalItems } = useCart();
  const { cms } = useCms();
  const { isAuthenticated, isDona } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const phone = (cms?.settings?.whatsappNumber || '5511922415893').replace(/\D/g, '');
  const artisanName = cms?.settings?.artisanName || 'Ludimilla';
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(`Olá ${artisanName}! Vim pelo site da Grão de Luz e gostaria de atendimento sobre as velas.`)}`;
  const instagramUrl = cms?.settings?.instagramUrl || 'https://www.instagram.com/grao.de_luz/';

  const navLinks = [
    { label: 'Início', path: '/' },
    { label: 'Coleções', path: '/loja' },
    { label: 'Rituais & Aromas', path: '/rituais' },
    { label: 'Lembrancinhas & Noivas', path: '/orcamento-eventos' },
    { label: 'Meus Pedidos', path: '/meus-pedidos' }
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 bg-[#EFEBEB]/95 backdrop-blur-md border-b border-[#B3A374]/30 transition-all">
      
      {/* Faixa de Aviso Superior com Auréola Dourada Suave */}
      <div className="bg-[#B3A374] text-[#FFFFFF] text-xs py-1.5 px-4 text-center font-body tracking-wider flex items-center justify-center gap-2 shadow-xs">
        <span className="material-symbols-outlined text-sm text-[#FFBB3E]">spa</span>
        <span className="gdl-tracked-caps text-[11px] font-semibold">
          {cms?.banners?.promoBannerText || 'FRETE GRÁTIS NAS COMPRAS ACIMA DE R$ 99 PARA RAIO DE ATÉ 3KM • PAGAMENTO VIA PIX COM ATENDIMENTO HUMANIZADO'}
        </span>
      </div>

      {/* Barra Principal de Navegação */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-3">
        
        {/* Lado Esquerdo: Mobile Hamburguer + Emblema Botânico & Tipografia The Seasons */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full text-[#1A1A1A] hover:bg-[#B3A374]/10 transition-colors"
            aria-label="Abrir menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>

          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
            {/* Emblema Oficial com Iluminação Radiante e Moldura Circular */}
            <GraoDeLuzLogo size="md" />

            <div className="flex flex-col shrink-0">
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1A1A1A] leading-tight whitespace-nowrap group-hover:text-[#B3A374] transition-colors">
                Grão de Luz
              </span>
              <span className="gdl-tracked-caps text-[9px] sm:text-[10px] text-[#B3A374] font-semibold mt-0.5 whitespace-nowrap">
                Velas Aromáticas
              </span>
            </div>
          </Link>
        </div>

        {/* Centro: Links de Navegação */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 min-w-0">
          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-2.5 lg:px-3 py-1.5 rounded-lg text-[11px] lg:text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
                isActive(item.path)
                  ? 'text-[#1A1A1A] bg-[#B3A374]/20 border border-[#B3A374]/40 font-bold shadow-xs'
                  : 'text-[#1A1A1A]/80 hover:text-[#B3A374] hover:bg-[#B3A374]/10'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Lado Direito: Cartão Digital com Badges Redondos Dourados */}
        <div className="flex items-center gap-2 shrink-0">
          
          {/* Microcopy orientativa discreta apenas em telas bem largas */}
          <span className="hidden 2xl:inline-block gdl-tracked-caps text-[9px] text-[#66615B] font-medium pr-1 whitespace-nowrap">
            Clique para interagir
          </span>

          {/* Badge Redondo Dourado WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gdl-action-circle"
            title="Falar no WhatsApp da Artesã"
          >
            <span className="material-symbols-outlined text-xl">chat</span>
          </a>

          {/* Badge Redondo Dourado Instagram */}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex gdl-action-circle bg-[#B3A374]/80 hover:bg-[#B3A374]"
            title="Instagram Oficial Grão de Luz"
          >
            <span className="material-symbols-outlined text-xl">photo_camera</span>
          </a>

          {/* Sacola de Compras com Contador */}
          <Link
            to="/carrinho"
            className="relative p-2.5 rounded-full text-[#1A1A1A] hover:bg-[#B3A374]/15 transition-colors border border-transparent hover:border-[#B3A374]/40"
            aria-label="Abrir sacola de compras"
          >
            <span className="material-symbols-outlined text-2xl">shopping_bag</span>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#FFBB3E] text-[#1A1A1A] text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Acesso Painel da Dona */}
          <Link
            to="/admin"
            className={`p-2 rounded-full transition-colors flex items-center justify-center ${
              isAuthenticated
                ? 'bg-[#B3A374] text-white ring-2 ring-[#FFBB3E]'
                : 'text-[#66615B] hover:text-[#B3A374] hover:bg-[#B3A374]/15'
            }`}
            title={isAuthenticated ? `Logada como ${isDona ? 'Dona' : 'Equipe'}` : 'Acesso Restrito do Ateliê'}
          >
            <span className="material-symbols-outlined text-xl">
              {isAuthenticated ? 'admin_panel_settings' : 'lock'}
            </span>
          </Link>
        </div>
      </div>

      {/* Menu Gaveta Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#EFEBEB] border-b border-[#B3A374]/40 px-5 py-5 space-y-4">
          <div className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3.5 py-3 rounded-xl text-sm font-semibold tracking-wide flex items-center justify-between ${
                  isActive(item.path)
                    ? 'text-[#1A1A1A] bg-[#B3A374]/20 font-bold border border-[#B3A374]/30'
                    : 'text-[#1A1A1A] hover:bg-[#B3A374]/10'
                }`}
              >
                <span>{item.label}</span>
                <span className="material-symbols-outlined text-sm text-[#B3A374]">chevron_right</span>
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-[#B3A374]/30 flex flex-col gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#B3A374] text-white font-semibold text-xs shadow-md tracking-wider uppercase"
            >
              <span className="material-symbols-outlined text-base">chat</span>
              <span>Falar no WhatsApp da Artesã</span>
            </a>

            <div className="text-center pt-1">
              <span className="gdl-tracked-caps text-[9px] text-[#66615B]">
                CLIQUE NOS ÍCONES PARA INTERAGIR
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
