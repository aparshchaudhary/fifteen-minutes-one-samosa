import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  ScreenType,
  ViewRole,
  CategoryType,
  PaymentMethod,
  CartItem,
  Order,
  OrderStatus,
  MenuItem
} from '../types';
import { MENU_ITEMS } from '../data/menuData';

interface OrderContextType {
  // Navigation & Role
  currentScreen: ScreenType;
  currentRole: ViewRole;
  activeNavTab: string;
  isVendorLoggedIn: boolean;
  navigateTo: (screen: ScreenType) => void;
  setCurrentRole: (role: ViewRole) => void;
  setActiveNavTab: (tab: string) => void;
  setVendorLoggedIn: (val: boolean) => void;

  // Menu & Filter
  selectedCategory: CategoryType;
  searchQuery: string;
  setSelectedCategory: (cat: CategoryType) => void;
  setSearchQuery: (query: string) => void;

  // Cart
  cart: CartItem[];
  cartSubtotal: number;
  cartPlatformFee: number;
  cartTotal: number;
  totalCartItemCount: number;
  addToCart: (item: MenuItem) => void;
  updateCartQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;

  // Orders
  orders: Order[];
  currentOrder: Order | null;
  currentOrderId: string | null;
  placeOrder: (studentName: string, rollNumber: string, paymentMethod: PaymentMethod) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus, rejectionReason?: string) => void;
  advanceTrackingStage: (orderId?: string) => void;
  markAsPickedUp: (orderId?: string) => void;
  submitFeedback: (orderId: string, rating: number, comment: string, tags: string[]) => void;
  loadOrderForTracking: (orderId: string) => void;
  reorderItems: (order: Order) => void;
  resetDemoData: () => void;

  // Student default info
  studentInfo: { name: string; roll: string };
  setStudentInfo: React.Dispatch<React.SetStateAction<{ name: string; roll: string }>>;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

const LOCAL_STORAGE_ORDERS_KEY = 'lpu_canteen_orders_v2';
const LOCAL_STORAGE_CART_KEY = 'lpu_canteen_cart_v2';
const LOCAL_STORAGE_CURRENT_ID_KEY = 'lpu_canteen_curr_order_id_v2';
const LOCAL_STORAGE_TOKEN_SEED_KEY = 'lpu_canteen_token_seed_v2';

