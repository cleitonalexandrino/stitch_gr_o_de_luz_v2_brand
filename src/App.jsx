import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import ScreenNavModal from './components/ScreenNavModal';
import AdminDraftBanner from './components/admin/AdminDraftBanner';
import BottomTabBar from './components/layout/BottomTabBar';

// Lazy-loaded Public Pages
const LandingPage = lazy(() => import('./pages/LandingPage'));
const LojaPage = lazy(() => import('./pages/LojaPage'));
const RituaisPage = lazy(() => import('./pages/RituaisPage'));
const ProdutoMorangoPage = lazy(() => import('./pages/ProdutoMorangoPage'));
const ProdutoCoracoesRosasPage = lazy(() => import('./pages/ProdutoCoracoesRosasPage'));
const ProdutoCasamentoPage = lazy(() => import('./pages/ProdutoCasamentoPage'));
const ProdutoRechaudPage = lazy(() => import('./pages/ProdutoRechaudPage'));
const ProdutoChaRevelacaoPage = lazy(() => import('./pages/ProdutoChaRevelacaoPage'));
const ProdutoNossaSenhoraPage = lazy(() => import('./pages/ProdutoNossaSenhoraPage'));
const ItemAdicionadoPage = lazy(() => import('./pages/ItemAdicionadoPage'));
const CarrinhoPage = lazy(() => import('./pages/CarrinhoPage'));
const CheckoutEntregaPage = lazy(() => import('./pages/CheckoutEntregaPage'));
const CheckoutPagamentoPage = lazy(() => import('./pages/CheckoutPagamentoPage'));
const PedidoConfirmadoPage = lazy(() => import('./pages/PedidoConfirmadoPage'));
const MeusPedidosPage = lazy(() => import('./pages/MeusPedidosPage'));
const OrcamentoEventosPage = lazy(() => import('./pages/OrcamentoEventosPage'));
const SolicitacaoEnviadaPage = lazy(() => import('./pages/SolicitacaoEnviadaPage'));

// Lazy-loaded Admin Pages
const AdminPage = lazy(() => import('./pages/admin/AdminPage'));
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));

function PageLoader() {
  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center gap-3">
      <div className="w-10 h-10 rounded-full border-3 border-primary/20 border-t-primary animate-spin"></div>
      <span className="font-label-md text-sm text-on-surface-variant animate-pulse">
        Carregando Grão de Luz...
      </span>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface selection:bg-primary/20 selection:text-primary">
      {/* Banner de Rascunho / Gestão visível apenas quando logado */}
      <AdminDraftBanner />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Início & Vitrine */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/loja" element={<LojaPage />} />
          <Route path="/catalogo" element={<Navigate to="/loja" replace />} />
          <Route path="/rituais" element={<RituaisPage />} />

          {/* Produtos */}
          <Route path="/produto/morango" element={<ProdutoMorangoPage />} />
          <Route path="/produto/coracoes-rosas" element={<ProdutoCoracoesRosasPage />} />
          <Route path="/produto/casamento" element={<ProdutoCasamentoPage />} />
          <Route path="/produto/rechaud" element={<ProdutoRechaudPage />} />
          <Route path="/produto/cha-revelacao" element={<ProdutoChaRevelacaoPage />} />
          <Route path="/produto/nossa-senhora" element={<ProdutoNossaSenhoraPage />} />

          {/* Fluxo de Compra */}
          <Route path="/item-adicionado" element={<ItemAdicionadoPage />} />
          <Route path="/carrinho" element={<CarrinhoPage />} />
          <Route path="/sacola" element={<Navigate to="/carrinho" replace />} />
          <Route path="/checkout/identificacao" element={<CheckoutEntregaPage />} />
          <Route path="/checkout" element={<Navigate to="/checkout/identificacao" replace />} />
          <Route path="/checkout/pagamento" element={<CheckoutPagamentoPage />} />
          <Route path="/pedido-confirmado" element={<PedidoConfirmadoPage />} />

          {/* Atendimento & Orçamentos */}
          <Route path="/meus-pedidos" element={<MeusPedidosPage />} />
          <Route path="/orcamento-eventos" element={<OrcamentoEventosPage />} />
          <Route path="/noivas" element={<Navigate to="/orcamento-eventos" replace />} />
          <Route path="/solicitacao-enviada" element={<SolicitacaoEnviadaPage />} />

          {/* Área Administrativa da Dona & Equipe */}
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>

      {/* Barra de Navegação Inferior para Mobile (oculta nas rotas administrativas) */}
      {!isAdminRoute && <BottomTabBar />}

      {/* Seletor Rápido de Telas para Inspeção Visual */}
      <ScreenNavModal />
    </div>
  );
}
