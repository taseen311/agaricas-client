
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import BrandLogo from "./brand-logo";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Catering Services", href: "/packages" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
];

const services = [
    "Wedding Catering",
    "Corporate Events",
    "Birthday Parties",
    "Family Celebrations",
    "Private Dining",
];

const floatingMushrooms = [
    { x: "3%", y: "8%", size: 18, delay: 0, duration: 4 },
    { x: "12%", y: "25%", size: 13, delay: 1.2, duration: 5 },
    { x: "20%", y: "65%", size: 20, delay: 0.5, duration: 4.5 },
    { x: "29%", y: "12%", size: 15, delay: 2, duration: 5.5 },
    { x: "37%", y: "80%", size: 12, delay: 0.8, duration: 4 },
    { x: "45%", y: "35%", size: 19, delay: 1.5, duration: 5 },
    { x: "53%", y: "8%", size: 14, delay: 0.3, duration: 4.5 },
    { x: "61%", y: "68%", size: 18, delay: 2.3, duration: 5.5 },
    { x: "69%", y: "22%", size: 13, delay: 1, duration: 4 },
    { x: "77%", y: "82%", size: 21, delay: 0.6, duration: 5 },
    { x: "85%", y: "10%", size: 16, delay: 1.8, duration: 4.5 },
    { x: "94%", y: "45%", size: 19, delay: 0.2, duration: 5.5 },
    { x: "7%", y: "88%", size: 14, delay: 2.5, duration: 4 },
    { x: "16%", y: "48%", size: 17, delay: 0.9, duration: 5 },
    { x: "25%", y: "90%", size: 12, delay: 1.7, duration: 4.5 },
    { x: "34%", y: "50%", size: 16, delay: 0.4, duration: 5.5 },
    { x: "49%", y: "90%", size: 14, delay: 2.1, duration: 4 },
    { x: "57%", y: "48%", size: 16, delay: 1.1, duration: 5 },
    { x: "72%", y: "52%", size: 15, delay: 0.7, duration: 4.5 },
    { x: "81%", y: "35%", size: 18, delay: 2.4, duration: 5.5 },
    { x: "90%", y: "88%", size: 13, delay: 1.4, duration: 4 },
    { x: "97%", y: "15%", size: 14, delay: 0.1, duration: 5 },
    { x: "41%", y: "5%", size: 11, delay: 1.9, duration: 4.5 },
    { x: "64%", y: "90%", size: 16, delay: 0.5, duration: 5 },
];

const mushroomColors = [
    "#DF513E",
    "#D9B58A",
    "#EEC B70".replace(" ", ""),
    "#A9C49C",
];

function FloatingMushroom({ item, index }) {
    return (
        <motion.div
            className="absolute"
            style={{
                left: item.x,
                top: item.y,
                width: item.size,
                height: item.size * 1.2,
            }}
            animate={{
                y: [0, -8, 2, -5, 0],
                rotate: [0, 8, -7, 5, 0],
                x: [0, 4, -3, 2, 0],
            }}
            transition={{
                duration: item.duration,
                delay: item.delay,
                repeat: Infinity,
                ease: "easeInOut",
            }}
        >
            <svg
                viewBox="0 0 48 58"
                fill="none"
                className="h-full w-full"
            >
                <path
                    d="M18 30C18 36 14 43 13 49C12 54 36 54 35 49C34 43 30 36 30 30Z"
                    fill="#FFF5E8"
                    stroke="#D9B58A"
                    strokeWidth="1.5"
                />

                <path
                    d="M4 27C4 13 13 5 24 5C35 5 44 13 44 27C44 34 4 34 4 27Z"
                    fill={mushroomColors[index % mushroomColors.length]}
                    stroke="#FFF5E8"
                    strokeWidth="1.5"
                />

                <circle cx="15" cy="18" r="3" fill="#FFF5E8" opacity=".9" />
                <circle cx="30" cy="13" r="2.5" fill="#FFF5E8" opacity=".9" />
                <circle cx="36" cy="25" r="2" fill="#FFF5E8" opacity=".9" />

                <path
                    d="M20 37V46M27 37L29 46"
                    stroke="#D9B58A"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
            </svg>
        </motion.div>
    );
}

function InstagramIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
    );
}

function FacebookIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h2.8V21h3.7Z" />
        </svg>
    );
}

function LinkedinIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            <path d="M5.2 3.5a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM3.4 9h3.6v11.5H3.4V9Zm5.8 0h3.4v1.6h.1a3.7 3.7 0 0 1 3.3-1.8c3.5 0 4.2 2.3 4.2 5.2v6.5h-3.6v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v5.9H9.2V9Z" />
        </svg>
    );
}

function XSocialIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
    );
}

function MailIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
        </svg>
    );
}

function LocationIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
        </svg>
    );
}

function PhoneIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
            <path d="M7 3h3l2 5-2 1.5a14 14 0 0 0 4.5 4.5L16 12l5 2v3c0 2-2 3-4 3C10 20 4 14 4 7c0-2 1-4 3-4Z" />
        </svg>
    );
}

function ArrowIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
            <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
    );
}

