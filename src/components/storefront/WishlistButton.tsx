'use client'

import { Heart } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import { isInWishlist, toggleWishlist } from "@/src/lib/wishlist"
import type { WishlistItem } from "@/src/types/wishlist"

type WishlistButtonProps = {
    item: WishlistItem
    className?: string
}

export default function WishlistButton({
    item,
    className,
}: WishlistButtonProps) {
    const [active, setActive] = useState(false)

    useEffect(() => {
        setActive(isInWishlist(item.id))
    }, [item.id])

    function handleToggle() {
        const added = toggleWishlist(item)
        setActive(added)

        if (added) {
            toast.success(`${item.title} added to wishlist.`)
        } else {
            toast.success(`${item.title} removed form wishlist.`)
        }
    }

    return (
        <button
            type="button"
            onClick={handleToggle}
            className={
                className ||
                'inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-rose-200 hover:text-rose-600'
            }
            aria-label="Toggle wishlist"
        >
            <Heart 
                size={18}
                className={active ? 'fill-rose-500 text-rose-500' : ''}
            />
        </button>
    )
}