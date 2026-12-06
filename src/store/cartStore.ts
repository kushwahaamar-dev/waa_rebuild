import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/data/products';

export interface CartItem {
    product: Product;
    quantity: number;
    size?: string;
}

export function addItemToCart(items: readonly CartItem[], product: Product, size?: string): CartItem[] {
    const existingIndex = items.findIndex(
        (item) => item.product.id === product.id && item.size === size
    );
    if (existingIndex > -1) {
        return items.map((item, idx) =>
            idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
        );
    }
    return [...items, { product, quantity: 1, size }];
}

export function removeItemFromCart(items: readonly CartItem[], productId: string, size?: string): CartItem[] {
    return items.filter(
        (item) => !(item.product.id === productId && item.size === size)
    );
}

export function updateCartItemQuantity(
    items: readonly CartItem[],
    productId: string,
    quantity: number,
    size?: string
): CartItem[] {
    if (!Number.isFinite(quantity)) {
        return removeItemFromCart(items, productId, size);
    }
    const normalizedQty = Math.floor(quantity);
    if (normalizedQty <= 0) {
        return removeItemFromCart(items, productId, size);
    }
    return items.map((item) =>
        item.product.id === productId && item.size === size
            ? { ...item, quantity: normalizedQty }
            : item
    );
}

export function calculateTotalItems(items: readonly CartItem[]): number {
    return items.reduce((total, item) => total + item.quantity, 0);
}

export function calculateTotalPrice(items: readonly CartItem[]): number {
    return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
}

interface CartStore {
    items: CartItem[];
    isOpen: boolean;

    addItem: (product: Product, size?: string) => void;
    removeItem: (productId: string, size?: string) => void;
    updateQuantity: (productId: string, quantity: number, size?: string) => void;
    clearCart: () => void;
    openCart: () => void;
    closeCart: () => void;
    toggleCart: () => void;

    getTotalItems: () => number;
    getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,

            addItem: (product: Product, size?: string) => {
                set((state) => ({
                    items: addItemToCart(state.items, product, size),
                    isOpen: true,
                }));
            },

            removeItem: (productId: string, size?: string) => {
                set((state) => ({
                    items: removeItemFromCart(state.items, productId, size),
                }));
            },

            updateQuantity: (productId: string, quantity: number, size?: string) => {
                set((state) => ({
                    items: updateCartItemQuantity(state.items, productId, quantity, size),
                }));
            },

            clearCart: () => set({ items: [] }),

            openCart: () => set({ isOpen: true }),
            closeCart: () => set({ isOpen: false }),
            toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

            getTotalItems: () => calculateTotalItems(get().items),
            getTotalPrice: () => calculateTotalPrice(get().items),
        }),
        {
            name: 'waa-cart',
            partialize: (state) => ({ items: state.items }),
        }
    )
);