export default function Footer({ year }) {
    const [newsletterEmail, setNewsletterEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    function handleSubscribe(event) {
        event.preventDefault();
        if (!newsletterEmail.trim()) return;
        setSubscribed(true);
        setNewsletterEmail("");
    }

    return (
        <footer className="relative isolate overflow-hidden bg-[#292820] text-[#fbf8f1]">

            {/* Animated Mushroom Background */}
            <div
                className="pointer-events-none absolute inset-0 z-[-1] overflow-hidden"
                aria-hidden="true"
            >
                {floatingMushrooms.map((item, index) => (
                    <FloatingMushroom
                        key={index}
                        item={item}
                        index={index}
                    />
                ))}
            </div>

            {/* Decorative background rings */}
            <div className="pointer-events-none absolute -right-28 top-10 h-80 w-80 rounded-full border border-white/5" />
            <div className="pointer-events-none absolute -right-16 top-24 h-56 w-56 rounded-full border border-white/5" />

            <div className="relative z-10 mx-auto max-w-7xl px-5 pt-20 md:px-12">

                {/* Newsletter */}
                <div className="relative mb-20 overflow-hidden rounded-[2rem] bg-[#df513e] p-8 sm:p-12">
                    <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border border-white/20" />
                    <div className="pointer-events-none absolute -right-2 -top-12 h-48 w-48 rounded-full border border-white/20" />

                    <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                        <div className="max-w-xl">
                            <span className="text-xs font-bold uppercase tracking-[0.25em] text-white/70">
                                STAY IN THE LOOP
                            </span>

                            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">
                                Good food.
                                <br />
                                Great moments.
                            </h2>

                            <p className="mt-4 max-w-md text-sm leading-7 text-white/80">
                                Get delicious updates, catering inspiration
                                and special offers from Agaricas.
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubscribe}
                            className="flex w-full max-w-md flex-col gap-2"
                        >
                            <div className="flex w-full items-center rounded-full bg-white p-2 text-[#292820]">
                                <span className="pl-2 text-[#817e73]">
                                    <MailIcon />
                                </span>

                                <input
                                    type="email"
                                    required
                                    value={newsletterEmail}
                                    onChange={(e) => {
                                        setNewsletterEmail(e.target.value);
                                        if (subscribed) setSubscribed(false);
                                    }}
                                    placeholder="Your email address"
                                    className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-[#292820] outline-none placeholder:text-[#aaa397]"
                                />

                                <button
                                    type="submit"
                                    aria-label="Subscribe"
                                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#292820] text-white transition-transform hover:scale-105"
                                >
                                    <ArrowIcon />
                                </button>
                            </div>
                            {subscribed && (
                                <p className="pl-4 text-xs font-semibold text-white">
                                    Thanks for subscribing! We&apos;ll keep you posted.
                                </p>
                            )}
                        </form>
                    </div>
                </div>

                {/* Main footer */}
                <div className="grid gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr]">

                    {/* Brand */}
                    <div>
                        <Link href="/" aria-label="Agaricas home" className="inline-flex">
                            <BrandLogo className="[&_svg]:h-12 [&_svg]:w-12 [&_span]:text-white" />
                        </Link>

                        <p className="mt-6 max-w-xs text-sm leading-7 text-white/65">
                            Bringing people together through thoughtfully
                            prepared food, beautiful presentation and
                            unforgettable catering experiences.
                        </p>

                        <div className="mt-7 flex items-center gap-3">
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition-all hover:border-[#df513e] hover:bg-[#df513e] hover:text-white"
                            >
                                <InstagramIcon />
                            </a>

                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition-all hover:border-[#df513e] hover:bg-[#df513e] hover:text-white"
                            >
                                <FacebookIcon />
                            </a>

                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition-all hover:border-[#df513e] hover:bg-[#df513e] hover:text-white"
                            >
                                <LinkedinIcon />
                            </a>

                            <a
                                href="https://x.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="X"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition-all hover:border-[#df513e] hover:bg-[#df513e] hover:text-white"
                            >
                                <XSocialIcon />
                            </a>
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h3 className="text-sm font-black uppercase tracking-[0.18em]">
                            Explore
                        </h3>

                        <ul className="mt-7 space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-[#eecb70]"
                                    >
                                        {link.label}
                                        <span className="opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100">
                                            ↗
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-sm font-black uppercase tracking-[0.18em]">
                            Our Services
                        </h3>

                        <ul className="mt-7 space-y-4">
                            {services.map((service) => (
                                <li
                                    key={service}
                                    className="text-sm text-white/65 transition-colors hover:text-[#eecb70]"
                                >
                                    {service}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-black uppercase tracking-[0.18em]">
                            Get in Touch
                        </h3>

                        <div className="mt-7 space-y-6">
                            <div className="flex items-start gap-3">
                                <span className="mt-1 shrink-0 text-[#df513e]">
                                    <LocationIcon />
                                </span>

                                <p className="text-sm leading-6 text-white/65">
                                    Bangladesh
                                    <br />
                                    Contact us for service locations.
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <span className="shrink-0 text-[#df513e]">
                                    <PhoneIcon />
                                </span>

                                <span className="text-sm text-white/65">
                                    Contact details coming soon
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <span className="shrink-0 text-[#df513e]">
                                    <MailIcon />
                                </span>

                                <span className="text-sm text-white/65">
                                    hello@agaricas.com
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col justify-between gap-4 border-t border-white/10 py-7 sm:flex-row sm:items-center">
                    <p className="text-xs text-white/50">
                        © {year} Agaricas Cloud Kitchen.
                        All rights reserved.
                    </p>

                    <div className="flex items-center gap-6">
                        <span className="text-xs text-white/50">
                            Made with care for food lovers.
                        </span>

                        <Link
                            href="/packages"
                            className="flex items-center gap-1 text-xs font-bold text-[#eecb70] transition-colors hover:text-white"
                        >
                            Explore Menu ↗
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}





