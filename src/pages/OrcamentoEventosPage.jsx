import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import MainFooter from '../components/layout/MainFooter';
import SeoHead from '../components/seo/SeoHead';
import { useToast } from '../context/ToastContext';
import { useCms } from '../context/CmsContext';

export default function OrcamentoEventosPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const { cms } = useCms();

  const [quantity, setQuantity] = useState(80);
  const [coupleNames, setCoupleNames] = useState('');
  const [weddingDate, setWeddingDate] = useState('2026-11-20');
  const [deliveryCity, setDeliveryCity] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [style, setStyle] = useState('Boho Chic com Flores Secas');
  const [scent, setScent] = useState('Lavanda Francesa & Alecrim');
  const [ribbon, setRibbon] = useState('Fio Rústico de Rami Natural');

  // Precificação regressiva progressiva
  const calculateUnitPrice = (qty) => {
    if (qty >= 150) return 13.90;
    if (qty >= 120) return 14.50;
    if (qty >= 80) return 15.90;
    if (qty >= 50) return 16.90;
    return 18.50;
  };

  const unitPrice = calculateUnitPrice(quantity);
  const totalPrice = unitPrice * quantity;

  const phone = (cms?.settings?.whatsappNumber || '5531998765432').replace(/\D/g, '');

  const handleSendToWhatsApp = (e) => {
    e.preventDefault();

    if (!coupleNames.trim() || !whatsapp.trim()) {
      toast.show('Por favor, informe os nomes e o WhatsApp para contato.', 'error');
      return;
    }

    const unitFormatted = unitPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const totalFormatted = totalPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    const artisanName = cms?.settings?.artisanName || 'Ludimilla';
    const message = `Olá ${artisanName}! 💍✨\n\n` +
      `Gostaria de solicitar um *Orçamento de Lembrancinhas para Casamento / Evento* no ateliê Grão de Luz:\n\n` +
      `👰 *Noivos/Anfitriões:* ${coupleNames}\n` +
      `📅 *Data do Evento:* ${weddingDate}\n` +
      `📍 *Cidade/Estado:* ${deliveryCity || 'A combinar'}\n` +
      `🕯️ *Quantidade:* ${quantity} unidades\n` +
      `💰 *Valor Unitário Estimado:* ${unitFormatted}\n` +
      `💵 *Total Estimado:* ${totalFormatted}\n` +
      `🌿 *Aroma Desejado:* ${scent}\n` +
      `🎀 *Estilo/Acabamento:* ${style} (${ribbon})\n` +
      `📱 *Meu WhatsApp:* ${whatsapp}\n\n` +
      `Poderia confirmar a disponibilidade na agenda do ateliê? Muito obrigado(a)!`;

    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    navigate('/solicitacao-enviada');
  };

  const weddingServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Lembrancinhas Personalizadas de Casamento em Velas Artesanais',
    provider: {
      '@type': 'Organization',
      name: 'Grão de Luz Velas Artesanais',
      url: 'https://graodeluz.com.br'
    },
    areaServed: {
      '@type': 'Country',
      name: 'Brasil'
    },
    description: 'Velas aromáticas personalizadas para casamentos, batizados, noivados e eventos corporativos. Embalagens rústicas, rótulos personalizados e aromas botânicos exclusivos.',
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'BRL',
      lowPrice: '13.90',
      highPrice: '18.50',
      offerCount: '5'
    }
  };

  return (
    <div className="bg-surface text-on-surface flex flex-col min-h-screen">
      <SeoHead
        title="Lembrancinhas de Casamento & Eventos em Velas Artesanais | Grão de Luz"
        description="Simule e solicite orçamento de lembrancinhas de casamento em velas aromáticas botânicas. Rótulos personalizados, laços rústicos e entrega para todo o Brasil. Atendimento direto com a artesã."
        canonical="/orcamento-eventos"
        schema={weddingServiceSchema}
      />

      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        
        {/* Cabeçalho */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="text-xs uppercase font-bold tracking-widest text-primary">
            Casamentos, Batizados &amp; Maternidade
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-on-surface">
            Simulador de Lembrancinhas Botânicas
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            Personalize velas artesanais 100% vegetais no pote de vidro com tampa de cortiça, flores secas da estação e tag personalizada com os nomes do casal.
          </p>
        </div>

        {/* Grid de 2 Colunas no Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Coluna Esquerda: Formulário e Configurações */}
          <form onSubmit={handleSendToWhatsApp} className="lg:col-span-7 space-y-6">
            
            {/* Slider de Quantidade */}
            <div className="p-6 rounded-3xl bg-surface-container-low border border-outline-variant/40 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase font-bold text-primary block">Etapa 1</span>
                  <h3 className="font-serif font-bold text-lg text-on-surface">Quantidade de Lembranças</h3>
                </div>
                <div className="text-right">
                  <span className="font-serif text-2xl font-bold text-primary">{quantity} un.</span>
                  <span className="text-[10px] text-on-surface-variant block">Mínimo 30 unidades</span>
                </div>
              </div>

              <input
                type="range"
                min="30"
                max="300"
                step="5"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
                className="w-full accent-primary h-2 rounded-lg bg-surface-container cursor-pointer"
              />

              {/* Tabela de Preços Regressivos */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-center text-xs">
                <div className={`p-2 rounded-xl border ${quantity >= 30 && quantity < 50 ? 'bg-primary/10 border-primary font-bold text-primary' : 'bg-surface border-outline-variant/30 text-on-surface-variant'}`}>
                  <span>30-49 un.</span>
                  <strong className="block text-xs mt-0.5">R$ 18,50</strong>
                </div>
                <div className={`p-2 rounded-xl border ${quantity >= 50 && quantity < 80 ? 'bg-primary/10 border-primary font-bold text-primary' : 'bg-surface border-outline-variant/30 text-on-surface-variant'}`}>
                  <span>50-79 un.</span>
                  <strong className="block text-xs mt-0.5">R$ 16,90</strong>
                </div>
                <div className={`p-2 rounded-xl border ${quantity >= 80 && quantity < 120 ? 'bg-primary/10 border-primary font-bold text-primary' : 'bg-surface border-outline-variant/30 text-on-surface-variant'}`}>
                  <span>80-119 un.</span>
                  <strong className="block text-xs mt-0.5">R$ 15,90</strong>
                </div>
                <div className={`p-2 rounded-xl border ${quantity >= 120 ? 'bg-primary/10 border-primary font-bold text-primary' : 'bg-surface border-outline-variant/30 text-on-surface-variant'}`}>
                  <span>120+ un.</span>
                  <strong className="block text-xs mt-0.5">R$ 13,90</strong>
                </div>
              </div>
            </div>

            {/* Aromas & Estilo */}
            <div className="p-6 rounded-3xl bg-surface-container-low border border-outline-variant/40 space-y-4">
              <span className="text-xs uppercase font-bold text-primary block">Etapa 2</span>
              <h3 className="font-serif font-bold text-lg text-on-surface">Aroma &amp; Acabamento Artesanal</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-on-surface uppercase mb-1">
                    Fragrância Exclusiva
                  </label>
                  <select
                    value={scent}
                    onChange={(e) => setScent(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-xs font-medium text-on-surface"
                  >
                    <option value="Lavanda Francesa & Alecrim">Lavanda Francesa &amp; Alecrim (Calmante)</option>
                    <option value="Flor de Cerejeira & Baunilha">Flor de Cerejeira &amp; Baunilha (Doce e Floral)</option>
                    <option value="Bergamota & Folhas de Bambu">Bergamota &amp; Bambu (Refrescante)</option>
                    <option value="Canela & Casca de Maçã">Canela &amp; Maçã (Aconchego Quente)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface uppercase mb-1">
                    Laço / Fita Decorativa
                  </label>
                  <select
                    value={ribbon}
                    onChange={(e) => setRibbon(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-outline-variant/60 bg-surface text-xs font-medium text-on-surface"
                  >
                    <option value="Fio Rústico de Rami Natural">Fio Rústico de Rami Natural</option>
                    <option value="Fita de Cetim Branca / Off-White">Fita de Cetim Branca / Off-White</option>
                    <option value="Fita de Gorgurão Terracota">Fita de Gorgurão Terracota</option>
                    <option value="Fita de Algodão Cru Desfiado">Fita de Algodão Cru Desfiado</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Dados do Evento */}
            <div className="p-6 rounded-3xl bg-surface-container-low border border-outline-variant/40 space-y-4">
              <span className="text-xs uppercase font-bold text-primary block">Etapa 3</span>
              <h3 className="font-serif font-bold text-lg text-on-surface">Dados do Evento &amp; Contato</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-on-surface uppercase mb-1">
                    Nome dos Noivos ou Anfitriões *
                  </label>
                  <input
                    type="text"
                    required
                    value={coupleNames}
                    onChange={(e) => setCoupleNames(e.target.value)}
                    placeholder="Ex: Clara &amp; Gabriel"
                    className="w-full px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-on-surface uppercase mb-1">
                    Data Prevista do Evento
                  </label>
                  <input
                    type="date"
                    value={weddingDate}
                    onChange={(e) => setWeddingDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-on-surface uppercase mb-1">
                    Cidade / Estado de Entrega
                  </label>
                  <input
                    type="text"
                    value={deliveryCity}
                    onChange={(e) => setDeliveryCity(e.target.value)}
                    placeholder="Ex: Belo Horizonte - MG"
                    className="w-full px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-on-surface uppercase mb-1">
                    Seu WhatsApp para Retorno *
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="(31) 99999-9999"
                    className="w-full px-3 py-2 rounded-xl border border-outline-variant/60 bg-surface text-on-surface"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 active:scale-98"
                >
                  <span className="material-symbols-outlined text-xl">chat</span>
                  <span>Enviar Orçamento no WhatsApp da Artesã</span>
                </button>
              </div>
            </div>

          </form>

          {/* Coluna Direita: Card Resumo Fixo com Foto */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="p-6 rounded-3xl bg-surface-container-low border border-outline-variant/40 space-y-4 shadow-sm">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-surface-container">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
                  alt="Lembrancinha de Casamento Grão de Luz"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-full bg-black/60 text-white text-[10px] font-semibold backdrop-blur-xs">
                  Feito sob Encomenda
                </span>
              </div>

              <div>
                <h3 className="font-serif font-bold text-lg text-on-surface">
                  Vela Pote Cortiça &amp; Flores Secas
                </h3>
                <span className="text-xs text-on-surface-variant block mt-0.5">
                  50g • Cera 100% Coco • Tag personalizada inclusa
                </span>
              </div>

              <div className="pt-3 border-t border-outline-variant/30 space-y-2 text-xs text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Quantidade selecionada:</span>
                  <span className="font-bold text-on-surface">{quantity} unidades</span>
                </div>
                <div className="flex justify-between">
                  <span>Valor unitário com desconto:</span>
                  <span className="font-bold text-emerald-700">
                    {unitPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
                <div className="pt-2 border-t border-outline-variant/30 flex items-baseline justify-between">
                  <span className="font-bold text-sm text-on-surface">Total Estimado:</span>
                  <span className="font-serif text-2xl font-bold text-primary">
                    {totalPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-surface border border-outline-variant/30 space-y-1 text-[11px] text-on-surface-variant">
                <div className="flex items-center gap-1.5 text-on-surface font-semibold">
                  <span className="material-symbols-outlined text-primary text-sm">schedule</span>
                  <span>Prazo de Confecção Artesanal:</span>
                </div>
                <p>15 a 25 dias úteis. Agende com antecedência para garantir vaga na produção!</p>
              </div>
            </div>
          </div>

        </div>

      </main>

      <MainFooter />
    </div>
  );
}
