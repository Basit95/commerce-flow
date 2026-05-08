import type { CartItem } from '../types/cart';

const CART_KEY = 'commerceflow-cart'

export function getCart(): CartItem[] {
    if (typeof window === 'undefined') return []

    const storedCart = window.localStorage.getItem(CART_KEY)

    if (!storedCart) return []

    try {
        return JSON.parse(storedCart) as CartItem[]
    } catch {
        return []
    }
}

export function saveCart(cart: CartItem[]) {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(CART_KEY, JSON.stringify(cart))
    window.dispatchEvent(new Event('cart-updated'))
}

export function addToCart(item: CartItem) {
    const currentCart = getCart()

    const existingItem = currentCart.find((cartItem) => cartItem.id === item.id)

    if (existingItem) {
        existingItem.quantity += 1
    } else {
        currentCart.push({ ...item, quantity: 1 })
    }

    saveCart(currentCart)
}

export function updateCartItemQuantity(id: number, quantity: number) {
    const currentCart = getCart()

    const updatedCart = currentCart
        .map((item) => (item.id === id ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0)
        
    saveCart(updatedCart)
}

export function removeFromCart(id: number) {
    const currentCart = getCart()
    const updatedCart = currentCart.filter((item) => item.id !== id)
    saveCart(updatedCart)
}

export function clearCart() {
    if (typeof window === 'undefined') return
    window.localStorage.removeItem(CART_KEY)
}

export function getDiscountedPrice(price: number, discountPercentage: number): number {
    return Math.round(price - (price * discountPercentage / 100))
}