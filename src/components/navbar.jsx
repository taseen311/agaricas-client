
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, LayoutDashboard, LogOut, Menu, X } from "lucide-react";

import BrandLogo from "./brand-logo";
import { authClient } from "@/lib/auth-client";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Catering Services", href: "/packages" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
];

const dashboardRoutes = {
    customer: "/dashboard/customer",
    manager: "/dashboard/manager",
    catering_manager: "/dashboard/manager",
    admin: "/dashboard/admin",
};

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [isSigningOut, setIsSigningOut] = useState(false);
    const dropdownRef = useRef(null);

    const { data: auth, isPending } = authClient.useSession();

    const user = auth?.user;
    const role = user?.role;

    const dashboardPath = dashboardRoutes[role] || "/dashboard/customer";

    const displayName =
        user?.name?.split(" ")[0] || user?.email || "there";

    const avatarInitial = (user?.name || user?.email || "U")
        .charAt(0)
        .toUpperCase();

    useEffect(() => {
        function handleClickOutside(event) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    async function handleSignOut() {
        try {
            setIsSigningOut(true);

            const result = await authClient.signOut();

            console.log("Sign out result:", result);

            if (result?.error) {
                console.error("Sign out error:", result.error);
                alert(result.error.message || "Sign out failed!");
                return;
            }

            setMenuOpen(false);
            window.location.replace("/");
        } catch (error) {
            console.error("Sign out failed:", error);
            alert("Something went wrong during sign out!");
        } finally {
            setIsSigningOut(false);
        }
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
                <div className="hidden items-center gap-4 lg:flex">
                    {!isPending && (
                        user ? (
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    type="button"
                                    onClick={() => setDropdownOpen((prev) => !prev)}
                                    aria-expanded={dropdownOpen}
                                    className="flex items-center gap-2.5 rounded-full border border-[#eee7dc] bg-white py-1.5 pl-1.5 pr-3.5 text-sm font-semibold text-[#292820] transition hover:border-[#df513e]"
                                >
                                    {user.image ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={user.image}
                                            alt={user.name || "User profile"}
                                            className="h-8 w-8 rounded-full object-cover"
                                        />
                                    ) : (
                                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#df513e] text-xs font-bold text-white">
                                            {avatarInitial}
                                        </span>
                                    )}
                                    <span className="max-w-[110px] truncate">
                                        {displayName}
                                    </span>
                                    <ChevronDown
                                        size={15}
                                        className={`text-[#817e73] transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                                    />
                                </button>

                                <AnimatePresence>
                                    {dropdownOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 8, scale: 0.97 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 8, scale: 0.97 }}
                                            transition={{ duration: 0.16 }}
                                            className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-[#eee7dc] bg-white p-2 shadow-xl"
                                        >
                                            <div className="border-b border-[#eee7dc] px-3 py-2.5">
                                                <p className="truncate text-sm font-bold text-[#292820]">
                                                    {user.name || "Account"}
                                                </p>
                                                <p className="truncate text-xs text-[#817e73]">
                                                    {user.email}
                                                </p>
                                            </div>

                                            <Link
                                                href={dashboardPath}
                                                onClick={() => setDropdownOpen(false)}
                                                className="mt-1 flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#292820] transition hover:bg-[#fbf8f1] hover:text-[#df513e]"
                                            >
                                                <LayoutDashboard size={16} />
                                                Dashboard
                                            </Link>

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setDropdownOpen(false);
                                                    handleSignOut();
                                                }}
                                                disabled={isSigningOut}
                                                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#df513e] transition hover:bg-[#df513e]/5 disabled:opacity-50"
                                            >
                                                <LogOut size={16} />
                                                {isSigningOut ? "Signing out..." : "Logout"}
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="text-sm font-semibold text-[#625f55] transition-colors hover:text-primary"
                                >
                                    Login
                                </Link>
                                <Link
                                    href="/login?mode=signup"
                                    className="rounded-full border border-[#eee7dc] bg-white px-4 py-2.5 text-sm font-semibold text-[#292820] transition-colors hover:border-[#df513e] hover:text-[#df513e]"
                                >
                                    Register
                                </Link>
                            </>
                        )
                    )}

                    <Link
                        href="/packages"
                        className="flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20"
                    >
                        Explore Packages
                        <ArrowUpRight size={17} />
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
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

                            {!isPending && (
                                user ? (
                                    <>
                                        {dashboardPath && (
                                            <Link
                                                href={dashboardPath}
                                                onClick={() => setMenuOpen(false)}
                                                className="border-b border-[#eee7dc] py-4 text-base font-semibold text-[#292820] transition-colors hover:text-primary"
                                            >
                                                Dashboard
                                            </Link>
                                        )}

                                        <button
                                            type="button"
                                            onClick={handleSignOut}
                                            disabled={isSigningOut}
                                            className="border-b border-[#eee7dc] py-4 text-left text-base font-semibold text-[#292820] transition-colors hover:text-primary disabled:opacity-50"
                                        >
                                            {isSigningOut ? "Signing out..." : "Sign out"}
                                            <span className="ml-2 text-sm font-normal text-[#817e73]">
                                                ({displayName})
                                            </span>
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/login"
                                            onClick={() => setMenuOpen(false)}
                                            className="border-b border-[#eee7dc] py-4 text-base font-semibold text-[#292820] transition-colors hover:text-primary"
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            href="/login?mode=signup"
                                            onClick={() => setMenuOpen(false)}
                                            className="border-b border-[#eee7dc] py-4 text-base font-semibold text-[#292820] transition-colors hover:text-primary"
                                        >
                                            Register
                                        </Link>
                                    </>
                                )
                            )}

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
