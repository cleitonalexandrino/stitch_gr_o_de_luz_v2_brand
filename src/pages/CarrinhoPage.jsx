import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import MainFooter from '../components/layout/MainFooter';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useCms } from '../context/CmsContext';
import { fetchAddressByCep, calculateShippingOptions } from '../services/shippingService';

export default function CarrinhoPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const { cms, getCartWhatsAppUrl } = useCms();

  const {
    items,
    updateQuantity,
    removeFromCart,
    subtotal,
    discount,
    shippingCost,
    total,
    coupon,
    applyCoupon,
    freeShippingThreshold,
    freeShippingMissing,
    freeShippingPercent,
    qualifiesForFreeShipping,
    selectedShipping,
    setSelectedShipping,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [cepInput, setCepInput] = useState('');
  const [isSearchingCep, setIsSearchingCep] = useState(false);
  const [shippingOptions, setShippingOptions] = useState([]);
  const [giftWrap, setGiftWrap] = useState(false);

  const finalTotal = total + (giftWrap ? 5 : 0);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (res.success) {
      toast.show(res.message, 'success');
      setCouponInput('');
    } else {
      toast.show(res.message, 'error');
    }
  };

  const handleCalculateShipping = async (e) => {
    e.preventDefault();
    const clean = cepInput.replace(/\D/g, '');
    if (clean.length !== 8) {
      toast.show('Digite um CEP válido com 8 números.', 'error');
      return;
    }

    try {
      setIsSearchingCep(true);
      const addr = await fetchAddressByCep(clean);
      const options = calculateShippingOptions(addr.state, subtotal);
      setShippingOptions(options);
      if (options.length > 0) {
        setSelectedShipping(options[0]);
        toast.show(`Frete calculado para ${addr.city} - ${addr.state}`, 'info');
      }
    } catch {
      toast.show('Não foi possível encontrar o CEP informado.', 'error');
    } finally {
      setIsSearchingCep(false);
    }
  };

  const whatsappCartUrl = getCartWhatsAppUrl(
    items.map(i => ({
      title: i.product?.title || 'Vela Artesanal',
      price: i.product?.price || 0,
      quantity: i.quantity
    })),
    finalTotal
  );

  return (
    <div className="bg-[#EFEBEB] text-[#1A1A1A] flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 w-full">
        
        {/* Título da Página & Navegação */}
        <div className="flex items-center justify-between pb-6 border-b border-[#B3A374]/30 mb-8">
          <div>
            <span className="gdl-tracked-caps text-xs font-bold text-[#B3A374] block mb-1">
              Ateliê Grão de Luz
            </span>
            <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#1A1A1A]">
              Sua Sacola de Aromas
            </h1>
          </div>
          <Link
            to="/loja"
            className="text-xs font-semibold text-[#B3A374] hover:text-[#1A1A1A] flex items-center gap-1 transition-colors"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            <span>Continuar Comprando</span>
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="max-w-md mx-auto text-center py-16 px-6 bg-[#FBF9F9] rounded-3xl border border-[#B3A374]/40 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#B3A374]/15 border border-[#B3A374] text-[#B3A374] mx-auto flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">shopping_bag</span>
            </div>
            <h2 className="font-serif text-xl font-bold text-[#1A1A1A]">Sua sacola está vazia</h2>
            <p className="text-xs text-[#59534E] leading-relaxed">
              Escolha uma vela botânica com cera de coco e pavio de algodão para transformar seu ambiente.
            </p>
            <Link
              to="/loja"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B3A374] text-white font-semibold text-xs uppercase tracking-wider shadow-md hover:bg-[#A39263] transition-all"
            >
              <span className="material-symbols-outlined text-base">storefront</span>
              <span>Explorar o Catálogo</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Coluna Esquerda: Itens do Carrinho */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-6">
              
              {/* Barra de Progresso de Frete Grátis */}
              <div className="p-5 rounded-2xl bg-[#FBF9F9] border border-[#B3A374]/40 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#1A1A1A] flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[#B3A374] text-base">local_shipping</span>
                    <span>
                      {qualifiesForFreeShipping
                        ? '✨ Parabéns! Você conquistou Frete Grátis!'
                        : `Faltam apenas R$ ${freeShippingMissing.toFixed(2).replace('.', ',')} para Frete Grátis!`}
                    </span>
                  </span>
                  <span className="font-bold text-[#B3A374]">{freeShippingPercent}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#EFEBEB] overflow-hidden">
                  <div
                    className="h-full bg-[#B3A374] rounded-full transition-all duration-500"
                    style={{ width: `${freeShippingPercent}%` }}
                  ></div>
                </div>
              </div>

              {/* Lista de Itens */}
              <div className="space-y-4">
                {items.map((item) => {
                  const product = item.product;
                  const itemSubtotal = (product.price * item.quantity).toFixed(2).replace('.', ',');

                  return (
                    <div
                      key={item.id}
                      className="p-5 rounded-2xl bg-[#FBF9F9] border border-[#B3A374]/40 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-20 h-20 rounded-xl object-cover border border-[#B3A374]/30 shrink-0"
                        />
                        <div className="min-w-0">
                          <span className="gdl-tracked-caps text-[9px] font-bold text-[#B3A374] block">
                            {product.category || 'Ateliê Botânico'}
                          </span>
                          <h3 className="font-serif font-bold text-base text-[#1A1A1A] truncate">
                            {product.title}
                          </h3>
                          <span className="text-xs text-[#59534E] block mt-0.5">
                            {product.weight || '180g'} • 100% Cera Vegetal
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-[#B3A374]/20">
                        <div className="flex items-center bg-[#EFEBEB] rounded-xl p-1 border border-[#B3A374]/40">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-lg text-[#1A1A1A] hover:bg-[#E5DFD9] flex items-center justify-center font-bold"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-[#1A1A1A]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-lg text-[#1A1A1A] hover:bg-[#E5DFD9] flex items-center justify-center font-bold"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="font-serif text-base font-bold text-[#1A1A1A] block">
                            R$ {itemSubtotal}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              removeFromCart(item.id);
                              toast.show(`Item removido da sacola`, 'info');
                            }}
                            className="text-[11px] text-rose-700 hover:underline mt-0.5"
                          >
                            Remover
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Embalagem para Presente */}
              <div className="p-5 rounded-2xl bg-[#FBF9F9] border border-[#B3A374]/40 flex items-start gap-3">
                <input
                  type="checkbox"
                  id="giftWrapCheckbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="w-4 h-4 rounded text-[#B3A374] mt-0.5 accent-[#B3A374] cursor-pointer"
                />
                <label htmlFor="giftWrapCheckbox" className="text-xs cursor-pointer">
                  <span className="font-bold text-[#1A1A1A] block">
                    Embalagem Especial de Presente (+ R$ 5,00)
                  </span>
                  <span className="text-[#59534E] block mt-0.5">
                    Caixa kraft rígida forrada com papel de seda, fita de rami natural e cartão perfumado para dedicatória.
                  </span>
                </label>
              </div>

            </div>

            {/* Coluna Direita: Resumo do Pedido & Fechamento no WhatsApp */}
            <div className="lg:col-span-5 xl:col-span-4 space-y-6 lg:sticky lg:top-28">
              
              <div className="p-6 rounded-3xl bg-[#FBF9F9] border border-[#B3A374]/50 space-y-5 shadow-sm">
                <h2 className="font-serif text-xl font-bold text-[#1A1A1A]">
                  Resumo do Pedido
                </h2>

                <div className="space-y-2.5 text-xs text-[#59534E]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#1A1A1A]">
                      R$ {subtotal.toFixed(2).replace('.', ',')}
                    </span>
                  </div>

                  {giftWrap && (
                    <div className="flex justify-between text-[#1A1A1A]">
                      <span>Embalagem Presente</span>
                      <span className="font-semibold">R$ 5,00</span>
                    </div>
                  )}

                  {discount > 0 && (
                    <div className="flex justify-between text-[#516447] font-semibold">
                      <span>Cupom ({coupon?.code})</span>
                      <span>- R$ {discount.toFixed(2).replace('.', ',')}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Frete estimado</span>
                    <span className="font-semibold text-[#1A1A1A]">
                      {shippingCost === 0 ? 'Grátis' : `R$ ${shippingCost.toFixed(2).replace('.', ',')}`}
                    </span>
                  </div>

                  <div className="pt-3 border-t border-[#B3A374]/20 flex items-baseline justify-between">
                    <span className="font-bold text-sm text-[#1A1A1A]">Total à Pagar</span>
                    <span className="font-serif text-2xl font-bold text-[#B3A374]">
                      R$ {finalTotal.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>

                {/* BOTÃO PRINCIPAL: FINALIZAR NO WHATSAPP COM A ARTESÃ */}
                <div className="pt-2 space-y-3">
                  <a
                    href={whatsappCartUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-4 rounded-2xl bg-[#B3A374] hover:bg-[#A39263] active:scale-98 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-center"
                  >
                    <span className="material-symbols-outlined text-xl">chat</span>
                    <span>Finalizar no WhatsApp (Pix)</span>
                  </a>

                  <p className="text-[11px] text-center text-[#66615B]">
                    💬 Fale diretamente com a artesã <strong>{cms?.settings?.artisanName || 'Ludimilla'}</strong> para confirmar o pedido e efetuar o Pix.
                  </p>
                </div>

                <div className="pt-3 border-t border-[#B3A374]/20 text-center">
                  <button
                    type="button"
                    onClick={() => navigate('/checkout/identificacao')}
                    className="text-xs text-[#59534E] hover:text-[#B3A374] transition-colors inline-flex items-center gap-1 font-medium"
                  >
                    <span>Ou avançar pelo checkout automático</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>

              </div>

              {/* Cupom */}
              <div className="p-5 rounded-2xl bg-[#FBF9F9] border border-[#B3A374]/40 space-y-2">
                <span className="gdl-tracked-caps text-[10px] font-bold text-[#B3A374] block">
                  Cupom de Desconto
                </span>
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Ex: BEMVINDA10"
                    className="flex-1 px-3 py-2 rounded-xl border border-[#B3A374]/50 bg-[#EFEBEB] text-xs font-semibold uppercase text-[#1A1A1A] focus:ring-2 focus:ring-[#B3A374]/40 focus:outline-hidden"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#B3A374] hover:bg-[#A39263] text-xs font-semibold text-white uppercase tracking-wider"
                  >
                    Aplicar
                  </button>
                </form>
              </div>

              {/* Frete */}
              <div className="p-5 rounded-2xl bg-[#FBF9F9] border border-[#B3A374]/40 space-y-2.5">
                <span className="gdl-tracked-caps text-[10px] font-bold text-[#B3A374] block">
                  Calcular Frete &amp; Prazo (ViaCEP)
                </span>
                <form onSubmit={handleCalculateShipping} className="flex gap-2">
                  <input
                    type="text"
                    value={cepInput}
                    onChange={(e) => setCepInput(e.target.value)}
                    placeholder="Seu CEP (ex: 30130-100)"
                    maxLength={9}
                    className="flex-1 px-3 py-2 rounded-xl border border-[#B3A374]/50 bg-[#EFEBEB] text-xs font-mono text-[#1A1A1A] focus:ring-2 focus:ring-[#B3A374]/40 focus:outline-hidden"
                  />
                  <button
                    type="submit"
                    disabled={isSearchingCep}
                    className="px-4 py-2 rounded-xl bg-[#E5DFD9] hover:bg-[#DDD3C9] text-xs font-semibold text-[#1A1A1A] border border-[#B3A374]/40"
                  >
                    {isSearchingCep ? 'Buscando...' : 'Calcular'}
                  </button>
                </form>

                {shippingOptions.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    {shippingOptions.map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex items-center justify-between p-2 rounded-xl border text-xs cursor-pointer ${
                          selectedShipping?.id === opt.id
                            ? 'bg-[#B3A374]/15 border-[#B3A374] text-[#1A1A1A] font-semibold'
                            : 'bg-[#EFEBEB] border-[#B3A374]/20 text-[#59534E]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="shippingRadio"
                            checked={selectedShipping?.id === opt.id}
                            onChange={() => setSelectedShipping(opt)}
                            className="accent-[#B3A374]"
                          />
                          <span>{opt.name} ({opt.days})</span>
                        </div>
                        <span>{opt.isFree ? 'Grátis' : `R$ ${opt.price.toFixed(2).replace('.', ',')}`}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

      </main>

      <MainFooter />
    </div>
  );
}
