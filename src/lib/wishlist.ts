import type { WishlistItem } from "../types/wishlist"

const WISHLIST_KEY = 'commerceflow-wishlist'

export function getWishlist(): WishlistItem[] {
    if (typeof window === 'undefined') return []

    const storedWishlist = window.localStorage.getItem(WISHLIST_KEY)

    if (!storedWishlist) return []

    try {
        return JSON.parse(storedWishlist) as WishlistItem[]
    } catch {
        return[]
    }
}

export function saveWishlist(wishlist: WishlistItem[]) {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist))
    window.dispatchEvent(new Event('wishlist-updated'))
}

export function isInWishlist(id: number) {
    const wishlist = getWishlist()
    return wishlist.some((item) => item.id === id)
}

export function toggleWishlist(item: WishlistItem) {
    const wishlist = getWishlist()
    const exists = wishlist.some((wishlistItem) => wishlistItem.id === item.id)

    if (exists) {
        const updatedWishlist = wishlist.filter((wishlistItem) => wishlistItem.id !== item.id)
        saveWishlist(updatedWishlist)
        return false
    }

    saveWishlist([...wishlist, item])
    return true
}

export function removeFromWishlist(id: number) {
    const wishlist = getWishlist()
    const updatedWishlist = wishlist.filter((item) => item.id !== id)
    saveWishlist(updatedWishlist)
}

export function clearWishlist() {
    if (typeof window === 'undefined') return
    window.localStorage.removeItem(WISHLIST_KEY)
    window.dispatchEvent(new Event('wishlist-updated'))
}