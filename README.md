# Grão de Luz - E-Commerce de Velas Artesanais & Rituais

Aplicação desenvolvida em **Vite + React + Tailwind CSS** convertida a partir das telas de design exportadas do **Google Stitch**.

## 🚀 Tecnologias

- **React 18** (com Code Splitting via `lazy` e `Suspense`)
- **React Router v6** (rotas integradas para todo o funil de compra e catálogo)
- **Tailwind CSS v3** (tokens e paleta do design system *Warm Botanical Glow*)
- **Google Fonts** (*Playfair Display* e *Plus Jakarta Sans*)
- **Google Material Symbols Outlined**
- **Vite 6**

## 📂 Telas e Rotas

### Início & Vitrine
- `/` - Página Inicial (Landing Page Mobile)
- `/loja` (ou `/catalogo`) - Catálogo & Loja de Velas Artesanais
- `/rituais` - Velas Artesanais & Rituais de Bem-Estar

### Produtos
- `/produto/morango` - Vela Aromática Pianezza Geleia de Morango
- `/produto/coracoes-rosas` - Vela Aromática Gel & Corações Rosas
- `/produto/casamento` - Vela Aromática Lembrancinha de Casamento & Bodas
- `/produto/rechaud` - Kit Réchaud Cerâmica Artesanal & Cera Aromática
- `/produto/cha-revelacao` - Vela Ursinho Afeto (Chá Revelação / Maternidade)
- `/produto/nossa-senhora` - Vela Aromática Luminária Nossa Senhora Aparecida

### Funil de Compra
- `/item-adicionado` - Modal / Drawer de Item Adicionado à Sacola com meta de frete
- `/carrinho` (ou `/sacola`) - Minha Sacola Aromática, cupons e resumo do pedido
- `/checkout/identificacao` (ou `/checkout`) - Etapa 1: Dados do Cliente e Endereço de Entrega
- `/checkout/pagamento` - Etapa 2: Pagamento (PIX com QR Code, Cartão e Boleto)
- `/pedido-confirmado` - Sucesso do Pedido com código de rastreamento e linha do tempo

### Atendimento & Personalização
- `/meus-pedidos` - Histórico de Pedidos & Linha do Tempo de Rastreamento
- `/orcamento-eventos` (ou `/noivas`) - Simulador e formulário de orçamento para noivas, bodas e lembrancinhas
- `/solicitacao-enviada` - Confirmação do envio do orçamento com contato direto

## 🧭 Navegador Rápido de Telas
Em qualquer tela da aplicação, clique no botão flutuante **"Telas Stitch (17)"** no canto inferior direito para navegar com 1 clique para qualquer tela do projeto.

## 🛠️ Como Executar

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Gerar build de produção
npm run build

# Pré-visualizar o build
npm run preview
```

