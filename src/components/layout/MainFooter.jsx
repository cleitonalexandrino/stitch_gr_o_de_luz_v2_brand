import React from 'react';
import { Link } from 'react-router-dom';
import { useCms } from '../../context/CmsContext';
import { useAuth } from '../../context/AuthContext';
import GraoDeLuzLogo from '../common/GraoDeLuzLogo';

export default function MainFooter() {
  const { cms } = useCms();
  const { isAuthenticated } = useAuth();
  const phone = (cms?.settings?.whatsappNumber || '5511922415893').replace(/\D/g, '');
  const artisanName = cms?.settings?.artisanName || 'Ludimilla';
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(`Olá ${artisanName}! Vim pelo site da Grão de Luz.`)}`;
  const instagramUrl = cms?.settings?.instagramUrl || 'https://www.instagram.com/grao.de_luz/';

  return (
    <footer className="bg-[#E5DFD9] border-t border-[#B3A374]/40 pt-16 pb-24 md:pb-16 text-[#1A1A1A] relative overflow-hidden">
      
      {/* Halo de Luz Ambiente de Fundo */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#FFBB3E]/10 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Grid de 4 Colunas com Moldura Fina Inspirada em Papel Timbrado */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-[#B3A374]/30">
          
          {/* Coluna 1: O Ateliê & Cartão Digital de Interação */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <GraoDeLuzLogo size="sm" />
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-[#1A1A1A]">
                  Grão de Luz
                </span>
                <span className="gdl-tracked-caps text-[9px] text-[#B3A374] font-semibold">
                  Velas Aromáticas
                </span>
              </div>
            </div>

            <p className="text-xs text-[#59534E] leading-relaxed">
              {cms?.pitches?.storyBio || 'Ateliê botânico de velas aromáticas artesanais. Feito à mão em São Paulo Capital com blend exclusivo de ceras 100% vegetais e fragrâncias que acolhem a alma.'}
            </p>

            {/* Badges de Ação Redondos (Cartão Digital) */}
            <div className="pt-2">
              <span className="gdl-tracked-caps text-[9px] text-[#66615B] font-semibold block mb-2">
                Clique nos ícones para interagir:
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gdl-action-circle"
                  title="Falar no WhatsApp"
                >
                  <span className="material-symbols-outlined text-xl">chat</span>
                </a>

                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gdl-action-circle bg-[#B3A374]/80 hover:bg-[#B3A374]"
                  title="Instagram Oficial"
                >
                  <span className="material-symbols-outlined text-xl">photo_camera</span>
                </a>

                <span className="text-xs text-[#1A1A1A] font-semibold pl-1">
                  {cms?.settings?.instagramUser || '@ateliegraodeluz'}
                </span>
              </div>
            </div>
          </div>

          {/* Coluna 2: Coleções & Rituais */}
          <div className="space-y-3">
            <h4 className="gdl-tracked-caps text-xs font-bold text-[#B3A374] tracking-widest">
              Coleções &amp; Aromas
            </h4>
            <ul className="space-y-2 text-xs text-[#59534E]">
              <li>
                <Link to="/loja" className="hover:text-[#B3A374] transition-colors">
                  Todas as Velas
                </Link>
              </li>
              <li>
                <Link to="/produto/morango" className="hover:text-[#B3A374] transition-colors">
                  Pianezza Geleia de Morango
                </Link>
              </li>
              <li>
                <Link to="/produto/coracoes-rosas" className="hover:text-[#B3A374] transition-colors">
                  Romance Gel &amp; Corações
                </Link>
              </li>
              <li>
                <Link to="/produto/rechaud" className="hover:text-[#B3A374] transition-colors">
                  Mini Velas &amp; Rechaud
                </Link>
              </li>
              <li>
                <Link to="/orcamento-eventos" className="hover:text-[#B3A374] transition-colors">
                  Lembrancinhas de Casamento
                </Link>
              </li>
              <li>
                <Link to="/rituais" className="hover:text-[#B3A374] transition-colors">
                  Guia de Rituais Botânicos
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Atendimento & Pagamento Pix */}
          <div className="space-y-3">
            <h4 className="gdl-tracked-caps text-xs font-bold text-[#B3A374] tracking-widest">
              Atendimento Humanizado
            </h4>
            <p className="text-xs text-[#59534E]">
              Tire dúvidas de aromas ou personalize sua encomenda via Pix diretamente com a fundadora.
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#1A1A1A]">
                <span className="material-symbols-outlined text-[#B3A374] text-base">chat</span>
                <span className="font-semibold">{cms?.settings?.whatsappDisplay || '(11) 92241-5893'}</span>
              </div>
              <div className="flex items-center gap-2 text-[#59534E]">
                <span className="material-symbols-outlined text-base">person</span>
                <span>{cms?.settings?.artisanName || 'Ludimilla Galo'} (Mestra Artesã)</span>
              </div>
              <div className="flex items-center gap-2 text-[#59534E]">
                <span className="material-symbols-outlined text-base">qr_code_2</span>
                <span>Chave Pix: <strong className="text-[#1A1A1A]">{cms?.settings?.pixKey || '(11) 92241-5893'}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-[#59534E]">
                <span className="material-symbols-outlined text-base">location_on</span>
                <span>{cms?.settings?.city || 'São Paulo Capital - SP'} (Envio Seguro Brasil)</span>
              </div>
            </div>
          </div>

          {/* Coluna 4: Compromisso com a Pureza & Painel */}
          <div className="space-y-3">
            <h4 className="gdl-tracked-caps text-xs font-bold text-[#B3A374] tracking-widest">
              Compromisso Botânico
            </h4>
            <ul className="space-y-1.5 text-xs text-[#59534E]">
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#B3A374] text-sm">check_circle</span>
                <span>100% Cera Vegetal (Coco, Palma e Arroz)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#B3A374] text-sm">check_circle</span>
                <span>Pavio puro algodão livre de chumbo</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#B3A374] text-sm">check_circle</span>
                <span>Zero parafina e derivados de petróleo</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#B3A374] text-sm">check_circle</span>
                <span>Queima limpa e sem fuligem preta</span>
              </li>
            </ul>

            <div className="pt-3 border-t border-[#B3A374]/30">
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 text-xs text-[#59534E] hover:text-[#B3A374] transition-colors py-1 px-2.5 rounded-lg hover:bg-[#B3A374]/15"
              >
                <span className="material-symbols-outlined text-sm">admin_panel_settings</span>
                <span>{isAuthenticated ? 'Abrir Painel Administrativo' : 'Acesso Restrito do Ateliê'}</span>
              </Link>
            </div>
          </div>

        </div>

        {/* Linha Inferior com Linha Dourada e Direitos */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#66615B]">
          <div>
            © {new Date().getFullYear()} Grão de Luz Velas Aromáticas. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-2">
            <span className="gdl-tracked-caps text-[10px]">Derramado à mão em São Paulo Capital</span>
            <span className="material-symbols-outlined text-[#FFBB3E] text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
              local_fire_department
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