// Realistic sample orders so the prototype has rich data immediately
const SAMPLE_ORDERS: Order[] = [
  {
    id: 'ord-101',
    token: 'A128',
    studentName: 'Aarav Sharma',
    rollNumber: '12019483',
    items: [
      {
        id: 'samosa-2',
        name: 'Samosa (2 pcs)',
        price: 20,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80'
      },
      {
        id: 'masala-maggi',
        name: 'Masala Maggi',
        price: 40,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=400&q=80'
      }
    ],
    subtotal: 60,
    platformFee: 0,
    total: 60,
    paymentMethod: 'upi',
    paymentStatus: 'paid',
    status: 'almost_ready',
    placedTime: '9:41 AM',
    updatedTime: '9:48 AM',
    estimatedMinutes: '10-12',
    counter: 'Counter 2 (Express Food Court)'
  },
  {
    id: 'ord-102',
    token: 'A129',
    studentName: 'Simran Kaur',
    rollNumber: '12018842',
    items: [
      {
        id: 'paneer-roll',
        name: 'Paneer Roll',
        price: 60,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=400&q=80'
      },
      {
        id: 'cold-coffee',
        name: 'Cold Coffee',
        price: 50,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=400&q=80'
      }
    ],
    subtotal: 110,
    platformFee: 0,
    total: 110,
    paymentMethod: 'campus_wallet',
    paymentStatus: 'paid',
    status: 'preparing',
    placedTime: '9:43 AM',
    updatedTime: '9:45 AM',
    estimatedMinutes: '8-10',
    counter: 'Counter 2 (Express Food Court)'
  },
  {
    id: 'ord-100',
    token: 'A127',
    studentName: 'Rohan Verma',
    rollNumber: '12020112',
    items: [
      {
        id: 'veg-burger',
        name: 'Veg Burger',
        price: 50,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80'
      }
    ],
    subtotal: 50,
    platformFee: 0,
    total: 50,
    paymentMethod: 'cash',
    paymentStatus: 'pay_at_counter',
    status: 'completed',
    placedTime: '9:25 AM',
    updatedTime: '9:38 AM',
    estimatedMinutes: '6-8',
    counter: 'Counter 2 (Express Food Court)',
    feedback: {
      rating: 5,
      comment: 'Super fast pickup between lecture transition. Loved it!',
      tags: ['⚡ Fast Pickup', '🔥 Hot & Fresh'],
      date: 'Today, 9:39 AM'
    }
  }
];

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  const [currentRole, setCurrentRole] = useState<ViewRole>('student');
  const [activeNavTab, setActiveNavTab] = useState<string>('home');
  const [isVendorLoggedIn, setVendorLoggedIn] = useState<boolean>(true); // demo mode: pre-authenticated

  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [studentInfo, setStudentInfo] = useState<{ name: string; roll: string }>({
    name: 'Aarav Sharma',
    roll: '12019483'
  });

  // Cart initialization
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CART_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed parsing cart from localStorage', e);
    }
    // Default initial cart matching reference mockup
    return [
      {
        id: 'samosa-2',
        name: 'Samosa (2 pcs)',
        price: 20,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80'
      },
      {
        id: 'masala-maggi',
        name: 'Masala Maggi',
        price: 40,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=400&q=80'
      }
    ];
  });

  // Orders array initialization
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_ORDERS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Failed parsing orders from localStorage', e);
    }
    return SAMPLE_ORDERS;
  });

  // Current active tracking order ID
  const [currentOrderId, setCurrentOrderId] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CURRENT_ID_KEY);
      if (saved) return saved;
    } catch {
      // ignore
    }
    return 'ord-101'; // Default to A128
  });

  // Token counter seed
  const [tokenCounter, setTokenCounter] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_TOKEN_SEED_KEY);
      if (saved) return parseInt(saved, 10);
    } catch {
      // ignore
    }
    return 130;
  });

  // Save Cart on changes
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CART_KEY, JSON.stringify(cart));
    } catch (e) {
      console.warn('Failed saving cart', e);
    }
  }, [cart]);

  // Save Orders and Current Order ID on changes
  const saveOrdersToStorage = useCallback((newOrders: Order[]) => {
    try {
      localStorage.setItem(LOCAL_STORAGE_ORDERS_KEY, JSON.stringify(newOrders));
      // Dispatch custom event for cross-component in-page sync
      window.dispatchEvent(new CustomEvent('lpu_orders_sync', { detail: newOrders }));
    } catch (e) {
      console.warn('Failed saving orders', e);
    }
  }, []);

  useEffect(() => {
    saveOrdersToStorage(orders);
  }, [orders, saveOrdersToStorage]);

  useEffect(() => {
    if (currentOrderId) {
      try {
        localStorage.setItem(LOCAL_STORAGE_CURRENT_ID_KEY, currentOrderId);
      } catch (e) {
        console.warn('Failed saving currentOrderId', e);
      }
    }
  }, [currentOrderId]);

  // Real-time synchronization: listen to storage event (other tabs) and custom event (same tab)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === LOCAL_STORAGE_ORDERS_KEY && e.newValue) {
        try {
          const updated = JSON.parse(e.newValue);
          setOrders(updated);
        } catch {
          // ignore
        }
      }
    };

    const handleCustomSync = (e: Event) => {
      const customEvent = e as CustomEvent<Order[]>;
      if (customEvent.detail) {
        setOrders(customEvent.detail);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('lpu_orders_sync', handleCustomSync);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('lpu_orders_sync', handleCustomSync);
    };
  }, []);

  // Compute Current Order
  const currentOrder = orders.find((o) => o.id === currentOrderId) || orders[0] || null;

  // Cart metrics
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartPlatformFee = 0; // Free for LPU students
  const cartTotal = cartSubtotal + cartPlatformFee;
  const totalCartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Cart operations
  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      } else {
        return [
          ...prev,
          {
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1,
            image: item.image
          }
        ];
      }
    });
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.id === id) {
            const next = item.quantity + delta;
            return next > 0 ? { ...item, quantity: next } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Place Order
  const placeOrder = (
    studentName: string,
    rollNumber: string,
    paymentMethod: PaymentMethod
  ): Order => {
    const nextNum = tokenCounter;
    const token = `A${nextNum}`;
    const newSeed = nextNum + 1;
    setTokenCounter(newSeed);
    try {
      localStorage.setItem(LOCAL_STORAGE_TOKEN_SEED_KEY, String(newSeed));
    } catch {
      // ignore
    }

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const orderId = `ord-${Date.now()}`;

    const newOrder: Order = {
      id: orderId,
      token,
      studentName: studentName || studentInfo.name,
      rollNumber: rollNumber || studentInfo.roll,
      items: [...cart],
      subtotal: cartSubtotal,
      platformFee: 0,
      total: cartTotal,
      paymentMethod,
      paymentStatus: paymentMethod === 'cash' ? 'pay_at_counter' : 'paid',
      status: 'placed',
      placedTime: timeStr,
      updatedTime: timeStr,
      estimatedMinutes: '10-12',
      counter: 'Counter 2 (Express Food Court)'
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCurrentOrderId(orderId);
    clearCart();
    navigateTo('token');
    return newOrder;
  };

  // Vendor updates status
  const updateOrderStatus = (
    orderId: string,
    newStatus: OrderStatus,
    rejectionReason?: string
  ) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          return {
            ...order,
            status: newStatus,
            updatedTime: timeStr,
            ...(rejectionReason ? { rejectionReason } : {})
          };
        }
        return order;
      })
    );
  };

  // Advance tracking stage (Student or Demo simulator)
  const advanceTrackingStage = (orderId?: string) => {
    const targetId = orderId || currentOrderId;
    if (!targetId) return;

    const stages: OrderStatus[] = [
      'placed',
      'accepted',
      'preparing',
      'almost_ready',
      'ready',
      'completed'
    ];

    const order = orders.find((o) => o.id === targetId);
    if (!order) return;

    const curIndex = stages.indexOf(order.status);
    if (curIndex < stages.length - 1) {
      const nextStatus = stages[curIndex + 1];
      updateOrderStatus(targetId, nextStatus);

      if (targetId === currentOrderId) {
        if (nextStatus === 'ready') {
          navigateTo('ready');
        } else if (nextStatus === 'completed') {
          navigateTo('pickup_success');
        }
      }
    }
  };

  const markAsPickedUp = (orderId?: string) => {
    const targetId = orderId || currentOrderId;
    if (!targetId) return;
    updateOrderStatus(targetId, 'completed');
    if (targetId === currentOrderId) {
      navigateTo('pickup_success');
    }
  };

  const submitFeedback = (
    orderId: string,
    rating: number,
    comment: string,
    tags: string[]
  ) => {
    const now = new Date();
    const dateStr = `Today, ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              feedback: { rating, comment, tags, date: dateStr }
            }
          : o
      )
    );
  };

  const loadOrderForTracking = (orderId: string) => {
    setCurrentOrderId(orderId);
    const order = orders.find((o) => o.id === orderId);
    if (order) {
      if (order.status === 'ready') {
        navigateTo('ready');
      } else if (order.status === 'completed') {
        navigateTo('pickup_success');
      } else {
        navigateTo('tracking');
      }
    } else {
      navigateTo('tracking');
    }
  };

  const reorderItems = (order: Order) => {
    setCart(order.items);
    navigateTo('cart');
  };

  const resetDemoData = () => {
    setOrders(SAMPLE_ORDERS);
    setCurrentOrderId('ord-101');
    setTokenCounter(130);
    try {
      localStorage.setItem(LOCAL_STORAGE_ORDERS_KEY, JSON.stringify(SAMPLE_ORDERS));
      localStorage.setItem(LOCAL_STORAGE_CURRENT_ID_KEY, 'ord-101');
      localStorage.setItem(LOCAL_STORAGE_TOKEN_SEED_KEY, '130');
    } catch {
      // ignore
    }
    navigateTo('home');
  };

  const navigateTo = (screen: ScreenType) => {
    setCurrentScreen(screen);
    if (screen === 'home') setActiveNavTab('home');
    else if (screen === 'menu') setActiveNavTab('menu');
    else if (screen === 'my_orders') setActiveNavTab('orders');
    else if (
      screen === 'tracking' ||
      screen === 'token' ||
      screen === 'ready' ||
      screen === 'pickup_success'
    ) {
      setActiveNavTab('orders');
    }
  };

  return (
    <OrderContext.Provider
      value={{
        currentScreen,
        currentRole,
        activeNavTab,
        isVendorLoggedIn,
        navigateTo,
        setCurrentRole,
        setActiveNavTab,
        setVendorLoggedIn,
        selectedCategory,
        searchQuery,
        setSelectedCategory,
        setSearchQuery,
        cart,
        cartSubtotal,
        cartPlatformFee,
        cartTotal,
        totalCartItemCount,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        orders,
        currentOrder,
        currentOrderId,
        placeOrder,
        updateOrderStatus,
        advanceTrackingStage,
        markAsPickedUp,
        submitFeedback,
        loadOrderForTracking,
        reorderItems,
        resetDemoData,
        studentInfo,
        setStudentInfo
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};
