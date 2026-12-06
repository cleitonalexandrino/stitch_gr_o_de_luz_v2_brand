import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import MainFooter from '../components/layout/MainFooter';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useCms } from '../context/CmsContext';

export default function PedidoConfirmadoPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const { orders, shippingAddress } = useCart();
  const { cms } = useCms();

  const currentOrder = orders[0] || {
    id: 'GL-8429',
    date: new Date().toLocaleDateString('pt-BR'),
    status: 'Em Feitio & Cura Artesanal',
    trackingCode: 'GL-BR-9283741',
    total: 112.31,
    itemsCount: 2,
    deliveryEstimate: '5 a 8 dias úteis',
    paymentMethod: 'Pix Confirmado',
  };

  const [copied, setCopied] = useState(false);

  const handleCopyTracking = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentOrder.trackingCode);
      setCopied(true);
      toast.show('Código de rastreamento copiado com sucesso!', 'success');
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const phone = (cms?.settings?.whatsappNumber || '5531998765432').replace(/\D/g, '');
  const artisanName = cms?.settings?.artisanName || 'Ludimilla';
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(`Olá ${artisanName}! Meu pedido é o *${currentOrder.id}* e gostaria de acompanhar o envio.`)}`;

  return (
    <div className="bg-[#EFEBEB] text-[#1A1A1A] flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 w-full text-center space-y-8">
        
        {/* Selo Botânico Dourado com Halo de Luz */}
        <div className="relative inline-flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-[#B3A374]/20 border-2 border-[#B3A374] flex items-center justify-center shadow-lg relative">
            <span className="material-symbols-outlined text-4xl text-[#B3A374]" style={{ fontVariationSettings: "'FILL' 1" }}>
              spa
            </span>
            <span className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#B3A374] text-white flex items-center justify-center shadow-md">
              <span className="material-symbols-outlined text-base">check</span>
            </span>
          </div>
          <div className="absolute inset-0 rounded-full bg-[#FFBB3E]/30 blur-xl -z-10"></div>
        </div>

        {/* Título & Mensagem */}
        <div className="space-y-3">
          <span className="gdl-tracked-caps text-xs font-bold text-[#B3A374] block">
            Ateliê Botânico Grão de Luz
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A1A1A]">
            Seu Pedido Foi Confirmado com Amor!
          </h1>
          <p className="text-sm sm:text-base text-[#59534E] max-w-lg mx-auto leading-relaxed">
            Gratidão por escolher o ateliê! Cada vela será derramada à mão com intenção de paz e afeto para iluminar o seu lar.
          </p>
        </div>

        {/* Card de Informações do Pedido */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#FBF9F9] border border-[#B3A374]/50 shadow-sm text-left space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#B3A374]/20">
            <div>
              <span className="text-[11px] text-[#66615B] block uppercase tracking-wider font-semibold">Identificador do Pedido</span>
              <span className="font-serif text-2xl font-bold text-[#1A1A1A]">{currentOrder.id}</span>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-[11px] text-[#66615B] block uppercase tracking-wider font-semibold">Previsão de Envio</span>
              <span className="text-sm font-bold text-[#B3A374]">{currentOrder.deliveryEstimate}</span>
            </div>
          </div>

          {/* Timeline do Feitio */}
          <div className="space-y-3">
            <span className="gdl-tracked-caps text-xs font-bold text-[#B3A374] block">
              Jornada do Feitio Artesanal:
            </span>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-[#EFEBEB] border border-[#B3A374]/30 space-y-1">
                <span className="font-bold text-[#1A1A1A] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-[#B3A374]">check_circle</span>
                  <span>1. Pagamento Confirmado</span>
                </span>
                <span className="text-[11px] text-[#59534E] block">Pedido registrado na bancada da artesã.</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#B3A374]/15 border border-[#B3A374] space-y-1">
                <span className="font-bold text-[#1A1A1A] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-[#FFBB3E]" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                  <span>2. Feitio &amp; Cura</span>
                </span>
                <span className="text-[11px] text-[#59534E] block">Derramamento manual da cera e maturação dos aromas.</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#EFEBEB] border border-[#B3A374]/30 space-y-1">
                <span className="font-bold text-[#66615B] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm">local_shipping</span>
                  <span>3. Envio Protegido</span>
                </span>
                <span className="text-[11px] text-[#59534E] block">Embalagem anti-quebra com código de rastreio.</span>
              </div>
            </div>
          </div>

          {/* Rastreamento */}
          <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#EFEBEB]">
            <div>
              <span className="text-[11px] text-[#66615B] block font-semibold uppercase">Código de Acompanhamento</span>
              <span className="font-mono text-base font-bold text-[#1A1A1A]">{currentOrder.trackingCode}</span>
            </div>
            <button
              onClick={handleCopyTracking}
              className="px-4 py-2 rounded-xl bg-[#B3A374] hover:bg-[#A39263] text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">content_copy</span>
              <span>{copied ? 'Copiado!' : 'Copiar Código'}</span>
            </button>
          </div>
        </div>

        {/* Botões de Ação */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#B3A374] hover:bg-[#A39263] text-white font-semibold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-lg">chat</span>
            <span>Acompanhar com a Artesã no WhatsApp</span>
          </a>

          <Link
            to="/loja"
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#FBF9F9] hover:bg-[#E5DFD9] text-[#1A1A1A] border border-[#B3A374] font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-lg">storefront</span>
            <span>Voltar à Loja</span>
          </Link>
        </div>

      </main>

      <MainFooter />
    </div>
  );
}
