import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useCms } from '../../context/CmsContext';
import { useAuth } from '../../context/AuthContext';
import GraoDeLuzLogo from '../common/GraoDeLuzLogo';
import { WhatsAppIcon, InstagramIcon, TripleGoldRibbon } from '../common/BrandIcons';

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
    <header className="sticky top-0 z-40 bg-[#EFEBEB]/95 backdrop-blur-md border-b border-[#B3A374]/40 transition-colors overflow-x-clip">
      {/* Assinatura Superior Oficial: Tripla Faixa Metálica Dourada (PDF 2) */}
      <TripleGoldRibbon />

      {/* Faixa Informativa de Atendimento & Frete */}
      <div className="bg-[#B3A374] text-white text-[11px] py-1.5 px-4 text-center font-body tracking-wide">
        <span className="font-medium">
          {cms?.banners?.promoBannerText || 'Frete grátis nas compras acima de R$ 99 (raio de até 3km) · Pagamento via Pix direto com a artesã'}
        </span>
      </div>

      {/* Barra Principal de Navegação */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Lado Esquerdo: Menu Mobile + Emblema Oficial & Assinatura The Seasons */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 shrink-0">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-full text-[#2B2620] hover:bg-[#B3A374]/15 transition-colors"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>

          <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <GraoDeLuzLogo size="sm" className="sm:w-12 sm:h-12" />

            <div className="flex flex-col shrink-0">
              <span className="font-serif font-normal text-lg sm:text-[26px] text-[#806739] leading-none whitespace-nowrap group-hover:text-[#2B2620] transition-colors">
                Grão de Luz
              </span>
              <span className="gdl-brand-sub text-[7.5px] sm:text-[9.5px] text-[#9A8655] font-semibold mt-1 whitespace-nowrap">
                Velas Aromáticas
              </span>
            </div>
          </Link>
        </div>

        {/* Centro: Navegação Editorial Limpa */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 min-w-0" aria-label="Navegação principal">
          {navLinks.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-2.5 lg:px-3.5 py-2 text-[13px] whitespace-nowrap transition-colors ${
                  active
                    ? 'text-[#2B2620] font-semibold'
                    : 'text-[#5E5850] hover:text-[#2B2620] font-normal'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span className="absolute left-3 right-3 -bottom-0.5 h-[2px] bg-[#806739] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Lado Direito: Círculos Bronze-Ouro Oficiais (WhatsApp & Instagram) + Sacola + Admin */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gdl-bronze-circle w-9 h-9 sm:w-10 sm:h-10"
            title="Conversar no WhatsApp da artesã"
            aria-label="Conversar no WhatsApp da artesã"
          >
            <WhatsAppIcon className="w-4 h-4 sm:w-[19px] sm:h-[19px]" />
          </a>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex gdl-bronze-circle w-10 h-10"
            title="Instagram oficial Grão de Luz"
            aria-label="Instagram oficial Grão de Luz"
          >
            <InstagramIcon className="w-[18px] h-[18px]" />
          </a>

          <Link
            to="/carrinho"
            className="relative p-2 rounded-full text-[#2B2620] hover:bg-[#B3A374]/15 transition-colors"
            aria-label="Abrir sacola de compras"
            title="Sacola de compras"
          >
            <span className="material-symbols-outlined text-[23px]">shopping_bag</span>
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#FFBB3E] text-[#2B2620] text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                {totalItems}
              </span>
            )}
          </Link>

          <Link
            to="/admin"
            className={`hidden sm:inline-flex p-2 rounded-full transition-colors items-center justify-center ${
              isAuthenticated
                ? 'bg-[#806739] text-white ring-2 ring-[#FFBB3E]'
                : 'text-[#5E5850] hover:text-[#806739] hover:bg-[#B3A374]/15'
            }`}
            title={isAuthenticated ? `Painel ativo (${isDona ? 'Dona' : 'Equipe'})` : 'Acesso restrito do ateliê'}
            aria-label="Painel administrativo"
          >
            <span className="material-symbols-outlined text-[20px]">
              {isAuthenticated ? 'admin_panel_settings' : 'lock'}
            </span>
          </Link>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#EFEBEB] border-t border-[#B3A374]/30 px-5 py-5 space-y-4">
          <div className="flex flex-col divide-y divide-[#B3A374]/20">
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-3 text-sm flex items-center justify-between ${
                  isActive(item.path)
                    ? 'text-[#2B2620] font-semibold'
                    : 'text-[#5E5850]'
                }`}
              >
                <span>{item.label}</span>
                <span className="material-symbols-outlined text-base text-[#806739]">chevron_right</span>
              </Link>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gdl-bronze-circle w-11 h-11"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gdl-bronze-circle w-11 h-11"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
          </div>
          <p className="text-center text-[10px] tracking-widest uppercase text-[#806739] font-semibold">
            Clique nos ícones para interagir
          </p>
        </div>
      )}
    </header>
  );
}
