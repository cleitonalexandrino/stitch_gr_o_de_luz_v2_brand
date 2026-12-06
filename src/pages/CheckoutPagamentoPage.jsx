import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { generatePixPayload } from '../services/pixService';

export default function CheckoutPagamentoPage() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const {
    items,
    subtotal,
    discount,
    shippingCost,
    total,
    selectedShipping,
    placeOrder,
  } = useCart();

  const [activeTab, setActiveTab] = useState('pix');
  const [pixTimeLeft, setPixTimeLeft] = useState(895); // 14m 55s
  const [copied, setCopied] = useState(false);

  // Card form state
  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
    installments: '1',
  });

  // Calculate Pix with 5% extra discount
  const pixDiscount = activeTab === 'pix' ? total * 0.05 : 0;
  const finalTotal = activeTab === 'pix' ? total - pixDiscount : total;

  // Pix payload generator
  const pixData = useMemo(() => {
    return generatePixPayload({ amount: finalTotal });
  }, [finalTotal]);

  // Pix countdown timer
  useEffect(() => {
    if (activeTab !== 'pix') return;
    const timer = setInterval(() => {
      setPixTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [activeTab]);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCopyPix = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(pixData.pixCode);
      setCopied(true);
      addToast('Código Pix copiado para a área de transferência!', 'success');
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleFinishOrder = () => {
    if (items.length === 0) {
      addToast('Sacola vazia. Adicione produtos antes de continuar.', 'error');
      navigate('/loja');
      return;
    }

    const paymentLabel =
      activeTab === 'pix'
        ? 'Pix (Aprovação Imediata)'
        : activeTab === 'card'
        ? `Cartão de Crédito (${cardData.installments}x)`
        : 'Boleto Bancário';

    const order = placeOrder({ method: paymentLabel });
    addToast(`Pedido ${order.id} confirmado com sucesso!`, 'success');
    navigate('/pedido-confirmado');
  };

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface flex flex-col min-h-screen selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.03)] pt-safe">
        <div className="h-28 px-margin-mobile flex flex-col justify-between py-space-xs">
          <div className="flex items-center justify-between w-full h-11">
            <button
              aria-label="Voltar"
              className="w-11 h-11 -ml-space-xs flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container active:scale-95 transition-all"
              onClick={() => navigate(-1)}
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">arrow_back_ios_new</span>
            </button>
            <div className="flex flex-col items-center">
              <span className="font-headline-sm text-headline-sm tracking-wide text-primary">Grão de Luz</span>
              <span className="font-label-sm text-label-sm text-outline tracking-wider uppercase -mt-0.5">Velas Artesanais</span>
            </div>
            <div className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-secondary text-[24px]">verified_user</span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-space-xs px-space-xs pb-space-xs">
            <div className="flex items-center gap-1 bg-secondary-container/40 rounded-full px-space-sm py-0.5">
              <span className="material-symbols-outlined text-[14px] text-secondary">verified_user</span>
              <span className="font-label-sm text-label-sm text-on-secondary-container font-medium">Compra 100% Segura &amp; Artesanal</span>
            </div>
            <div aria-label="Etapas do Checkout" className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-secondary"></div>
              <div className="w-4 h-0.5 rounded-full bg-secondary"></div>
              <div className="w-2 h-2 rounded-full bg-secondary"></div>
              <div className="w-4 h-0.5 rounded-full bg-primary"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-primary/20"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col relative w-full px-margin-mobile pt-32 pb-40 bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          {/* Progress & Stepper Narrative */}
          <section className="mb-space-lg">
            <div className="flex items-center justify-between bg-surface-container-low p-space-sm rounded-xl mb-space-sm shadow-sm">
              <div className="flex items-center gap-1.5 opacity-70">
                <span className="w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">1. Sacola</span>
              </div>
              <div className="w-4 h-0.5 rounded-full bg-outline-variant"></div>
              <div className="flex items-center gap-1.5 opacity-70">
                <span className="w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">2. Entrega</span>
              </div>
              <div className="w-4 h-0.5 rounded-full bg-primary-container"></div>
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-sm text-label-sm font-bold shadow-sm">
                  3
                </span>
                <span className="font-label-sm text-label-sm text-primary font-bold">Pagamento</span>
              </div>
            </div>

            {/* Editorial Warm Callout */}
            <div className="bg-surface-container rounded-xl p-space-md shadow-sm flex items-center gap-space-md overflow-hidden relative">
              <div className="w-16 h-20 rounded-lg overflow-hidden shrink-0 shadow-sm relative bg-surface-container-high">
                <img
                  className="w-full h-full object-cover"
                  src={items[0]?.product?.image || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAL4o4AF88I6ToMei_4pDHws-GSn3LL1MNda-vGTEBx3R8SHf-7ofgk9Ra2s7xdK0tKrcnb2Fde9izeOPdvnN9MzOSV_0jBXJqNLKzEmGc-WDv6TfEgwTfzuot1nh_PL0dIFbyu4hiJSGB3qE3HmFlpaOMKnfkD_LIZY2TF6rqMwafgjW8bFN6dC22mEGLCk9MjHJh9gS3-oPIn7ZlIYBE9C5-oVDno4mE23qc--YSUK_s-LrZmUlrFYQ'}
                  alt="Vela Grão de Luz"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider font-semibold">Ateliê Grão de Luz</span>
                <h2 className="font-headline-sm text-headline-sm text-on-surface leading-tight mt-0.5">Pagamento Seguro</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5 line-clamp-1">
                  {items.length} {items.length === 1 ? 'produto selecionado' : 'produtos selecionados'} para o seu ritual.
                </p>
              </div>
            </div>
          </section>

          {/* Payment Methods Navigation Tabs */}
          <section className="flex flex-col mb-space-lg">
            <div className="flex items-center justify-between mb-space-sm px-space-xs">
              <span className="font-label-lg text-label-lg text-on-surface font-semibold">Escolha como pagar</span>
              <span className="font-label-sm text-label-sm text-secondary font-medium flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">lock</span>
                Ambiente Criptografado
              </span>
            </div>

            {/* Tabs Header */}
            <div className="grid grid-cols-3 gap-space-xs bg-surface-container-high p-1 rounded-xl shadow-inner">
              <button
                onClick={() => setActiveTab('pix')}
                className={`flex flex-col items-center justify-center py-2.5 px-1 rounded-lg transition-all ${
                  activeTab === 'pix'
                    ? 'bg-surface-container-lowest text-primary shadow-sm font-bold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  qr_code_2
                </span>
                <span className="font-label-sm text-label-sm mt-0.5">PIX (5% OFF)</span>
              </button>

              <button
                onClick={() => setActiveTab('card')}
                className={`flex flex-col items-center justify-center py-2.5 px-1 rounded-lg transition-all ${
                  activeTab === 'card'
                    ? 'bg-surface-container-lowest text-primary shadow-sm font-bold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">credit_card</span>
                <span className="font-label-sm text-label-sm mt-0.5">Cartão</span>
              </button>

              <button
                onClick={() => setActiveTab('boleto')}
                className={`flex flex-col items-center justify-center py-2.5 px-1 rounded-lg transition-all ${
                  activeTab === 'boleto'
                    ? 'bg-surface-container-lowest text-primary shadow-sm font-bold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">receipt_long</span>
                <span className="font-label-sm text-label-sm mt-0.5">Boleto</span>
              </button>
            </div>

            {/* TAB CONTENT: PIX */}
            {activeTab === 'pix' && (
              <div className="mt-space-md flex flex-col gap-space-md animate-in fade-in">
                <div className="bg-surface-container-low rounded-xl p-space-md shadow-sm">
                  {/* Highlight Banner */}
                  <div className="flex items-center justify-between bg-secondary-container/50 text-on-secondary-container px-space-sm py-1.5 rounded-lg mb-space-md">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                        bolt
                      </span>
                      <span className="font-label-sm text-label-sm font-semibold">5% OFF no Pix • Aprovação imediata</span>
                    </div>
                    <span className="font-label-sm text-label-sm font-bold text-secondary">
                      - R$ {pixDiscount.toFixed(2).replace('.', ',')}
                    </span>
                  </div>

                  {/* Pix Amount Callout */}
                  <div className="text-center mb-space-md">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider block">
                      Valor exclusivo no Pix
                    </span>
                    <span className="font-headline-lg text-headline-lg text-primary font-bold">
                      R$ {finalTotal.toFixed(2).replace('.', ',')}
                    </span>
                  </div>

                  {/* Stylized QR Code Box */}
                  <div className="flex flex-col items-center justify-center bg-surface-container-lowest p-space-md rounded-xl shadow-sm mb-space-md">
                    <div className="relative w-44 h-44 p-2 bg-surface-container-lowest rounded-lg flex items-center justify-center shadow-inner">
                      <svg className="w-full h-full text-on-surface" fill="currentColor" viewBox="0 0 160 160">
                        <rect fill="#845326" height="40" rx="6" width="40" x="10" y="10"></rect>
                        <rect fill="#fff8f6" height="24" rx="3" width="24" x="18" y="18"></rect>
                        <rect fill="#845326" height="12" rx="2" width="12" x="24" y="24"></rect>
                        <rect fill="#845326" height="40" rx="6" width="40" x="110" y="10"></rect>
                        <rect fill="#fff8f6" height="24" rx="3" width="24" x="118" y="18"></rect>
                        <rect fill="#845326" height="12" rx="2" width="12" x="124" y="24"></rect>
                        <rect fill="#845326" height="40" rx="6" width="40" x="10" y="110"></rect>
                        <rect fill="#fff8f6" height="24" rx="3" width="24" x="18" y="118"></rect>
                        <rect fill="#845326" height="12" rx="2" width="12" x="24" y="124"></rect>
                        <circle cx="80" cy="80" fill="#c68b59" r="14"></circle>
                        <path d="M80 71 C84 76, 86 80, 80 88 C74 80, 76 76, 80 71 Z" fill="#ffffff"></path>
                        <rect fill="#845326" height="8" rx="2" width="8" x="60" y="15"></rect>
                        <rect fill="#516447" height="8" rx="2" width="8" x="75" y="15"></rect>
                        <rect fill="#845326" height="8" rx="2" width="8" x="90" y="25"></rect>
                        <rect fill="#845326" height="8" rx="2" width="8" x="60" y="35"></rect>
                        <rect fill="#516447" height="8" rx="2" width="8" x="20" y="60"></rect>
                        <rect fill="#845326" height="8" rx="2" width="8" x="35" y="70"></rect>
                        <rect fill="#845326" height="8" rx="2" width="8" x="15" y="85"></rect>
                        <rect fill="#845326" height="8" rx="2" width="8" x="110" y="60"></rect>
                        <rect fill="#516447" height="8" rx="2" width="8" x="130" y="75"></rect>
                        <rect fill="#845326" height="8" rx="2" width="8" x="115" y="90"></rect>
                        <rect fill="#845326" height="8" rx="2" width="8" x="60" y="105"></rect>
                        <rect fill="#516447" height="8" rx="2" width="8" x="80" y="105"></rect>
                        <rect fill="#845326" height="8" rx="2" width="8" x="60" y="125"></rect>
                        <rect fill="#845326" height="8" rx="2" width="8" x="95" y="135"></rect>
                        <rect fill="#845326" height="8" rx="2" width="8" x="130" y="120"></rect>
                        <rect fill="#516447" height="8" rx="2" width="8" x="140" y="135"></rect>
                      </svg>
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant mt-2 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[15px] text-tertiary">schedule</span>
                      Expira em <strong className="text-on-surface font-semibold">{formatTimer(pixTimeLeft)}</strong>
                    </span>
                  </div>

                  {/* Copy Code Action */}
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                      Código Copia e Cola:
                    </label>
                    <div className="flex items-center gap-space-xs bg-surface-container-highest/60 p-space-xs rounded-lg">
                      <input
                        className="w-full bg-transparent font-mono text-[11px] text-on-surface-variant outline-none px-2 truncate"
                        readOnly
                        type="text"
                        value={pixData.pixCode}
                      />
                      <button
                        onClick={handleCopyPix}
                        className="shrink-0 bg-primary text-on-primary rounded-lg px-space-sm py-1.5 font-label-sm text-label-sm font-semibold flex items-center gap-1 active:scale-95 transition-all shadow-sm hover:bg-primary-container"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          {copied ? 'done' : 'content_copy'}
                        </span>
                        <span>{copied ? 'Copiado!' : 'Copiar'}</span>
                      </button>
                    </div>
                  </div>

                  <p className="font-body-sm text-body-sm text-outline mt-space-md text-center">
                    Assim que o pagamento for confirmado, seu pedido entra automaticamente na fila artesanal de infusão e embalagem.
                  </p>
                </div>
              </div>
            )}

            {/* TAB CONTENT: CARTÃO */}
            {activeTab === 'card' && (
              <div className="mt-space-md flex flex-col gap-space-md animate-in fade-in">
                <div className="bg-surface-container-low rounded-xl p-space-md shadow-sm flex flex-col gap-space-md">
                  <div className="flex items-center justify-between pb-space-xs">
                    <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">Bandeiras aceitas:</span>
                    <div className="flex items-center gap-2 text-outline">
                      <span className="px-2 py-0.5 rounded bg-surface-container font-bold text-[11px] tracking-wider text-on-surface-variant">VISA</span>
                      <span className="px-2 py-0.5 rounded bg-surface-container font-bold text-[11px] tracking-wider text-on-surface-variant">MASTERCARD</span>
                      <span className="px-2 py-0.5 rounded bg-surface-container font-bold text-[11px] tracking-wider text-on-surface-variant">ELO</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-space-sm">
                    <div>
                      <label className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Número do Cartão</label>
                      <input
                        className="w-full bg-surface-container-lowest text-on-surface font-body-md rounded-lg py-2.5 px-3 outline-none focus:ring-1 focus:ring-primary"
                        placeholder="0000 0000 0000 0000"
                        maxLength="19"
                        value={cardData.number}
                        onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Nome no Cartão</label>
                      <input
                        className="w-full bg-surface-container-lowest text-on-surface font-body-md rounded-lg py-2.5 px-3 outline-none focus:ring-1 focus:ring-primary uppercase"
                        placeholder="Como impresso no cartão"
                        value={cardData.name}
                        onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-space-sm">
                      <div>
                        <label className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Validade</label>
                        <input
                          className="w-full bg-surface-container-lowest text-on-surface font-body-md rounded-lg py-2.5 px-3 outline-none focus:ring-1 focus:ring-primary"
                          placeholder="MM/AA"
                          maxLength="5"
                          value={cardData.expiry}
                          onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">CVV</label>
                        <input
                          className="w-full bg-surface-container-lowest text-on-surface font-body-md rounded-lg py-2.5 px-3 outline-none focus:ring-1 focus:ring-primary"
                          placeholder="123"
                          maxLength="4"
                          type="password"
                          value={cardData.cvv}
                          onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="font-label-sm text-label-sm text-on-surface font-semibold block mb-1">Parcelamento</label>
                      <select
                        className="w-full bg-surface-container-lowest text-on-surface font-body-md rounded-lg py-2.5 px-3 outline-none focus:ring-1 focus:ring-primary"
                        value={cardData.installments}
                        onChange={(e) => setCardData({ ...cardData, installments: e.target.value })}
                      >
                        <option value="1">1x de R$ {total.toFixed(2).replace('.', ',')} sem juros</option>
                        <option value="2">2x de R$ {(total / 2).toFixed(2).replace('.', ',')} sem juros</option>
                        <option value="3">3x de R$ {(total / 3).toFixed(2).replace('.', ',')} sem juros</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: BOLETO */}
            {activeTab === 'boleto' && (
              <div className="mt-space-md flex flex-col gap-space-md animate-in fade-in">
                <div className="bg-surface-container-low rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm text-center">
                  <div className="w-12 h-12 rounded-full bg-surface-container-highest text-primary flex items-center justify-center mx-auto mb-1">
                    <span className="material-symbols-outlined text-[26px]">receipt</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">Boleto Bancário</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs mx-auto">
                    O boleto será gerado ao concluir a compra. Vencimento em <strong>2 dias úteis</strong>.
                  </p>
                  <div className="bg-surface-container p-space-sm rounded-lg mt-space-xs text-left flex items-start gap-space-xs">
                    <span className="material-symbols-outlined text-[18px] text-secondary shrink-0 mt-0.5">info</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      A produção artesanal e reserva do seu lote têm início após a compensação bancária (até 48h úteis).
                    </span>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Resumo Financeiro Dinâmico */}
          <section className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-lg">
            <h4 className="font-headline-sm text-headline-sm text-on-surface mb-space-sm">Resumo da Compra</h4>
            <div className="flex flex-col gap-2 font-body-sm text-body-sm">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} itens)</span>
                <span className="font-medium text-on-surface">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between text-secondary">
                  <span>Desconto de Cupom</span>
                  <span className="font-medium">- R$ {discount.toFixed(2).replace('.', ',')}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>Frete ({selectedShipping?.name || 'Padrão'})</span>
                <span className="font-medium text-on-surface">
                  {shippingCost === 0 ? 'Grátis' : `R$ ${shippingCost.toFixed(2).replace('.', ',')}`}
                </span>
              </div>
              {activeTab === 'pix' && (
                <div className="flex items-center justify-between text-secondary font-medium">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[15px]">bolt</span>
                    <span>Desconto PIX Especial (5%)</span>
                  </span>
                  <span>- R$ {pixDiscount.toFixed(2).replace('.', ',')}</span>
                </div>
              )}
              <div className="pt-2 mt-1 flex items-center justify-between font-headline-sm text-headline-sm text-on-surface font-semibold bg-surface-container-low/50 p-2.5 rounded-lg">
                <span>Total a Pagar</span>
                <span className="text-primary font-bold">R$ {finalTotal.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>
          </section>

          {/* Trust Footer */}
          <div className="flex flex-col items-center justify-center gap-1 text-center pb-2 opacity-80">
            <div className="flex items-center gap-2 text-secondary font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[14px]">lock</span>
              <span>Criptografia SSL 256-bit • Dados Protegidos</span>
            </div>
            <span className="font-label-sm text-label-sm text-outline">
              Grão de Luz Velas Aromáticas • Feito com Amor e Essências Puras
            </span>
          </div>
        </div>
      </main>

      {/* Floating Bottom Bar */}
      <footer className="fixed bottom-0 w-full z-50 pb-safe bg-surface/90 backdrop-blur-xl shadow-[0_-4px_20px_rgba(44,37,35,0.06)] border-t border-outline-variant/20">
        <div className="px-margin-mobile pt-space-sm pb-space-md flex flex-col gap-space-xs max-w-lg mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                Total ({activeTab.toUpperCase()})
              </span>
              <span className="font-headline-sm text-headline-sm font-semibold text-primary">
                R$ {finalTotal.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <div className="flex items-center gap-1 text-secondary font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              <span>Garantia de Entrega Perfeita</span>
            </div>
          </div>
          <button
            onClick={handleFinishOrder}
            className="w-full h-12 rounded-lg bg-primary hover:bg-primary-container active:scale-[0.99] text-on-primary font-label-lg text-label-lg tracking-wide flex items-center justify-center gap-space-sm shadow-[0_4px_16px_rgba(132,83,38,0.25)] transition-all font-semibold"
            type="button"
          >
            <span>Confirmar e Finalizar Pedido</span>
            <span className="material-symbols-outlined text-[18px]">check_circle</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
