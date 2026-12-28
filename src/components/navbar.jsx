
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import BrandLogo from "./brand-logo";
import { authClient } from "@/lib/auth-client";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Our Menu", href: "/packages" },
    { name: "Our Story", href: "/#story" },
    { name: "How It Works", href: "/#how-it-works" },
    { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const router = useRouter();

    const { data: auth, isPending } = authClient.useSession();

    const displayName =
        auth?.user?.name?.split(" ")[0] || auth?.user?.email || "there";

    async function handleSignOut() {
        await authClient.signOut();
        setMenuOpen(false);
        router.refresh();
    }

    return (
        <header className="fixed left-0 top-0 z-50 w-full px-4 pt-4 sm:px-6">
            <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-[#eee7dc] bg-[#fffdf8]/95 px-5 py-3 shadow-sm shadow-[#292820]/5 backdrop-blur-xl sm:px-7">

                {/* Logo */}
                <Link href="/" aria-label="Agaricas home">
                    <BrandLogo />
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 lg:flex">
                    {navLinks.map((link) => (
                        <motion.a
                            key={link.name}
                            href={link.href}
                            className="group relative py-2 text-sm font-semibold text-[#625f55] transition-colors hover:text-primary"
                        >
                            {link.name}

                            <motion.span
                                className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-primary"
                                initial={{ scaleX: 0 }}
                                whileHover={{ scaleX: 1 }}
                                transition={{ duration: 0.3 }}
                            />
                        </motion.a>
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden items-center gap-6 lg:flex">
                    {!isPending &&
                        (auth ? (
                            <>
                                <span
                                    className="max-w-[140px] truncate text-sm font-semibold text-[#625f55]"
                                    title={auth.user?.email}
                                >
                                    Hi, {displayName}
                                </span>

                                <button
                                    type="button"
                                    onClick={handleSignOut}
                                    className="text-sm font-semibold text-[#625f55] transition-colors hover:text-primary"
                                >
                                    Sign out
                                </button>
                            </>
                        ) : (
                            <Link
                                href="/login"
                                className="text-sm font-semibold text-[#625f55] transition-colors hover:text-primary"
                            >
                                Sign in
                            </Link>
                        ))}

                    <Link
                        href="/packages"
                        className="items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 flex"
                    >
                        Explore Packages
                        <ArrowUpRight size={17} />
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4efe5] text-[#292820] transition-colors hover:bg-[#eee7dc] lg:hidden"
                >
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-[#eee7dc] bg-[#fffdf8] p-5 shadow-xl lg:hidden"
                    >
                        <div className="flex flex-col">
                            {navLinks.map((link, index) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.04 }}
                                    className="border-b border-[#eee7dc] py-4 text-base font-semibold text-[#292820] transition-colors hover:text-primary"
                                >
                                    {link.name}
                                </motion.a>
                            ))}

                            {!isPending &&
                                (auth ? (
                                    <button
                                        type="button"
                                        onClick={handleSignOut}
                                        className="border-b border-[#eee7dc] py-4 text-left text-base font-semibold text-[#292820] transition-colors hover:text-primary"
                                    >
                                        Sign out
                                        <span className="ml-2 text-sm font-normal text-[#817e73]">
                                            ({displayName})
                                        </span>
                                    </button>
                                ) : (
                                    <Link
                                        href="/login"
                                        onClick={() => setMenuOpen(false)}
                                        className="border-b border-[#eee7dc] py-4 text-base font-semibold text-[#292820] transition-colors hover:text-primary"
                                    >
                                        Sign in
                                    </Link>
                                ))}

                            <Link
                                href="/packages"
                                onClick={() => setMenuOpen(false)}
                                className="mt-5 flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-4 font-bold text-white transition-colors hover:bg-primary-dark"
                            >
                                Explore Packages
                                <ArrowUpRight size={18} />
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}


