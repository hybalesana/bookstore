// import React, { createContext, useContext, useState, useEffect } from 'react';
// import { useToast } from '@/hooks/use-toast';

// export interface Book {
//   _id?: string;
//   title: string;
//   author: string;
//   price: number;
//   coverUrl: string;
//   genre: string;
//   description?: string;
//   isbn?: string;
//   publishedYear?: number;
//   stock?: number;
// }

// interface CartItem extends Book {
//   quantity: number;
// }

// interface CartContextType {
//   items: CartItem[];
//   addToCart: (book: Book, quantity?: number) => void;
//   removeFromCart: (bookId: string) => void;
//   updateQuantity: (bookId: string, quantity: number) => void;
//   clearCart: () => void;
//   getTotalPrice: () => number;
//   getTotalItems: () => number;
// }

// const CartContext = createContext<CartContextType | undefined>(undefined);

// export const useCart = () => {
//   const context = useContext(CartContext);
//   if (context === undefined) {
//     throw new Error('useCart must be used within a CartProvider');
//   }
//   return context;
// };

// export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [items, setItems] = useState<CartItem[]>([]);
//   const { toast } = useToast();

//   // Load cart from localStorage on mount
//   useEffect(() => {
//     const savedCart = localStorage.getItem('cart');
//     if (savedCart) {
//       try {
//         setItems(JSON.parse(savedCart));
//       } catch (error) {
//         console.error('Error loading cart from localStorage:', error);
//       }
//     }
//   }, []);

//   // Save cart to localStorage whenever items change
//   useEffect(() => {
//     localStorage.setItem('cart', JSON.stringify(items));
//   }, [items]);

//   const addToCart = (book: Book, quantity: number = 1) => {
//     setItems(currentItems => {
//       const existingItem = currentItems.find(item => item._id === book._id);

//       if (existingItem) {
//         const newQuantity = existingItem.quantity + quantity;
//         toast({
//           title: "Cart updated",
//           description: `${book.title} quantity updated to ${newQuantity}`,
//         });

//         return currentItems.map(item =>
//           item._id === book._id
//             ? { ...item, quantity: newQuantity }
//             : item
//         );
//       } else {
//         toast({
//           title: "Added to cart",
//           description: `${book.title} has been added to your cart`,
//         });

//         return [...currentItems, { ...book, quantity }];
//       }
//     });
//   };

//   const removeFromCart = (bookId: string) => {
//     setItems(currentItems => {
//       const item = currentItems.find(item => item._id === bookId);
//       if (item) {
//         toast({
//           title: "Removed from cart",
//           description: `${item.title} has been removed from your cart`,
//         });
//       }
//       return currentItems.filter(item => item._id !== bookId);
//     });
//   };

//   const updateQuantity = (bookId: string, quantity: number) => {
//     if (quantity <= 0) {
//       removeFromCart(bookId);
//       return;
//     }

//     setItems(currentItems =>
//       currentItems.map(item =>
//         item._id === bookId
//           ? { ...item, quantity }
//           : item
//       )
//     );
//   };

//   const clearCart = () => {
//     setItems([]);
//     toast({
//       title: "Cart cleared",
//       description: "All items have been removed from your cart",
//     });
//   };

//   const getTotalPrice = () => {
//     return items.reduce((total, item) => total + (item.price * item.quantity), 0);
//   };

//   const getTotalItems = () => {
//     return items.reduce((total, item) => total + item.quantity, 0);
//   };

//   const value = {
//     items,
//     addToCart,
//     removeFromCart,
//     updateQuantity,
//     clearCart,
//     getTotalPrice,
//     getTotalItems,
//   };

//   return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
// };




// src/context/CartContext.tsx
import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/AuthContext'; // adjust path to where your AuthProvider lives

export interface Book {
  _id?: string;
  title: string;
  author: string;
  price: number;
  coverUrl: string;
  genre: string;
  description?: string;
  isbn?: string;
  publishedYear?: number;
  stock?: number;
}

