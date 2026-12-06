import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

export default function ItemAdicionadoPage() {
  const navigate = useNavigate();
  const {
    lastAddedProduct,
    subtotal,
    freeShippingMissing,
    freeShippingPercent,
    qualifiesForFreeShipping,
  } = useCart();

  const product = lastAddedProduct || PRODUCTS[0];

  return (
    <div className="bg-surface font-body-md text-on-surface antialiased flex flex-col min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 pt-safe bg-surface/85 backdrop-blur-xl shadow-[0_1px_12px_rgba(132,83,38,0.06)]">
        <div className="h-16 px-gutter-mobile flex items-center justify-between">
          <div className="flex items-center gap-space-xs">
            <button
              aria-label="Voltar"
              className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
              onClick={() => navigate(-1)}
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
            <h1 className="font-headline-sm text-headline-sm text-on-surface tracking-tight truncate max-w-[200px]">
              Item na Sacola
            </h1>
          </div>
          <div className="flex items-center gap-space-xs">
            <button
              onClick={() => navigate('/carrinho')}
              className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors relative"
            >
              <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex flex-col relative w-full pt-16 bg-surface min-h-screen">
        <div className="flex flex-col w-full relative min-h-full">
          {/* Backdrop Simulated Ambient Product Details */}
          <div className="w-full px-gutter-mobile pt-space-xs pb-space-lg flex flex-col gap-space-md opacity-35 filter blur-[2px] pointer-events-none select-none max-w-lg mx-auto">
            <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-surface-container relative">
              <img alt={product.title} className="w-full h-full object-cover" src={product.image} />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dim/70 to-transparent"></div>
            </div>
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                Edição Botânica Feita à Mão
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface">{product.title}</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                R$ {product.price?.toFixed(2).replace('.', ',')}
              </p>
            </div>
          </div>

          {/* Translucent Scrim Overlay */}
          <div
            className="fixed inset-0 z-40 bg-on-background/55 backdrop-blur-[3px] transition-opacity duration-300"
            onClick={() => navigate(-1)}
          ></div>

          {/* Bottom Sheet Drawer Container */}
          <aside
            aria-labelledby="drawerHeading"
            aria-modal="true"
            className="fixed inset-x-0 bottom-0 z-50 max-w-lg mx-auto flex flex-col bg-surface-bright rounded-t-[28px] shadow-2xl transition-transform duration-300 max-h-[92vh] overflow-hidden border-t border-outline-variant/30"
            role="dialog"
          >
            {/* Drag Handle & Close Header */}
            <div className="w-full pt-space-sm px-gutter-mobile flex flex-col items-center relative select-none">
              <div className="w-12 h-1 rounded-full bg-outline-variant/60 mb-space-xs"></div>
              <button
                aria-label="Fechar gaveta da sacola"
                className="absolute right-4 top-3 w-9 h-9 rounded-full bg-surface-container-high/60 hover:bg-surface-container-highest flex items-center justify-center text-on-surface-variant transition-colors"
                onClick={() => navigate(-1)}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            {/* Scrollable Drawer Body */}
            <div className="flex flex-col px-gutter-mobile pb-space-2xl overflow-y-auto space-y-space-md">
              {/* Feedback Success Headline */}
              <div className="flex items-start gap-space-sm pt-space-xs">
                <div className="w-10 h-10 rounded-full bg-secondary-container/70 flex items-center justify-center shrink-0 text-secondary shadow-sm">
                  <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    check
                  </span>
                </div>
                <div className="flex flex-col">
                  <h2 className="font-headline-sm text-headline-sm text-on-surface leading-tight" id="drawerHeading">
                    Adicionado à sua Sacola!
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5 mt-0.5">
                    Seu ritual aromático está ganhando vida <span className="text-primary-container">✨</span>
                  </p>
                </div>
              </div>

              {/* Free Shipping Goal Progress Card */}
              <div className="w-full bg-surface-container-low rounded-xl p-space-sm flex flex-col gap-2">
                <div className="flex items-center justify-between font-label-md text-label-md">
                  <span className="flex items-center gap-1.5 text-on-surface">
                    <span className="material-symbols-outlined text-[17px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                      local_shipping
                    </span>
                    {qualifiesForFreeShipping ? (
                      <span className="text-secondary font-semibold">Você ganhou Frete Grátis! 🎉</span>
                    ) : (
                      <>
                        Faltam <strong className="text-primary">R$ {freeShippingMissing.toFixed(2).replace('.', ',')}</strong> para <strong className="text-secondary">Frete Grátis</strong>
                      </>
                    )}
                  </span>
                  <span className="text-on-surface-variant text-[11px] font-bold">{freeShippingPercent}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary-container via-primary to-secondary transition-all duration-700"
                    style={{ width: `${freeShippingPercent}%` }}
                  ></div>
                </div>
              </div>

              {/* Recently Added Product Card */}
              <div className="w-full bg-surface-container-lowest rounded-xl p-space-sm shadow-sm flex flex-col gap-space-xs">
                <div className="flex gap-space-sm">
                  <div className="w-20 h-24 rounded-lg overflow-hidden bg-surface-container shrink-0 relative">
                    <img alt={product.title} className="w-full h-full object-cover" src={product.image} />
                  </div>
                  <div className="flex flex-col justify-between flex-1 min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h3 className="font-label-lg text-label-lg text-on-surface font-semibold truncate leading-snug">
                          {product.title}
                        </h3>
                        <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant shrink-0">
                          1 un
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5 line-clamp-2 leading-tight">
                        {product.subtitle || product.waxType}
                      </p>
                    </div>
                    <div className="flex items-baseline justify-between pt-1">
                      <div>
                        <span className="font-label-lg text-label-lg text-primary font-semibold">
                          R$ {product.price?.toFixed(2).replace('.', ',')}
                        </span>
                        <span className="font-body-sm text-outline-variant text-[11px] block">
                          em até 3x de R$ {(product.price / 3).toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Drawer Actions */}
              <div className="flex flex-col gap-2 pt-2">
                <button
                  onClick={() => navigate('/carrinho')}
                  className="w-full py-3.5 px-4 rounded-xl bg-primary text-on-primary font-label-lg font-semibold flex items-center justify-center gap-2 shadow-md hover:bg-primary-container transition-all"
                >
                  <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
                  <span>Ver Sacola &amp; Finalizar Compra (R$ {subtotal.toFixed(2).replace('.', ',')})</span>
                </button>
                <button
                  onClick={() => navigate('/loja')}
                  className="w-full py-3 px-4 rounded-xl bg-surface-container-high text-on-surface font-label-md font-semibold hover:bg-surface-container-highest transition-colors"
                >
                  Continuar Escolhendo Velas
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
