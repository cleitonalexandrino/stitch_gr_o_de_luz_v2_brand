import React from 'react';
import { Link } from 'react-router-dom';
import { useCms } from '../../context/CmsContext';
import { useAuth } from '../../context/AuthContext';
import GraoDeLuzLogo from '../common/GraoDeLuzLogo';
import { WhatsAppIcon, InstagramIcon, TripleGoldRibbon } from '../common/BrandIcons';

export default function MainFooter() {
  const { cms } = useCms();
  const { isAuthenticated } = useAuth();
  const phone = (cms?.settings?.whatsappNumber || '5511922415893').replace(/\D/g, '');
  const artisanName = cms?.settings?.artisanName || 'Ludimilla';
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(`Olá ${artisanName}! Vim pelo site da Grão de Luz.`)}`;
  const instagramUrl = cms?.settings?.instagramUrl || 'https://www.instagram.com/grao.de_luz/';

  return (
    <footer className="bg-[#E5E0D8] text-[#2B2620] relative overflow-hidden">
      {/* Assinatura Metálica Dourada Tripla no Topo do Rodapé */}
      <TripleGoldRibbon />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 md:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-[#B3A374]/40">
          {/* Coluna 1: Marca & Interação Direta */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <GraoDeLuzLogo size="sm" />
              <div className="flex flex-col">
                <span className="font-serif font-normal text-2xl text-[#806739] leading-none">
                  Grão de Luz
                </span>
                <span className="gdl-brand-sub text-[8.5px] text-[#9A8655] font-semibold mt-1">
                  Velas Aromáticas
                </span>
              </div>
            </div>

            <p className="text-xs text-[#5E5850] leading-relaxed">
              {cms?.pitches?.storyBio || 'Ateliê botânico de velas aromáticas artesanais. Feito à mão em São Paulo Capital com blend exclusivo de ceras 100% vegetais e fragrâncias que acolhem a alma.'}
            </p>

            <div className="pt-1 space-y-2">
              <span className="text-[10px] font-bold tracking-wider uppercase text-[#806739] block">
                Clique nos ícones para interagir
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gdl-bronze-circle w-10 h-10"
                  title="Falar no WhatsApp"
                  aria-label="Falar no WhatsApp"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                </a>

                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gdl-bronze-circle w-10 h-10"
                  title="Instagram Oficial"
                  aria-label="Instagram Oficial"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>

                <span className="text-xs text-[#2B2620] font-medium pl-1">
                  {cms?.settings?.instagramUser || '@grao.de_luz'}
                </span>
              </div>
            </div>
          </div>

          {/* Coluna 2: Coleções & Rituais */}
          <div className="space-y-3">
            <h3 className="font-serif font-normal text-lg text-[#2B2620]">
              Coleções &amp; aromas
            </h3>
            <ul className="space-y-2 text-xs text-[#5E5850]">
              <li>
                <Link to="/loja" className="hover:text-[#806739] transition-colors">
                  Todas as velas
                </Link>
              </li>
              <li>
                <Link to="/produto/morango" className="hover:text-[#806739] transition-colors">
                  Pianezza Geleia de Morango
                </Link>
              </li>
              <li>
                <Link to="/produto/coracoes-rosas" className="hover:text-[#806739] transition-colors">
                  Romance Gel &amp; Corações
                </Link>
              </li>
              <li>
                <Link to="/produto/rechaud" className="hover:text-[#806739] transition-colors">
                  Mini Velas &amp; Réchaud
                </Link>
              </li>
              <li>
                <Link to="/orcamento-eventos" className="hover:text-[#806739] transition-colors">
                  Lembrancinhas de casamento
                </Link>
              </li>
              <li>
                <Link to="/rituais" className="hover:text-[#806739] transition-colors">
                  Guia de rituais botânicos
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Atendimento & Pagamento Pix */}
          <div className="space-y-3">
            <h3 className="font-serif font-normal text-lg text-[#2B2620]">
              Atendimento &amp; Pix
            </h3>
            <p className="text-xs text-[#5E5850] leading-relaxed">
              Tire dúvidas sobre aromas ou personalize sua encomenda via Pix diretamente com a fundadora.
            </p>
            <div className="space-y-2 text-xs text-[#5E5850]">
              <div className="flex items-center gap-2 text-[#2B2620]">
                <WhatsAppIcon className="w-4 h-4 text-[#806739] shrink-0" />
                <span className="font-semibold">{cms?.settings?.whatsappDisplay || '(11) 92241-5893'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base text-[#806739]">person</span>
                <span>{cms?.settings?.artisanName || 'Ludimilla Galo'} (Mestra Artesã)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base text-[#806739]">qr_code_2</span>
                <span>Chave Pix: <strong className="text-[#2B2620]">{cms?.settings?.pixKey || '(11) 92241-5893'}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base text-[#806739]">location_on</span>
                <span>{cms?.settings?.city || 'São Paulo Capital - SP'} · Envio Brasil</span>
              </div>
            </div>
          </div>

          {/* Coluna 4: Pureza Botânica & Painel */}
          <div className="space-y-3">
            <h3 className="font-serif font-normal text-lg text-[#2B2620]">
              Compromisso botânico
            </h3>
            <ul className="space-y-1.5 text-xs text-[#5E5850]">
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#806739] text-sm">check</span>
                <span>100% cera vegetal (coco, palma e arroz)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#806739] text-sm">check</span>
                <span>Pavio de puro algodão sem chumbo</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#806739] text-sm">check</span>
                <span>Zero parafina e derivados de petróleo</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#806739] text-sm">check</span>
                <span>Queima limpa e duradoura</span>
              </li>
            </ul>

            <div className="pt-3 border-t border-[#B3A374]/30">
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 text-xs text-[#5E5850] hover:text-[#806739] transition-colors py-1"
              >
                <span className="material-symbols-outlined text-sm">admin_panel_settings</span>
                <span>{isAuthenticated ? 'Abrir painel administrativo' : 'Acesso restrito do ateliê'}</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5E5850]">
          <p>
            © {new Date().getFullYear()} Grão de Luz Velas Aromáticas. Todos os direitos reservados.
          </p>
          <p className="text-[11px] text-[#806739] font-medium">
            Derramado à mão em São Paulo Capital
          </p>
        </div>
      </div>
    </footer>
  );
}
