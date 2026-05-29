import {createContext, useContext, useState, useCallback, useEffect, useRef, type ReactNode} from 'react';
import {supabase} from '../lib/supabase';
import {useAuth} from './AuthContext';

interface CartItemUI {
  id: string;
  productId: string;
  variantId?: string;
  brand: string;
  title: string;
  priceValue: number;
  price: string;
  imgSrc: string;
  size: string;
  quantity: number;
}

interface CartContextType {
  items: CartItemUI[];
  addItem: (item: Omit<CartItemUI, 'price' | 'id'> & {id?: string; price?: string}) => void;
  removeItem: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, qty: number, variantId?: string) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  syncing: boolean;
}

const CART_STORAGE_KEY = 'baabyy_cart_items';

const CartContext = createContext<CartContextType | null>(null);

function getItemKey(productId: string, variantId?: string): string {
  return variantId ? `${productId}:${variantId}` : productId;
}

function mergeItems(items: CartItemUI[]): CartItemUI[] {
  const merged = new Map<string, CartItemUI>();
  for (const item of items) {
    const key = getItemKey(item.productId, item.variantId);
    const existing = merged.get(key);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      merged.set(key, {...item});
    }
  }
  return Array.from(merged.values());
}

function formatPrice(cents: number): string {
  return 'Rs. ' + Math.round(cents / 100).toLocaleString('en-LK');
}

export function CartProvider({children}: {children: ReactNode}) {
  const {user, loading: authLoading} = useAuth();
  const [items, setItems] = useState<CartItemUI[]>([]);
  const [cartId, setCartId] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const isLoadedRef = useRef(false);

  useEffect(() => {
    if (isLoadedRef.current) return;
    isLoadedRef.current = true;
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) setItems(mergeItems(parsed));
      } catch { localStorage.removeItem(CART_STORAGE_KEY); }
    }
  }, []);

  useEffect(() => {
    if (!isLoadedRef.current) return;
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(mergeItems(items)));
  }, [items]);

  useEffect(() => {
    if (!authLoading && user) syncCartWithDatabase();
    else if (!authLoading && !user) setCartId(null);
  }, [user, authLoading]);

  async function syncCartWithDatabase() {
    if (!user) return;
    setSyncing(true);
    try {
      const {data: existingCart} = await supabase
        .from('carts').select('*').eq('user_id', user.id).eq('status', 'active').maybeSingle();

      let cart = existingCart;
      if (!cart) {
        const {data: newCart} = await supabase
          .from('carts').insert({user_id: user.id, status: 'active'}).select().single();
        cart = newCart;
      }
      if (!cart) { setSyncing(false); return; }
      setCartId(cart.id);

      const {data: dbItems} = await supabase
        .from('cart_items')
        .select('*, product:products(*, images:product_images(*))')
        .eq('cart_id', cart.id);

      const mapped: CartItemUI[] = (dbItems || []).map((ci: any) => ({
        id: ci.id,
        productId: ci.product_id,
        variantId: ci.variant_id || undefined,
        brand: ci.product?.brand?.name ?? '',
        title: ci.product?.name ?? '',
        priceValue: ci.price_cents,
        price: formatPrice(ci.price_cents),
        imgSrc: ci.product?.images?.[0]?.url ?? '',
        size: ci.product?.tagline ?? '',
        quantity: ci.quantity,
      }));

      // Add local items missing from DB
      const localItems = [...items];
      const toAdd = localItems.filter(li => !mapped.find(m => m.productId === li.productId && m.variantId === li.variantId));
      if (toAdd.length > 0) {
        await supabase.from('cart_items').insert(toAdd.map(i => ({
          cart_id: cart.id, product_id: i.productId, variant_id: i.variantId || null,
          quantity: i.quantity, price_cents: i.priceValue,
        })));
        const {data: refreshed} = await supabase
          .from('cart_items').select('*, product:products(*, images:product_images(*))').eq('cart_id', cart.id);
        setItems((refreshed || []).map((ci: any) => ({
          id: ci.id, productId: ci.product_id, variantId: ci.variant_id || undefined,
          brand: ci.product?.brand?.name ?? '', title: ci.product?.name ?? '',
          priceValue: ci.price_cents, price: formatPrice(ci.price_cents),
          imgSrc: ci.product?.images?.[0]?.url ?? '', size: ci.product?.tagline ?? '', quantity: ci.quantity,
        })));
      } else {
        setItems(mapped);
      }
    } catch (e) { console.error('Cart sync error:', e); }
    finally { setSyncing(false); }
  }

  const addItem = useCallback(async (item: Omit<CartItemUI, 'price' | 'id'> & {id?: string; price?: string}) => {
    const productId = item.productId || item.id!;
    setItems(prev => {
      const key = getItemKey(productId, item.variantId);
      const idx = prev.findIndex(i => getItemKey(i.productId, i.variantId) === key);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {...next[idx], quantity: next[idx].quantity + item.quantity};
        return next;
      }
      return [...prev, {
        id: `item_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
        productId, variantId: item.variantId, brand: item.brand, title: item.title,
        priceValue: item.priceValue, price: formatPrice(item.priceValue),
        imgSrc: item.imgSrc ?? '', size: item.size ?? '', quantity: item.quantity,
      }];
    });

    if (user && cartId) {
      const {data: existing} = await supabase.from('cart_items').select('id, quantity')
        .eq('cart_id', cartId).eq('product_id', productId)
        .eq('variant_id', item.variantId || null).maybeSingle();
      if (existing) {
        await supabase.from('cart_items').update({quantity: existing.quantity + item.quantity}).eq('id', existing.id);
      } else {
        await supabase.from('cart_items').insert({
          cart_id: cartId, product_id: productId, variant_id: item.variantId || null,
          quantity: item.quantity, price_cents: item.priceValue,
        });
      }
    }
  }, [user, cartId]);

  const removeItem = useCallback(async (productId: string, variantId?: string) => {
    setItems(prev => prev.filter(i => !(i.productId === productId && i.variantId === variantId)));
    if (user && cartId) {
      await supabase.from('cart_items').delete().eq('cart_id', cartId).eq('product_id', productId);
    }
  }, [user, cartId]);

  const updateQuantity = useCallback(async (productId: string, qty: number, variantId?: string) => {
    if (qty <= 0) return removeItem(productId, variantId);
    setItems(prev => prev.map(i => (i.productId === productId && i.variantId === variantId) ? {...i, quantity: qty} : i));
    if (user && cartId) {
      await supabase.from('cart_items').update({quantity: qty}).eq('cart_id', cartId).eq('product_id', productId);
    }
  }, [user, cartId, removeItem]);

  const clearCart = useCallback(async () => {
    setItems([]);
    localStorage.removeItem(CART_STORAGE_KEY);
    if (user && cartId) await supabase.from('cart_items').delete().eq('cart_id', cartId);
  }, [user, cartId]);

  const deduped = mergeItems(items);
  const itemCount = deduped.reduce((s, i) => s + i.quantity, 0);
  const subtotal = deduped.reduce((s, i) => s + i.priceValue * i.quantity, 0);

  return (
    <CartContext.Provider value={{items: deduped, addItem, removeItem, updateQuantity, clearCart, itemCount, subtotal, syncing}}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
}
