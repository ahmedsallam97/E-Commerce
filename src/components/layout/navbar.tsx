"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";

const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/brands", label: "Brands" },
    { href: "/categories", label: "Categories" },
    { href: "/orders", label: "Orders" }
];

export function Navbar() {
    const pathname = usePathname();
    const { cart } = useCart();
    const { wishlist } = useWishlist();
    const { isAuthenticated, logout, user } = useAuth();

    return (
        <header className="bg-gradient-to-r from-primary-900 via-primary-800 to-primary-700 text-white shadow-lg">
            <div className="container-responsive flex items-center justify-between gap-6 py-4">
                <Link href="/" className="rounded-xl bg-white/10 px-4 py-2 text-xl font-semibold text-white shadow-sm hover:bg-white/15">
                    Route Shop
                </Link>
                <nav className="hidden items-center gap-2 md:flex">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={clsx(
                                "rounded-full px-4 py-2 text-sm font-medium text-white/80 transition hover:bg-white/15 hover:text-white",
                                pathname === link.href && "bg-white/15 text-white shadow"
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <div className="flex items-center gap-3">
                    <Link href="/wishlist" className="relative rounded-full px-3 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white">
                        Wishlist
                        {wishlist?.length ? (
                            <span className="absolute -right-3 -top-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent-500 px-1 text-[11px] font-semibold text-white shadow-sm">
                                {wishlist.length}
                            </span>
                        ) : null}
                    </Link>
                    <Link href="/cart" className="relative rounded-full px-3 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white">
                        Cart
                        {cart?.numOfCartItems ? (
                            <span className="absolute -right-3 -top-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent-500 px-1 text-[11px] font-semibold text-white shadow-sm">
                                {cart.numOfCartItems}
                            </span>
                        ) : null}
                    </Link>
                    {isAuthenticated ? (
                        <div className="flex items-center gap-2">
                            <span className="hidden text-sm text-white/80 sm:inline">Hi, {user?.name}</span>
                            <Button
                                variant="outline"
                                onClick={logout}
                                className="border-white/30 bg-white/10 text-white hover:bg-white/20 focus-visible:outline-white"
                            >
                                Logout
                            </Button>
                        </div>
                    ) : (
                        <Link
                            href="/login"
                            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary-800 shadow-sm transition hover:bg-slate-100"
                        >
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
}
