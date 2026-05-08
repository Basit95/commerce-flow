'use client'

import { toast } from "sonner"
import { addToCart } from "@/src/lib/cart"
import type { CartItem } from "@/src/types/cart"

type AddToCartButtonProps = {
    item: CartItem
    className?: string
}

export default function AddToCartButton({ 
    item, 
    className, 
}: AddToCartButtonProps) {
    function handleAddToCart() {
        addToCart(item)
        toast.success(`${item.title} added to cart!`)
    }

    return (
        <button
            type="button"
            onClick={handleAddToCart}
            className={className || 'btn-primary'}
        >
            Add to Cart
        </button>
    )
}