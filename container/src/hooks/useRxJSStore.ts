import { useEffect, useState, useCallback } from "react";
import {
  GlobalStore,
  GlobalState,
  GlobalAction,
  WishlistChangeEvent,
  globalStore,
} from "@microfrontend-ecommerce/shared";
import { CartItem, Product, User } from "@microfrontend-ecommerce/shared";

/**
 * React hook to use RxJS global store in Container app
 */
export const useGlobalStore = () => {
  const [state, setState] = useState<GlobalState>(globalStore.getState());

  useEffect(() => {
    const unsubscribe = globalStore.subscribe(setState);
    return unsubscribe;
  }, []);

  const dispatch = useCallback((action: GlobalAction) => {
    globalStore.dispatch(action);
  }, []);

  return { state, dispatch };
};

/**
 * Hook to select specific slice of global state
 */
export const useGlobalSelector = <K extends keyof GlobalState>(
  key: K
): GlobalState[K] => {
  const [value, setValue] = useState<GlobalState[K]>(
    globalStore.getState()[key]
  );

  useEffect(() => {
    const subscription = globalStore.select(key).subscribe(setValue);
    return () => subscription.unsubscribe();
  }, [key]);

  return value;
};

/**
 * Container-specific cart hook with enhanced functionality
 */
export const useCart = () => {
  const cart = useGlobalSelector("cart");
  const products = useGlobalSelector("products");
  const loading = useGlobalSelector("loading");
  const error = useGlobalSelector("error");

  // Get cart with full product details
  const cartWithProducts = cart.map((item: CartItem) => {
    const product = products.find((p: { id: number }) => p.id === item.productId);
    return { ...item, product };
  }) as Array<CartItem & { product?: Product }>;

  // Calculate cart count and total
  const cartCount = cart.reduce((sum: number, item: CartItem) => sum + item.quantity, 0);
  const total = cartWithProducts.reduce((sum: number, item) => {
    return sum + (item.product?.price || 0) * item.quantity;
  }, 0);

  const addToCart = useCallback(
    (productId: number, quantity: number, product: Product) => {
      // Store product info first if not already stored
      if (!products.find((p: { id: number }) => p.id === productId)) {
        globalStore.setProducts([...products, product]);
      }

      // Then add to cart
      globalStore.addToCart(product, quantity);
    },
    [products]
  );

  const removeFromCart = useCallback((productId: number) => {
    globalStore.removeFromCart(productId);
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    globalStore.updateCartQuantity(productId, quantity);
  }, []);

  const clearCart = useCallback(() => {
    globalStore.clearCart();
  }, []);

  return {
    cart: cartWithProducts,
    cartCount,
    total,
    loading,
    error,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };
};

/**
 * Container-specific wishlist hook
 */
export const useWishlist = () => {
  const wishlist = useGlobalSelector("wishlist");
  const products = useGlobalSelector("products");
  const loading = useGlobalSelector("loading");
  const error = useGlobalSelector("error");

  const wishlistCount = wishlist.length;

  const wishlistItems = wishlist
    .map((productId) => products.find((product) => product.id === productId))
    .filter((product): product is Product => Boolean(product));

  const isInWishlist = useCallback(
    (productId: number) => wishlist.indexOf(productId) !== -1,
    [wishlist]
  );

  const toggleWishlist = useCallback((product: Product) => {
    return globalStore.toggleWishlist(product);
  }, []);

  const addToWishlist = useCallback((product: Product) => {
    globalStore.addToWishlist(product);
  }, []);

  const removeFromWishlist = useCallback((product: Product) => {
    globalStore.removeFromWishlist(product);
  }, []);

  return {
    wishlist,
    wishlistItems,
    wishlistCount,
    loading,
    error,
    isInWishlist,
    toggleWishlist,
    addToWishlist,
    removeFromWishlist,
  };
};

/**
 * RxJS wishlist notification hook
 */
export const useWishlistNotifications = () => {
  const [event, setEvent] = useState<WishlistChangeEvent | null>(null);

  useEffect(() => {
    const subscription = globalStore.getWishlistChanges$().subscribe(setEvent);
    return () => subscription.unsubscribe();
  }, []);

  return event;
};

/**
 * Container-specific auth hook
 */
export const useAuth = () => {
  const user = useGlobalSelector("user");
  const loading = useGlobalSelector("loading");
  const error = useGlobalSelector("error");

  const login = useCallback((user: User) => {
    globalStore.setUser(user);
  }, []);

  // Simple logout - just clear store and redirect
  const logout = useCallback(async () => {
    try {
      // Clear RxJS global store
      globalStore.setUser(null);
      globalStore.clearCart();

      // Simple redirect to home
      setTimeout(() => {
        if (typeof window !== "undefined") {
          window.location.href = "/";
        }
      }, 100);
    } catch (error) {
      // Fallback
      globalStore.setUser(null);
      globalStore.clearCart();
      if (typeof window !== "undefined") {
        window.location.href = "/";
      }
    }
  }, []);

  return {
    isAuthenticated: !!user,
    user,
    loading,
    error,
    login,
    logout,
  };
};

/**
 * Container-specific products hook
 */
export const useProducts = () => {
  const products = useGlobalSelector("products");
  const loading = useGlobalSelector("loading");
  const error = useGlobalSelector("error");

  const storeProduct = useCallback((product: Product) => {
    const existingProducts = globalStore.getState().products;
    if (!existingProducts.find((p: any) => p.id === product.id)) {
      globalStore.setProducts([...existingProducts, product]);
    }
  }, []);

  const setProducts = useCallback((products: Product[]) => {
    globalStore.setProducts(products);
  }, []);

  const getProduct = useCallback(
    (id: number): Product | undefined => {
      return products.find((p: any) => p.id === id);
    },
    [products]
  );

  return {
    products,
    loading,
    error,
    storeProduct,
    setProducts,
    getProduct,
  };
};
