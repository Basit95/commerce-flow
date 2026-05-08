'use client'

import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import CartCountBadge from "./CartCountBadge"

export default function FloatingCartButton() {
    return (
        <Link
            href="/cart"
            className="fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 text-white shadow-[0_18px_40px_rgba(79,70,229,0.28)] transition hover:scale-105 hover:shadow-[0_22px_48px_rgba(79,70,229,0.34)]"
        >
            <div className="relative">
                <ShoppingBag size={22} />
                <CartCountBadge />
            </div>
        </Link>
    )
}