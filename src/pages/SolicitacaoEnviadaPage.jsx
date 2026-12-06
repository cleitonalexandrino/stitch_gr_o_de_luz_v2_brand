import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import MainFooter from '../components/layout/MainFooter';
import { useCms } from '../context/CmsContext';

export default function SolicitacaoEnviadaPage() {
  const navigate = useNavigate();
  const { cms } = useCms();

  const phone = (cms?.settings?.whatsappNumber || '5511922415893').replace(/\D/g, '');
  const artisanName = cms?.settings?.artisanName || 'Ludimilla';
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(`Olá ${artisanName}! Enviei meu pedido de orçamento para casamento/evento pelo site e gostaria de conversar.`)}`;

  return (
    <div className="bg-surface text-on-surface flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full text-center space-y-8">
        
        {/* Ícone de Sucesso */}
        <div className="relative inline-flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shadow-md">
            <span className="material-symbols-outlined text-4xl">check_circle</span>
          </div>
        </div>

        {/* Título & Mensagem */}
        <div className="space-y-3">
          <span className="text-xs uppercase font-bold tracking-widest text-primary block">
            Ateliê Grão de Luz • Noivas &amp; Eventos
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-on-surface">
            Seu Sonho Já Está em Nossas Mãos!
          </h1>
          <p className="text-sm text-on-surface-variant max-w-lg mx-auto leading-relaxed">
            Recebemos a sua solicitação com muito carinho. Nossa fundadora e artesã Ludimilla já começou a desenhar a proposta ideal para o seu momento especial.
          </p>
        </div>

        {/* Próximos Passos */}
        <div className="p-6 rounded-3xl bg-surface-container-low border border-outline-variant/40 text-left space-y-4">
          <h3 className="font-serif font-bold text-base text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">timeline</span>
            <span>Como Acontece a Partir de Agora:</span>
          </h3>
          
          <div className="space-y-3 text-xs text-on-surface-variant">
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                1
              </span>
              <div>
                <strong className="text-on-surface block">Atendimento Humanizado no WhatsApp</strong>
                <span>Entraremos em contato para confirmar aromas, cores da fita e texto da tag.</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                2
              </span>
              <div>
                <strong className="text-on-surface block">Foto de Prévia &amp; Amostra</strong>
                <span>Você receberá fotos reais da sua vela montada antes do lote completo ser derramado.</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                3
              </span>
              <div>
                <strong className="text-on-surface block">Envio Protegido para Todo o Brasil</strong>
                <span>Embalagem reforçada anti-quebra com código de rastreamento para você acompanhar.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Botão de Contato Imediato */}
        <div className="space-y-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-md transition-all"
          >
            <span className="material-symbols-outlined text-xl">chat</span>
            <span>Falar com a Artesã no WhatsApp Agora</span>
          </a>

          <div>
            <Link
              to="/loja"
              className="text-xs text-primary hover:underline font-semibold inline-flex items-center gap-1"
            >
              <span>Voltar para o Catálogo de Velas</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>

      </main>

      <MainFooter />
    </div>
  );
}
