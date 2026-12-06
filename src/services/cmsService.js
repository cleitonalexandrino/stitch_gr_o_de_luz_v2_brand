// Serviço Centralizado de Conteúdo (CMS) - Ateliê Grão de Luz
// Suporta sistema de Rascunho (Draft) vs Publicado (Published)
// Permite edição de Pitches de venda, Banners, Produtos, WhatsApp e Chave Pix

import { PRODUCTS as INITIAL_PRODUCTS } from '../data/products';

const STORAGE_KEY_PUBLISHED = 'grao_de_luz_cms_published_v4';
const STORAGE_KEY_DRAFT = 'grao_de_luz_cms_draft_v4';
const STORAGE_KEY_USERS = 'grao_de_luz_cms_users_v4';

// Dados Padrão Iniciais do Site
export const DEFAULT_CMS_DATA = {
  // Pitches de Venda & Storytelling
  pitches: {
    heroBadge: 'Feito à Mão em São Paulo • 100% Cera Vegetal',
    heroTitle: 'Aqueça sua alma com a luz pura da natureza',
    heroSubtitle: 'Velas botânicas aromáticas com cera de coco, pavio de puro algodão e fragrâncias que transformam sua casa em um refúgio acolhedor.',
    heroCtaText: 'Explorar Catálogo',
    heroCtaLink: '/loja',
    storyQuote: 'Cada vela é derramada à mão em pequenos lotes com intenção de paz, afeto e presença.',
    storyAuthor: 'Ludimilla Galo • Mestra Artesã e Criadora',
    storyBio: 'O Ateliê Grão de Luz nasceu em São Paulo do desejo de desacelerar o ritmo do dia a dia e resgatar momentos sagrados de autocuidado através da chama e de aromas naturais da flora brasileira.',
    valuesBadge: 'Por que escolher Grão de Luz?',
    values: [
      {
        icon: 'spa',
        title: 'Cera 100% Vegetal',
        desc: 'Blend puro de coco, palma e arroz. Zero parafina ou derivados de petróleo.'
      },
      {
        icon: 'eco',
        title: 'Queima Limpa & Duradoura',
        desc: 'Pavio de algodão sem metais pesados. Não solta fuligem preta no ambiente.'
      },
      {
        icon: 'psychology_alt',
        title: 'Aromaterapia Autêntica',
        desc: 'Essências premium de perfumaria fina com pirâmides olfativas ricas e envolventes.'
      },
      {
        icon: 'favorite',
        title: 'Afeto em Cada Detalhe',
        desc: 'Lembrancinhas personalizadas para casamentos, batizados e presentes com carinho.'
      }
    ],
    whatsappPitch: 'Deseja um aroma exclusivo ou atendimento personalizado? Fale diretamente comigo no WhatsApp!'
  },

  // Banners & Imagens de Destaque
  banners: {
    heroDesktop: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1600&q=80',
    heroMobile: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80',
    promoBannerText: '✨ FRETE GRÁTIS NAS COMPRAS ACIMA DE R$ 99 PARA RAIO DE ATÉ 3KM • PAGAMENTO VIA PIX COM ATENDIMENTO HUMANIZADO',
    eventsBanner: '/images/vela-casamento-botanico.jpg',
    eventsTitle: 'Lembrancinhas Especiais & Eventos',
    eventsSubtitle: 'Casamentos, maternidade, batizados e presentes corporativos feitos sob medida para a sua história.'
  },

  // Carrossel de Velas em Destaque no Topo (Hero)
  heroCarousel: [
    {
      id: 'slide-oceano',
      badge: 'Edição Especial Artesanal',
      title: 'Vela Oceano & Ametista Glow',
      subtitle: 'Cristais naturais energizados com cera translúcida vegetal e aroma calmante de lavanda francesa.',
      price: 59.90,
      image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=80',
      link: '/produto/coracoes-rosas',
      productId: 'coracoes-rosas',
      active: true
    },
    {
      id: 'slide-morango',
      badge: 'Mais Desejada • Ateliê Botânico',
      title: 'Vela Pianezza Geleia de Morango',
      subtitle: 'Aroma doce e nostálgico de compota artesanal de morango silvestre, framboesa e baunilha com pavio duplo.',
      price: 49.90,
      image: '/images/vela-geleia-morango.jpg',
      link: '/produto/morango',
      productId: 'morango',
      active: true
    },
    {
      id: 'slide-casamento',
      badge: 'Lembrancinha de Eventos',
      title: 'Vela Casamento Rústico & Botânico',
      subtitle: 'Pote de vidro com flores secas da estação, laço em rami natural e tampa de cortiça personalizada.',
      price: 18.50,
      image: '/images/vela-casamento-botanico.jpg',
      link: '/orcamento-eventos',
      productId: 'vela-casamento',
      active: true
    },
    {
      id: 'slide-rechaud',
      badge: 'Coleção Rituais & Bem-Estar',
      title: 'Mini Velas Rechaud Botânicas (Kit 6 un)',
      subtitle: 'Velas aromáticas para rituais de banho, difusores cerâmicos e aconchego imediato com queima limpa.',
      price: 29.90,
      image: '/images/vela-rechaud-botanico.jpg',
      link: '/produto/rechaud',
      productId: 'rechaud',
      active: true
    }
  ],

  // Configurações de Contato & Pagamento Pix
  settings: {
    whatsappNumber: '5511922415893', // Formato DDI+DDD+Numero sem pontuação
    whatsappDisplay: '(11) 92241-5893',
    artisanName: 'Ludimilla Galo',
    artisanRole: 'Mestra Artesã & Proprietária',
    artisanAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    instagramUser: '@grao.de_luz',
    instagramUrl: 'https://www.instagram.com/grao.de_luz/',
    pixKey: '(11) 92241-5893',
    pixKeyType: 'TELEFONE',
    pixBeneficiary: 'Ludimilla Galo / Ateliê Grão de Luz',
    city: 'São Paulo Capital - SP'
  },

  // Catálogo de Produtos
  products: INITIAL_PRODUCTS,

  // Categorias / Coleções Oficiais do Ateliê
  categories: [
    'Velas Especiais & Rituais',
    'Coleção Frutada & Afeto',
    'Velas Românticas & Presentes',
    'Noivas & Eventos',
    'Difusores & Acessórios',
    'Maternidade & Família',
    'Velas Devocionais & Proteção'
  ],

  // Perguntas Frequentes & Cuidados Botânicos (FAQ)
  faq: [
    {
      id: 'faq-1',
      question: 'Por que escolher velas de cera 100% vegetal em vez de parafina?',
      shortAnswer: 'A cera 100% vegetal (blend de coco, palma e arroz) é um recurso natural renovável e biodegradável. Diferente da parafina comum — que é um subproduto derivado do petróleo e solta fuligem preta tóxica —, as velas vegetais proporcionam queima limpa, duram até 50% mais tempo e dispersam os óleos essenciais com fidelidade aromática superior.'
    },
    {
      id: 'faq-2',
      question: 'Como cuidar da minha vela para garantir uma queima uniforme e sem túnel?',
      shortAnswer: 'Na primeira queima, deixe a vela acesa até que toda a superfície da cera derreta de borda a borda (cerca de 1h30 a 2 horas). Isso cria a "memória da cera" e evita que ela afunde apenas no meio. Antes de cada novo acendimento, apare o pavio de algodão para 5mm para evitar fumaça e chama alta.'
    },
    {
      id: 'faq-3',
      question: 'Como funciona o pagamento via Pix e a compra pelo WhatsApp?',
      shortAnswer: 'Adicione suas velas à sacola ou clique em "Pedir no WhatsApp" em qualquer produto. Você será direcionado para conversar diretamente com a fundadora Ludimilla Galo. Ela confirmará seu pedido com carinho, fornecerá a chave Pix oficial do ateliê e cuidará do envio protegido para o seu endereço a partir de São Paulo Capital.'
    },
    {
      id: 'faq-4',
      question: 'As fragrâncias utilizadas são seguras e de boa fixação no ambiente?',
      shortAnswer: 'Sim. Utilizamos fragrâncias premium de perfumaria fina com pirâmides olfativas ricas (notas de saída, corpo e fundo) e óleos botânicos selecionados. Nossos produtos são livres de ftalatos e parabenos, oferecendo uma experiência de aromaterapia suave, segura e acolhedora.'
    },
    {
      id: 'faq-5',
      question: 'Vocês fazem velas personalizadas para lembrancinhas de casamento e eventos?',
      shortAnswer: 'Sim! Temos uma linha especial para noivas, batizados e eventos corporativos. Você pode escolher aromas exclusivos, fitas rústicas ou de cetim e tags personalizadas com o nome dos noivos ou homenageados. Oferecemos precificação progressiva com descontos especiais a partir de 30 unidades.'
    }
  ],

  // Metadados de versão
  version: 4,
  lastUpdated: new Date().toISOString(),
  lastPublishedAt: new Date().toISOString(),
  publishedBy: 'Ludimilla Galo (Dona)'
};

