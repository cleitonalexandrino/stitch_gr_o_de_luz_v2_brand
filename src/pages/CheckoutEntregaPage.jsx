import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { fetchAddressByCep, calculateShippingOptions } from '../services/shippingService';

export default function CheckoutEntregaPage() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const {
    items,
    subtotal,
    total,
    shippingAddress,
    setShippingAddress,
    selectedShipping,
    setSelectedShipping,
  } = useCart();

  const [formData, setFormData] = useState({
    email: shippingAddress.email || '',
    fullName: shippingAddress.fullName || '',
    phone: shippingAddress.phone || '',
    cpf: shippingAddress.cpf || '',
    cep: shippingAddress.cep || '',
    street: shippingAddress.street || '',
    number: shippingAddress.number || '',
    complement: shippingAddress.complement || '',
    neighborhood: shippingAddress.neighborhood || '',
    city: shippingAddress.city || '',
    state: shippingAddress.state || '',
  });

  const [isSearchingCep, setIsSearchingCep] = useState(false);
  const [showOrderSummary, setShowOrderSummary] = useState(false);
  const [shippingOptions, setShippingOptions] = useState(() =>
    calculateShippingOptions(formData.state || 'SP', subtotal)
  );

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSearchCep = async () => {
    const clean = formData.cep.replace(/\D/g, '');
    if (clean.length !== 8) {
      addToast('Digite um CEP válido com 8 números.', 'error');
      return;
    }

    try {
      setIsSearchingCep(true);
      const addr = await fetchAddressByCep(clean);
      setFormData((prev) => ({
        ...prev,
        cep: addr.formattedCep,
        street: addr.street || prev.street,
        neighborhood: addr.neighborhood || prev.neighborhood,
        city: addr.city,
        state: addr.state,
      }));

      const options = calculateShippingOptions(addr.state, subtotal);
      setShippingOptions(options);
      if (options.length > 0) {
        setSelectedShipping(options[0]);
      }
      addToast(`Endereço localizado: ${addr.city} - ${addr.state}`, 'success');
    } catch (err) {
      addToast(err.message || 'Erro ao buscar CEP', 'error');
    } finally {
      setIsSearchingCep(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.cep.trim()) {
      addToast('Por favor, preencha os campos obrigatórios (*).', 'error');
      return;
    }

    setShippingAddress(formData);
    addToast('Identificação e endereço confirmados!', 'success');
    navigate('/checkout/pagamento');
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
              <span className="material-symbols-outlined text-secondary text-[24px]">shield</span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-space-xs px-space-xs pb-space-xs">
            <div className="flex items-center gap-1 bg-secondary-container/40 rounded-full px-space-sm py-0.5">
              <span className="material-symbols-outlined text-[14px] text-secondary">verified_user</span>
              <span className="font-label-sm text-label-sm text-on-secondary-container font-medium">Ambiente Seguro &amp; Criptografado</span>
            </div>
            <div aria-label="Etapas do Checkout" className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-secondary"></div>
              <div className="w-4 h-0.5 rounded-full bg-primary"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-primary/20"></div>
              <div className="w-4 h-0.5 rounded-full bg-outline-variant"></div>
              <div className="w-2 h-2 rounded-full bg-outline-variant"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Form */}
      <main className="flex flex-col relative w-full px-margin-mobile pt-32 pb-40 bg-surface min-h-screen">
        <div className="flex flex-col w-full pb-6">
          {/* Step Progress Indicator */}
          <div className="flex flex-col gap-space-xs mb-space-md">
            <div className="flex items-center justify-between px-space-xs">
              <div className="flex items-center gap-1.5 opacity-70">
                <div className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[14px]">check</span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface">Carrinho</span>
              </div>
              <div className="h-0.5 w-8 bg-primary rounded-full"></div>
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm font-semibold text-xs">
                  2
                </div>
                <span className="font-label-sm text-label-sm font-semibold text-primary">Entrega</span>
              </div>
              <div className="h-0.5 w-8 bg-surface-container-highest rounded-full"></div>
              <div className="flex items-center gap-1.5 opacity-40">
                <div className="w-6 h-6 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center text-xs">
                  3
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Pagamento</span>
              </div>
            </div>
            <div className="mt-space-sm">
              <h1 className="font-headline-md text-headline-md text-on-surface font-display-lg leading-tight">
                Identificação &amp; Entrega
              </h1>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                Seu ritual artesanal feito à mão com cera vegetal e essências puras.
              </p>
            </div>
          </div>

          {/* Resumo Expansível da Sacola */}
          <div className="bg-surface-container-low rounded-xl p-space-md shadow-sm mb-space-md">
            <button
              onClick={() => setShowOrderSummary(!showOrderSummary)}
              className="w-full flex items-center justify-between text-left focus:outline-none"
              type="button"
            >
              <div className="flex items-center gap-space-sm">
                <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[18px]">local_mall</span>
                </div>
                <div>
                  <span className="font-label-md text-label-md text-on-surface block font-semibold">
                    Resumo do Pedido ({items.reduce((s, i) => s + i.quantity, 0)} {items.length === 1 ? 'item' : 'itens'})
                  </span>
                  <span className="font-body-sm text-xs text-on-surface-variant truncate max-w-[200px] block">
                    {items.map((i) => i.product.title).join(', ')}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-space-xs">
                <span className="font-label-md text-label-md font-semibold text-primary">
                  R$ {total.toFixed(2).replace('.', ',')}
                </span>
                <span className="material-symbols-outlined text-outline text-[18px]">
                  {showOrderSummary ? 'expand_less' : 'expand_more'}
                </span>
              </div>
            </button>

            {showOrderSummary && (
              <div className="pt-space-md mt-space-sm border-t border-outline-variant/30 space-y-space-sm animate-in fade-in">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-space-sm bg-surface-container-lowest p-2 rounded-lg">
                    <img className="w-12 h-12 object-cover rounded-md flex-shrink-0" src={item.product.image} alt={item.product.title} />
                    <div className="flex-1 min-w-0">
                      <p className="font-label-sm text-sm text-on-surface font-semibold truncate">{item.product.title}</p>
                      <p className="font-body-sm text-xs text-secondary">{item.quantity}x R$ {item.product.price?.toFixed(2).replace('.', ',')}</p>
                    </div>
                    <span className="font-label-sm text-sm font-medium text-on-surface">
                      R$ {((item.product.price || 0) * item.quantity).toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-space-lg" id="checkout-form">
            {/* 1. Dados de Contato e Identificação */}
            <section className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-primary text-[20px]">person_outline</span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">1. Identificação</h2>
                </div>
              </div>
              <div className="flex flex-col gap-space-sm">
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="email">
                    E-mail para confirmação e rastreio *
                  </label>
                  <input
                    className="w-full px-space-md py-2.5 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline/70 focus:outline-none focus:ring-1 focus:ring-primary text-body-md transition-all"
                    id="email"
                    placeholder="ex: mariana.silva@exemplo.com"
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="fullname">
                    Nome Completo *
                  </label>
                  <input
                    className="w-full px-space-md py-2.5 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline/70 focus:outline-none focus:ring-1 focus:ring-primary text-body-md transition-all"
                    id="fullname"
                    placeholder="Nome e Sobrenome"
                    required
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-space-sm">
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="phone">
                      WhatsApp / Telefone *
                    </label>
                    <input
                      className="w-full px-space-md py-2.5 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline/70 focus:outline-none focus:ring-1 focus:ring-primary text-body-md transition-all"
                      id="phone"
                      placeholder="(11) 98765-4321"
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="cpf">
                      CPF (para Nota Fiscal) *
                    </label>
                    <input
                      className="w-full px-space-md py-2.5 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline/70 focus:outline-none focus:ring-1 focus:ring-primary text-body-md transition-all"
                      id="cpf"
                      placeholder="123.456.789-00"
                      required
                      type="text"
                      value={formData.cpf}
                      onChange={(e) => handleInputChange('cpf', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Endereço de Entrega */}
            <section className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-md">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-primary text-[20px]">local_shipping</span>
                <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">2. Endereço de Entrega</h2>
              </div>
              <div className="flex flex-col gap-space-sm">
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="cep">
                    CEP *
                  </label>
                  <div className="flex gap-space-xs">
                    <input
                      className="flex-1 px-space-md py-2.5 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline/70 focus:outline-none focus:ring-1 focus:ring-primary text-body-md transition-all"
                      id="cep"
                      placeholder="00000-000"
                      required
                      type="text"
                      value={formData.cep}
                      onChange={(e) => handleInputChange('cep', e.target.value)}
                    />
                    <button
                      onClick={handleSearchCep}
                      className="px-space-md py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors disabled:opacity-50"
                      type="button"
                      disabled={isSearchingCep}
                    >
                      {isSearchingCep ? 'Buscando...' : 'Buscar CEP'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-space-sm">
                  <div className="col-span-2 flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="street">
                      Rua / Logradouro *
                    </label>
                    <input
                      className="w-full px-space-md py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-1 focus:ring-primary text-body-md transition-all"
                      id="street"
                      required
                      type="text"
                      value={formData.street}
                      onChange={(e) => handleInputChange('street', e.target.value)}
                    />
                  </div>
                  <div className="col-span-1 flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="number">
                      Número *
                    </label>
                    <input
                      className="w-full px-space-md py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-1 focus:ring-primary text-body-md transition-all"
                      id="number"
                      required
                      type="text"
                      value={formData.number}
                      onChange={(e) => handleInputChange('number', e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="complement">
                    Complemento (opcional)
                  </label>
                  <input
                    className="w-full px-space-md py-2.5 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline/70 focus:outline-none focus:ring-1 focus:ring-primary text-body-md transition-all"
                    id="complement"
                    placeholder="Ex: Apto 42, Bloco B"
                    type="text"
                    value={formData.complement}
                    onChange={(e) => handleInputChange('complement', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-space-sm">
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="neighborhood">
                      Bairro *
                    </label>
                    <input
                      className="w-full px-space-md py-2.5 rounded-lg bg-surface-container-low text-on-surface focus:outline-none focus:ring-1 focus:ring-primary text-body-md transition-all"
                      id="neighborhood"
                      required
                      type="text"
                      value={formData.neighborhood}
                      onChange={(e) => handleInputChange('neighborhood', e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="city">
                      Cidade / UF *
                    </label>
                    <input
                      className="w-full px-space-md py-2.5 rounded-lg bg-surface-container text-on-surface focus:outline-none text-body-md"
                      id="city"
                      required
                      type="text"
                      value={formData.city ? `${formData.city} - ${formData.state}` : ''}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Modalidade de Envio */}
            <section className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-primary text-[20px]">package_2</span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">3. Opções de Envio</h2>
                </div>
                <span className="font-label-sm text-label-sm text-secondary bg-secondary-container/40 px-2 py-0.5 rounded-full font-medium">
                  Embalagem Eco-Segura
                </span>
              </div>
              <div className="flex flex-col gap-space-sm" role="radiogroup">
                {shippingOptions.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-space-sm p-space-sm rounded-lg cursor-pointer transition-all border ${
                      selectedShipping && selectedShipping.id === opt.id
                        ? 'bg-surface-container-low border-primary shadow-xs'
                        : 'bg-surface-container-low/50 border-transparent hover:bg-surface-container'
                    }`}
                  >
                    <div className="pt-0.5">
                      <input
                        type="radio"
                        name="checkoutShipping"
                        checked={selectedShipping && selectedShipping.id === opt.id}
                        onChange={() => setSelectedShipping(opt)}
                        className="accent-primary w-4 h-4 cursor-pointer"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-label-md text-label-md text-on-surface font-semibold">{opt.name}</span>
                        <span className="font-label-md text-label-md text-primary font-bold">
                          {opt.isFree ? 'Grátis' : `R$ ${opt.price.toFixed(2).replace('.', ',')}`}
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">Prazo estimado: {opt.days}</p>
                      <div className="flex items-center gap-1 mt-1 text-secondary font-label-sm text-label-sm">
                        <span className="material-symbols-outlined text-[14px]">nest_eco_leaf</span>
                        <span>{opt.description}</span>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </section>

            {/* Bottom Submit */}
            <div className="fixed bottom-0 left-0 w-full z-50 pb-safe bg-surface/90 backdrop-blur-xl shadow-[0_-4px_20px_rgba(44,37,35,0.06)] border-t border-outline-variant/20">
              <div className="px-margin-mobile pt-space-sm pb-space-md flex flex-col gap-space-xs max-w-lg mx-auto">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Total</span>
                    <span className="font-headline-sm text-headline-sm font-semibold text-on-surface">
                      R$ {total.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-secondary font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">verified</span>
                    <span>Frete: {selectedShipping?.name || 'Calculando'}</span>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full h-12 rounded-lg bg-primary hover:bg-primary-container active:scale-[0.99] text-on-primary font-label-lg text-label-lg tracking-wide flex items-center justify-center gap-space-sm shadow-[0_4px_16px_rgba(132,83,38,0.25)] transition-all font-semibold"
                >
                  <span>Continuar para Pagamento</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