interface CartItem extends Book {
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (book: Book, quantity?: number) => void;
  removeFromCart: (bookId: string) => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
  replaceCart?: (items: CartItem[]) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth(); // get user from Auth context
  const userId = user?.id ?? null;
  const [items, setItems] = useState<CartItem[]>([]);
  const { toast } = useToast();
  const prevUserId = useRef<string | null | undefined>(undefined);

  const getStorageKey = (uid: string | null) => `cart_${uid ?? 'guest'}`;

  // Load cart for the current user on mount and when userId changes
  useEffect(() => {
    // localStorage is not available during SSR — guard just in case
    if (typeof window === 'undefined') return;

    const key = getStorageKey(userId);
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (err) {
        console.error('Error parsing saved cart:', err);
        setItems([]);
      }
    } else {
      setItems([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]); // reload cart when userId changes

  // Merge guest -> user when logging in
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const previous = prevUserId.current;
    const current = userId ?? null;

    // detect guest -> authenticated transition
    if ((previous === null || previous === undefined) && current) {
      try {
        const guestKey = getStorageKey(null);
        const userKey = getStorageKey(current);
        const guestRaw = localStorage.getItem(guestKey);
        const userRaw = localStorage.getItem(userKey);

        const guestCart: CartItem[] = guestRaw ? JSON.parse(guestRaw) : [];
        const userCart: CartItem[] = userRaw ? JSON.parse(userRaw) : [];

        if (guestCart.length > 0) {
          // merge by _id, summing quantities
          const mergedMap = new Map<string, CartItem>();
          const pushItem = (it: CartItem) => {
            const id = it._id ?? JSON.stringify(it); // fallback key
            const existing = mergedMap.get(id);
            if (existing) {
              mergedMap.set(id, { ...existing, quantity: existing.quantity + it.quantity });
            } else {
              mergedMap.set(id, { ...it });
            }
          };

          guestCart.forEach(pushItem);
          userCart.forEach(pushItem);

          const merged = Array.from(mergedMap.values());
          localStorage.setItem(userKey, JSON.stringify(merged));
          localStorage.removeItem(guestKey);
          setItems(merged);

          toast({
            title: 'Cart merged',
            description: 'Your guest cart was merged into your account cart.',
          });
        }
      } catch (err) {
        console.error('Error merging carts:', err);
      }
    }

    prevUserId.current = current;
  }, [userId, toast]);

  // Save cart to localStorage whenever items or userId change
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const key = getStorageKey(userId);
      localStorage.setItem(key, JSON.stringify(items));
    } catch (err) {
      console.error('Error saving cart to localStorage:', err);
    }
  }, [items, userId]);

  const addToCart = (book: Book, quantity: number = 1) => {
    setItems(currentItems => {
      const existingItem = currentItems.find(item => item._id === book._id);
      if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        toast({
          title: "Cart updated",
          description: `${book.title} quantity updated to ${newQuantity}`,
        });
        return currentItems.map(item =>
          item._id === book._id ? { ...item, quantity: newQuantity } : item
        );
      } else {
        toast({
          title: "Added to cart",
          description: `${book.title} has been added to your cart`,
        });
        return [...currentItems, { ...book, quantity }];
      }
    });
  };

  const removeFromCart = (bookId: string) => {
    setItems(currentItems => {
      const item = currentItems.find(item => item._id === bookId);
      if (item) {
        toast({
          title: "Removed from cart",
          description: `${item.title} has been removed from your cart`,
        });
      }
      return currentItems.filter(item => item._id !== bookId);
    });
  };

  const updateQuantity = (bookId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(bookId);
      return;
    }
    setItems(currentItems =>
      currentItems.map(item =>
        item._id === bookId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    toast({
      title: "Cart cleared",
      description: "All items have been removed from your cart",
    });
    try {
      const key = getStorageKey(userId);
      localStorage.removeItem(key);
    } catch (err) {
      console.error('Error clearing cart from localStorage:', err);
    }
  };

  const getTotalPrice = () => items.reduce((total, item) => total + item.price * item.quantity, 0);
  const getTotalItems = () => items.reduce((total, item) => total + item.quantity, 0);

  const replaceCart = (newItems: CartItem[]) => setItems(newItems);

  const value: CartContextType = {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems,
    replaceCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