// Usuários do Painel Administrativo
export const DEFAULT_USERS = [
  {
    id: 'user-dona-1',
    name: 'Ludimilla Galo (Dona)',
    email: 'dona@graodeluz.com.br',
    role: 'dona', // Permissão total: publicar, gerenciar equipe, editar tudo
    createdAt: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'user-admin-cleiton',
    name: 'Cleiton Alexandrino (Administrador)',
    email: 'cleitonalexandrino@gmail.com',
    role: 'dona', // Permissão total de administrador (publicar no ar, gerenciar equipe, editar tudo)
    createdAt: '2026-01-02T00:00:00.000Z'
  },
  {
    id: 'user-editor-1',
    name: 'Mariana Silva (Assistente)',
    email: 'editor@graodeluz.com.br',
    role: 'editor', // Pode editar pitches, produtos e banners no rascunho, mas NÃO pode publicar diretamente no ar
    createdAt: '2026-01-15T00:00:00.000Z'
  }
];

// Helper seguro de leitura do localStorage
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.error('Erro ao ler localStorage', key, err);
    return fallback;
  }
}

// Helper seguro de gravação no localStorage
function writeStorage(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (err) {
    console.warn('Erro ao gravar localStorage', key, err);
    // Em caso de cota cheia no navegador, limpa versões antigas de rascunhos para liberar espaço
    try {
      ['grao_de_luz_cms_published_v2', 'grao_de_luz_cms_draft_v2', 'grao_de_luz_cms_published_v3', 'grao_de_luz_cms_draft_v3', 'grao_de_luz_cms_published', 'grao_de_luz_cms_draft'].forEach(k => {
        try { localStorage.removeItem(k); } catch (_) {}
      });
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }
}

// Substitui automaticamente URLs de placeholder antigas que não eram velas, sem apagar fotos personalizadas
function migrateLegacyPlaceholders(data) {
  if (!data) return data;
  const mapUrl = (url) => {
    if (typeof url !== 'string') return url;
    if (url.includes('photo-1572635196237-14b3f281503f')) return '/images/vela-geleia-morango.jpg';
    if (url.includes('photo-1519741497674-611481863552')) return '/images/vela-casamento-botanico.jpg';
    if (url.includes('photo-1509316975850-ff9c5deb0cd9')) return '/images/vela-rechaud-botanico.jpg';
    return url;
  };
  let changed = false;
  if (data.banners?.eventsBanner) {
    const next = mapUrl(data.banners.eventsBanner);
    if (next !== data.banners.eventsBanner) { data.banners.eventsBanner = next; changed = true; }
  }
  if (Array.isArray(data.heroCarousel)) {
    data.heroCarousel = data.heroCarousel.map(slide => {
      const next = mapUrl(slide.image);
      if (next !== slide.image) { changed = true; return { ...slide, image: next }; }
      return slide;
    });
  }
  if (Array.isArray(data.products)) {
    data.products = data.products.map(prod => {
      const next = mapUrl(prod.image);
      if (next !== prod.image) { changed = true; return { ...prod, image: next }; }
      return prod;
    });
  }
  return { data, changed };
}

export const cmsService = {
  // Retorna os dados que estão PUBLICADOS (o cliente final vê apenas isso)
  getPublished() {
    const data = readStorage(STORAGE_KEY_PUBLISHED, null);
    if (!data || data.settings?.artisanName !== 'Ludimilla Galo' || data.banners?.promoBannerText?.includes('199') || data.pitches?.heroBadge?.includes('Minas Gerais')) {
      writeStorage(STORAGE_KEY_PUBLISHED, DEFAULT_CMS_DATA);
      return DEFAULT_CMS_DATA;
    }
    // Garante retrocompatibilidade com campos novos como heroCarousel, categories e faq
    if (!data.heroCarousel) {
      data.heroCarousel = DEFAULT_CMS_DATA.heroCarousel;
    }
    if (!data.categories || !Array.isArray(data.categories) || data.categories.length === 0) {
      data.categories = DEFAULT_CMS_DATA.categories;
    }
    if (!data.faq || !Array.isArray(data.faq) || data.faq.length === 0) {
      data.faq = DEFAULT_CMS_DATA.faq;
    }
    const migrated = migrateLegacyPlaceholders(data);
    if (migrated.changed) writeStorage(STORAGE_KEY_PUBLISHED, migrated.data);
    return migrated.data;
  },

  // Retorna os dados do RASCUNHO (usado pela Dona e colaboradores no /admin)
  getDraft() {
    const draft = readStorage(STORAGE_KEY_DRAFT, null);
    if (!draft || draft.settings?.artisanName !== 'Ludimilla Galo' || draft.banners?.promoBannerText?.includes('199') || draft.pitches?.heroBadge?.includes('Minas Gerais')) {
      // Se não houver rascunho pendente válido, o rascunho espelha o publicado oficial
      const published = this.getPublished();
      writeStorage(STORAGE_KEY_DRAFT, published);
      return published;
    }
    // Garante retrocompatibilidade com campos novos como heroCarousel, categories e faq
    if (!draft.heroCarousel) {
      draft.heroCarousel = DEFAULT_CMS_DATA.heroCarousel;
    }
    if (!draft.categories || !Array.isArray(draft.categories) || draft.categories.length === 0) {
      draft.categories = DEFAULT_CMS_DATA.categories;
    }
    if (!draft.faq || !Array.isArray(draft.faq) || draft.faq.length === 0) {
      draft.faq = DEFAULT_CMS_DATA.faq;
    }
    const migrated = migrateLegacyPlaceholders(draft);
    if (migrated.changed) writeStorage(STORAGE_KEY_DRAFT, migrated.data);
    return migrated.data;
  },

  // Salva alterações no RASCUNHO (Não afeta o site no ar!)
  saveDraft(updatedFields, user) {
    const currentDraft = this.getDraft();
    const newDraft = {
      ...currentDraft,
      ...updatedFields,
      lastDraftSavedAt: new Date().toISOString(),
      draftSavedBy: user ? `${user.name} (${user.role})` : 'Usuário Admin',
      hasUnpublishedChanges: true
    };
    writeStorage(STORAGE_KEY_DRAFT, newDraft);
    return newDraft;
  },

  // Publica o Rascunho no Site ao vivo (Apenas 'dona' tem permissão!)
  publishDraft(user) {
    if (!user || user.role !== 'dona') {
      throw new Error('Apenas a Dona do site tem autorização para publicar alterações no ar.');
    }
    const currentDraft = this.getDraft();
    const publishedPayload = {
      ...currentDraft,
      hasUnpublishedChanges: false,
      lastPublishedAt: new Date().toISOString(),
      publishedBy: `${user.name} (${user.role})`
    };
    writeStorage(STORAGE_KEY_PUBLISHED, publishedPayload);
    writeStorage(STORAGE_KEY_DRAFT, publishedPayload);
    return publishedPayload;
  },

  // Descarta o Rascunho e restaura o que está no ar
  discardDraft() {
    const published = this.getPublished();
    writeStorage(STORAGE_KEY_DRAFT, published);
    return published;
  },

  // Retorna todas as categorias ativas
  getCategories(isDraft = false) {
    const data = isDraft ? this.getDraft() : this.getPublished();
    if (data.categories && Array.isArray(data.categories) && data.categories.length > 0) {
      return data.categories;
    }
    const derived = [...new Set((data.products || []).map(p => p.category).filter(Boolean))];
    return derived.length > 0 ? derived : DEFAULT_CMS_DATA.categories;
  },

  // Adiciona nova categoria
  addCategory(newCategory, user, autoPublish = true) {
    const cleanName = (newCategory || '').trim();
    if (!cleanName) throw new Error('O nome da categoria não pode ser vazio.');

    const draft = this.getDraft();
    const currentCats = draft.categories || DEFAULT_CMS_DATA.categories;
    if (currentCats.some(c => c.toLowerCase() === cleanName.toLowerCase())) {
      throw new Error(`A categoria "${cleanName}" já existe.`);
    }

    const updatedCategories = [...currentCats, cleanName];
    const newDraft = this.saveDraft({ categories: updatedCategories }, user);

    if (autoPublish) {
      const actingUser = (user && user.role === 'dona') ? user : { name: user?.name || 'Administrador', role: 'dona' };
      this.publishDraft(actingUser);
    }
    return newDraft;
  },

  // Edita / Renomeia categoria existente e atualiza produtos vinculados
  renameCategory(oldCategory, newCategory, user, autoPublish = true) {
    const oldClean = (oldCategory || '').trim();
    const newClean = (newCategory || '').trim();
    if (!oldClean || !newClean) throw new Error('Nome de categoria inválido.');
    if (oldClean.toLowerCase() === newClean.toLowerCase()) return this.getDraft();

    const draft = this.getDraft();
    const currentCats = draft.categories || DEFAULT_CMS_DATA.categories;
    const updatedCategories = currentCats.map(c => c === oldClean ? newClean : c);

    // Atualiza automaticamente todos os produtos com a categoria renomeada
    const updatedProducts = (draft.products || []).map(p => {
      if (p.category === oldClean) {
        return { ...p, category: newClean };
      }
      return p;
    });

    // Atualiza slides do carrossel vinculados
    const updatedCarousel = (draft.heroCarousel || []).map(s => {
      if (s.badge === oldClean) {
        return { ...s, badge: newClean };
      }
      return s;
    });

    const newDraft = this.saveDraft({
      categories: updatedCategories,
      products: updatedProducts,
      heroCarousel: updatedCarousel
    }, user);

    if (autoPublish) {
      const actingUser = (user && user.role === 'dona') ? user : { name: user?.name || 'Administrador', role: 'dona' };
      this.publishDraft(actingUser);
    }
    return newDraft;
  },

  // Exclui categoria e reatribui velas vinculadas
  deleteCategory(categoryToDelete, fallbackCategory = '', user, autoPublish = true) {
    const cleanToDelete = (categoryToDelete || '').trim();
    if (!cleanToDelete) throw new Error('Categoria inválida para exclusão.');

    const draft = this.getDraft();
    const currentCats = draft.categories || DEFAULT_CMS_DATA.categories;
    const updatedCategories = currentCats.filter(c => c !== cleanToDelete);

    const fallback = (fallbackCategory || '').trim() || (updatedCategories[0] || 'Velas Botânicas');

    // Reatribui produtos vinculados para a categoria de destino
    const updatedProducts = (draft.products || []).map(p => {
      if (p.category === cleanToDelete) {
        return { ...p, category: fallback };
      }
      return p;
    });

    const updatedCarousel = (draft.heroCarousel || []).map(s => {
      if (s.badge === cleanToDelete) {
        return { ...s, badge: fallback };
      }
      return s;
    });

    const newDraft = this.saveDraft({
      categories: updatedCategories,
      products: updatedProducts,
      heroCarousel: updatedCarousel
    }, user);

    if (autoPublish) {
      const actingUser = (user && user.role === 'dona') ? user : { name: user?.name || 'Administrador', role: 'dona' };
      this.publishDraft(actingUser);
    }
    return newDraft;
  },

  // Atualiza a lista completa de perguntas frequentes (FAQ)
  updateFaq(faqList, user, autoPublish = true) {
    const newDraft = this.saveDraft({ faq: faqList }, user);
    if (autoPublish) {
      const actingUser = (user && user.role === 'dona') ? user : { name: user?.name || 'Administrador', role: 'dona' };
      this.publishDraft(actingUser);
    }
    return newDraft;
  },

  // Adiciona nova pergunta ao FAQ
  addFaqItem(item, user, autoPublish = true) {
    const draft = this.getDraft();
    const currentFaq = draft.faq || DEFAULT_CMS_DATA.faq;
    const newItem = {
      id: `faq-${Date.now()}`,
      question: item.question?.trim() || 'Nova Pergunta',
      shortAnswer: item.shortAnswer?.trim() || 'Resposta informativa sobre as velas botânicas.'
    };
    const updated = [...currentFaq, newItem];
    return this.updateFaq(updated, user, autoPublish);
  },

  // Edita pergunta existente
  editFaqItem(faqId, updatedFields, user, autoPublish = true) {
    const draft = this.getDraft();
    const currentFaq = draft.faq || DEFAULT_CMS_DATA.faq;
    const updated = currentFaq.map(item => {
      if (item.id === faqId || item.question === faqId) {
        return { ...item, ...updatedFields };
      }
      return item;
    });
    return this.updateFaq(updated, user, autoPublish);
  },

  // Exclui pergunta do FAQ
  deleteFaqItem(faqId, user, autoPublish = true) {
    const draft = this.getDraft();
    const currentFaq = draft.faq || DEFAULT_CMS_DATA.faq;
    const updated = currentFaq.filter(item => item.id !== faqId && item.question !== faqId);
    return this.updateFaq(updated, user, autoPublish);
  },

  // Usuários do sistema
  getUsers() {
    const users = readStorage(STORAGE_KEY_USERS, null);
    if (!users) {
      writeStorage(STORAGE_KEY_USERS, DEFAULT_USERS);
      return DEFAULT_USERS;
    }
    // Garante que Cleiton Alexandrino e Ludimilla Galo estejam presentes
    let updated = [...users];
    if (!updated.some(u => u.email.toLowerCase() === 'cleitonalexandrino@gmail.com')) {
      updated = [DEFAULT_USERS[1], ...updated];
      writeStorage(STORAGE_KEY_USERS, updated);
    }
    return updated;
  },

  addUser(newUser, actingUser) {
    if (!actingUser || actingUser.role !== 'dona') {
      throw new Error('Apenas a Dona pode cadastrar novos usuários na equipe.');
    }
    const users = this.getUsers();
    const updated = [...users, {
      ...newUser,
      id: `user-${Date.now()}`,
      createdAt: new Date().toISOString()
    }];
    writeStorage(STORAGE_KEY_USERS, updated);
    return updated;
  },

  deleteUser(userId, actingUser) {
    if (!actingUser || actingUser.role !== 'dona') {
      throw new Error('Apenas a Dona pode remover colaboradores.');
    }
    const users = this.getUsers().filter(u => u.id !== userId);
    writeStorage(STORAGE_KEY_USERS, users);
    return users;
  },

  // Gera link do WhatsApp com mensagem pré-formatada para um produto específico
  generateProductWhatsAppUrl(product, settings) {
    const phone = (settings?.whatsappNumber || '5511922415893').replace(/\D/g, '');
    const priceFormatted = Number(product.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    
    const message = `Olá ${settings?.artisanName || 'Ludimilla'}! 🕯️\n\n` +
      `Estava visitando o ateliê *Grão de Luz* e me encantei por esta vela:\n\n` +
      `✨ *${product.title}*\n` +
      `💰 *Valor:* ${priceFormatted}\n` +
      `🌸 *Coleção:* ${product.category || 'Ateliê Botânico'}\n\n` +
      `Gostaria de combinar os detalhes e realizar o pagamento via *Pix* com você!\n\n` +
      `Como podemos finalizar? Muito obrigado(a)!`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  },

  // Gera link do WhatsApp para fechar um carrinho inteiro
  generateCartWhatsAppUrl(cartItems, cartTotal, settings) {
    const phone = (settings?.whatsappNumber || '5511922415893').replace(/\D/g, '');
    const totalFormatted = Number(cartTotal).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    let itemsList = cartItems.map(item => {
      const itemSubtotal = (item.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
      return `• ${item.quantity}x *${item.title}* (${itemSubtotal})`;
    }).join('\n');

    const message = `Olá ${settings?.artisanName || 'Ludimilla'}! 🕯️✨\n\n` +
      `Estava montando meu pedido no site do ateliê *Grão de Luz* e gostaria de fechar diretamente com você pelo WhatsApp:\n\n` +
      `📦 *Itens Escolhidos:*\n${itemsList}\n\n` +
      `💵 *Total do Pedido:* ${totalFormatted}\n` +
      `💳 *Forma de Pagamento:* Pix\n\n` +
      `Poderia me enviar a chave Pix e confirmar o envio? Aguardo com carinho!`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }
};

