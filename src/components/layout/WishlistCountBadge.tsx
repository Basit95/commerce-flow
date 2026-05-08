'use client'

import { useEffect, useState } from "react"
import { getWishlist } from "@/src/lib/wishlist"

export default function WishlistCountBadge() {
    const [count, setCount] = useState(0)

    useEffect(() => {
        function updateWishlistCount() {
            const wishlist = getWishlist()
            setCount(wishlist.length)
        }

        updateWishlistCount()

        window.addEventListener('storage', updateWishlistCount)
        window.addEventListener('wishlist-updated', updateWishlistCount)

        return () => {
            window.removeEventListener('storage', updateWishlistCount)
            window.removeEventListener('wishlist-updated', updateWishlistCount)
        }
    }, [])

    if (count <= 0) return null

    return (
        <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white shadow-sm">
            {count}
        </span>
    )
}