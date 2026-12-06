import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS, FREE_SHIPPING_THRESHOLD } from '../data/products';

const CartContext = createContext(null);

const STORAGE_KEYS = {
  CART: 'grao_de_luz_cart',
  COUPON: 'grao_de_luz_coupon',
  ADDRESS: 'grao_de_luz_address',
  SHIPPING: 'grao_de_luz_shipping',
  ORDERS: 'grao_de_luz_orders',
};

// Initial default items for preview and immediate testing
const DEFAULT_INITIAL_ITEMS = [
  {
    product: PRODUCTS[0], // Vela Oceano & Ametista Glow
    quantity: 1,
    id: PRODUCTS[0].id
  },
  {
    product: PRODUCTS[1], // Vela Pianezza Geleia de Morango
    quantity: 1,
    id: PRODUCTS[1].id
  }
];

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : DEFAULT_INITIAL_ITEMS;
    } catch {
      return DEFAULT_INITIAL_ITEMS;
    }
  });

  const [coupon, setCoupon] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COUPON);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [shippingAddress, setShippingAddress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ADDRESS);
      return saved ? JSON.parse(saved) : {
        fullName: 'Mariana Silva',
        email: 'mariana.silva@exemplo.com',
        phone: '(11) 98765-4321',
        cep: '01310-100',
        street: 'Avenida Paulista',
        number: '1578',
        complement: 'Apto 42',
        neighborhood: 'Bela Vista',
        city: 'São Paulo',
        state: 'SP',
      };
    } catch {
      return {};
    }
  });

  const [selectedShipping, setSelectedShipping] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SHIPPING);
      return saved ? JSON.parse(saved) : {
        id: 'standard',
        name: 'Envio Padrão (Correios PAC)',
        price: 0, // In São Paulo with default items subtotal ~119.80, will recalculate
        days: '3 a 6 dias úteis',
      };
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : [
        {
          id: 'GL-8429',
          date: '07 de Novembro, 2026',
          status: 'Em Criação & Cura',
          trackingCode: 'GL-BR-9283741',
          total: 112.31,
          itemsCount: 2,
          deliveryEstimate: '18 a 22 de Novembro',
          paymentMethod: 'Pix Confirmado',
        }
      ];
    } catch {
      return [];
    }
  });

  const [lastAddedProduct, setLastAddedProduct] = useState(null);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    if (coupon) localStorage.setItem(STORAGE_KEYS.COUPON, JSON.stringify(coupon));
    else localStorage.removeItem(STORAGE_KEYS.COUPON);
  }, [coupon]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ADDRESS, JSON.stringify(shippingAddress));
  }, [shippingAddress]);

  useEffect(() => {
    if (selectedShipping) localStorage.setItem(STORAGE_KEYS.SHIPPING, JSON.stringify(selectedShipping));
    else localStorage.removeItem(STORAGE_KEYS.SHIPPING);
  }, [selectedShipping]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  // Cart operations
  const addToCart = (product, quantity = 1, options = {}) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      }
      return [...prev, { product, quantity, id: product.id, ...options }];
    });
    setLastAddedProduct(product);
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId && item.id !== productId));
  };

  const updateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId || item.id === productId
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const applyCoupon = (code) => {
    const cleanCode = (code || '').trim().toUpperCase();
    if (cleanCode === 'BEMVINDA10') {
      const c = { code: 'BEMVINDA10', discountPercent: 10, label: '10% de desconto de boas-vindas' };
      setCoupon(c);
      return { success: true, message: 'Cupom BEMVINDA10 aplicado com 10% OFF!' };
    }
    if (cleanCode === 'LUZ15') {
      const c = { code: 'LUZ15', discountPercent: 15, label: '15% de desconto especial' };
      setCoupon(c);
      return { success: true, message: 'Cupom LUZ15 aplicado com 15% OFF!' };
    }
    if (cleanCode === 'FRETEGRATIS') {
      const c = { code: 'FRETEGRATIS', freeShipping: true, label: 'Frete Grátis Especial' };
      setCoupon(c);
      return { success: true, message: 'Cupom de Frete Grátis ativado!' };
    }
    return { success: false, message: 'Cupom inválido ou expirado.' };
  };

  const removeCoupon = () => {
    setCoupon(null);
  };

  // Financial calculations
  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = items.reduce(
    (sum, item) => sum + (item.product.price || 0) * item.quantity,
    0
  );

  let discount = 0;
  if (coupon && coupon.discountPercent) {
    discount = (subtotal * coupon.discountPercent) / 100;
  }

  const qualifiesForFreeShipping =
    subtotal >= FREE_SHIPPING_THRESHOLD || (coupon && coupon.freeShipping);

  let shippingCost = selectedShipping ? selectedShipping.price : 0;
  if (qualifiesForFreeShipping && selectedShipping && selectedShipping.id === 'standard') {
    shippingCost = 0;
  }

  const total = Math.max(0, subtotal - discount + shippingCost);

  const freeShippingMissing = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingPercent = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const placeOrder = (paymentDetails = {}) => {
    const newOrderId = 'GL-' + Math.floor(1000 + Math.random() * 9000);
    const trackingCode = 'GL-BR-' + Math.floor(1000000 + Math.random() * 9000000);
    const newOrder = {
      id: newOrderId,
      date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }),
      status: 'Em Criação & Cura',
      trackingCode,
      total,
      subtotal,
      shippingCost,
      discount,
      items: [...items],
      itemsCount: totalItemsCount,
      deliveryEstimate: '18 a 22 de Novembro',
      paymentMethod: paymentDetails.method || 'Pix Confirmado',
      address: { ...shippingAddress },
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  return (
    <CartContext.Provider
      value={{
        items,
        totalItemsCount,
        totalItems: totalItemsCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        discount,
        shippingCost,
        total,
        coupon,
        applyCoupon,
        removeCoupon,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        freeShippingMissing,
        freeShippingPercent,
        qualifiesForFreeShipping,
        shippingAddress,
        setShippingAddress,
        selectedShipping,
        setSelectedShipping,
        orders,
        placeOrder,
        lastAddedProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart deve ser usado dentro de um CartProvider');
  }
  return context;
}

