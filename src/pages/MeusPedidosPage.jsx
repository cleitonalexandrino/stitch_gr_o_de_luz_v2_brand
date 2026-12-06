import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import MainFooter from '../components/layout/MainFooter';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useCms } from '../context/CmsContext';

export default function MeusPedidosPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const { orders } = useCart();
  const { cms } = useCms();

  const [activeFilter, setActiveFilter] = useState('all');

  const filteredOrders = orders.filter((order) => {
    if (activeFilter === 'pending') return order.status !== 'Entregue';
    if (activeFilter === 'delivered') return order.status === 'Entregue';
    return true;
  });

  const phone = (cms?.settings?.whatsappNumber || '5531998765432').replace(/\D/g, '');

  const handleCopy = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      toast.show(`Código ${code} copiado!`, 'success');
    }
  };

  return (
    <div className="bg-surface text-on-surface flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        
        {/* Cabeçalho */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-outline-variant/30 mb-8">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-primary block mb-1">
              Ateliê Botânico Grão de Luz
            </span>
            <h1 className="font-serif text-2xl sm:text-4xl font-bold text-on-surface">
              Meus Pedidos &amp; Rastreamento
            </h1>
          </div>
          <Link
            to="/loja"
            className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span className="material-symbols-outlined text-sm">storefront</span>
            <span>Ver Catálogo de Velas</span>
          </Link>
        </div>

        {/* Filtros de Status */}
        <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeFilter === 'all'
                ? 'bg-primary text-on-primary shadow-xs'
                : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Todos ({orders.length})
          </button>
          <button
            onClick={() => setActiveFilter('pending')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeFilter === 'pending'
                ? 'bg-primary text-on-primary shadow-xs'
                : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Em Preparação
          </button>
          <button
            onClick={() => setActiveFilter('delivered')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeFilter === 'delivered'
                ? 'bg-primary text-on-primary shadow-xs'
                : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Entregues
          </button>
        </div>

        {/* Lista de Pedidos */}
        {filteredOrders.length === 0 ? (
          <div className="text-center py-16 px-6 bg-surface-container-low rounded-3xl border border-outline-variant/40 space-y-3">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant">inventory_2</span>
            <h3 className="font-serif font-bold text-lg text-on-surface">Nenhum pedido encontrado</h3>
            <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
              Quando você realiza uma compra, seu pedido fica salvo aqui para acompanhamento do feitio artesanal e rastreamento.
            </p>
            <Link
              to="/loja"
              className="mt-2 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-on-primary text-xs font-semibold shadow-xs"
            >
              <span>Ir às Compras</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((order) => {
              const artisanName = cms?.settings?.artisanName || 'Ludimilla';
              const whatsappOrderUrl = `https://wa.me/${phone}?text=${encodeURIComponent(`Olá ${artisanName}! Gostaria de acompanhar o andamento do meu pedido *${order.id}* do Ateliê Grão de Luz.`)}`;

              return (
                <div
                  key={order.id}
                  className="p-6 rounded-3xl bg-surface-container-low border border-outline-variant/40 shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-outline-variant/30">
                    <div className="flex items-center gap-3">
                      <span className="font-serif font-bold text-base text-on-surface">
                        Pedido {order.id}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-300">
                        {order.status || 'Em Feitio Artesanal'}
                      </span>
                    </div>
                    <span className="text-xs text-on-surface-variant">
                      Data: {new Date(order.date).toLocaleDateString('pt-BR')}
                    </span>
                  </div>

                  {/* Itens do Pedido */}
                  <div className="space-y-2">
                    {order.items?.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs py-1">
                        <span className="text-on-surface">
                          {item.quantity}x <strong>{item.title}</strong>
                        </span>
                        <span className="font-medium text-on-surface-variant">
                          {Number(item.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-outline-variant/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-on-surface-variant block">Valor Total:</span>
                      <span className="font-serif text-xl font-bold text-primary">
                        {Number(order.total).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      {order.trackingCode && (
                        <button
                          onClick={() => handleCopy(order.trackingCode)}
                          className="px-3 py-2 rounded-xl bg-surface border border-outline-variant/40 text-xs font-medium text-on-surface hover:bg-surface-container flex items-center gap-1.5"
                        >
                          <span className="material-symbols-outlined text-sm">content_copy</span>
                          <span>Rastreio: {order.trackingCode}</span>
                        </button>
                      )}

                      <a
                        href={whatsappOrderUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs flex items-center justify-center gap-1.5"
                      >
                        <span className="material-symbols-outlined text-sm">chat</span>
                        <span>Falar no WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </main>

      <MainFooter />
    </div>
  );
}
