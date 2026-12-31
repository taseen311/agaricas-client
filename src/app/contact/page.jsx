"use client";

import { useState } from "react";
import {
    CheckCircle2,
    Clock3,
    Mail,
    MapPin,
    Phone,
    Send,
} from "lucide-react";

export default function ContactPage() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
            return;
        }
        setSubmitted(true);
        setForm({ name: "", email: "", subject: "", message: "" });
    }

    return (
        <main className="min-h-screen bg-[#fbf8f1] text-[#292820]">
            {/* Hero */}
            <section className="relative overflow-hidden bg-[#292820] px-5 pb-20 pt-36 text-white md:px-12">
                <div className="absolute -right-20 -top-24 h-96 w-96 rounded-full bg-[#df513e]/20 blur-3xl" />

                <div className="relative mx-auto max-w-7xl">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#eecb70]">
                        Get in Touch
                    </p>
                    <h1 className="mt-4 max-w-3xl text-4xl font-black leading-[1.1] sm:text-6xl">
                        We&apos;d love to hear about your next event.
                    </h1>
                    <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                        Have questions about menus, guest capacity, corporate
                        catering, or becoming a catering manager? Send us a
                        message and our team will respond promptly.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-5 py-16 md:px-12 md:py-24">
                <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
                    {/* Contact info */}
                    <div className="space-y-5">
                        {[
                            {
                                icon: Mail,
                                title: "Email Us",
                                value: "hello@agaricas.com",
                                note: "We usually respond within 24 hours.",
                            },
                            {
                                icon: Phone,
                                title: "Call Us",
                                value: "+880 1700-000000",
                                note: "Available daily for event inquiries.",
                            },
                            {
                                icon: MapPin,
                                title: "Location",
                                value: "Dhaka, Bangladesh",
                                note: "Serving events across major cities.",
                            },
                            {
                                icon: Clock3,
                                title: "Service Hours",
                                value: "9:00 AM – 10:00 PM",
                                note: "7 days a week, including weekends.",
                            },
                        ].map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="flex items-start gap-4 rounded-[1.5rem] border border-[#eee7dc] bg-white p-6 shadow-sm"
                                >
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#df513e]/10 text-[#df513e]">
                                        <Icon size={22} />
                                    </div>
                                    <div>
                                        <h2 className="text-sm font-black uppercase tracking-wider text-[#817e73]">
                                            {item.title}
                                        </h2>
                                        <p className="mt-1 text-lg font-bold text-[#292820]">
                                            {item.value}
                                        </p>
                                        <p className="mt-1 text-xs text-[#817e73]">
                                            {item.note}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Contact form */}
                    <div className="rounded-[2rem] border border-[#eee7dc] bg-white p-7 shadow-sm sm:p-10">
                        <h2 className="text-2xl font-black">Send a message</h2>
                        <p className="mt-2 text-sm text-[#817e73]">
                            Fill out the form below and we&apos;ll get back to
                            you shortly.
                        </p>

                        {submitted && (
                            <div
                                role="status"
                                className="mt-6 flex items-start gap-3 rounded-2xl border border-[#486b50]/20 bg-[#486b50]/10 p-4 text-sm text-[#486b50]"
                            >
                                <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                                <p className="font-semibold">
                                    Thank you! Your message has been received.
                                    Our team will reach out soon.
                                </p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-bold">
                                        Full name
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        value={form.name}
                                        onChange={(e) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                name: e.target.value,
                                            }))
                                        }
                                        placeholder="Your name"
                                        className="w-full rounded-xl border border-[#eee7dc] bg-[#fbf8f1] px-4 py-3.5 text-sm outline-none transition focus:border-[#df513e] focus:bg-white"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-bold">
                                        Email address
                                    </label>
                                    <input
                                        required
                                        type="email"
                                        value={form.email}
                                        onChange={(e) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                email: e.target.value,
                                            }))
                                        }
                                        placeholder="you@example.com"
                                        className="w-full rounded-xl border border-[#eee7dc] bg-[#fbf8f1] px-4 py-3.5 text-sm outline-none transition focus:border-[#df513e] focus:bg-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    value={form.subject}
                                    onChange={(e) =>
                                        setForm((prev) => ({
                                            ...prev,
                                            subject: e.target.value,
                                        }))
                                    }
                                    placeholder="Event inquiry, partnership, or feedback"
                                    className="w-full rounded-xl border border-[#eee7dc] bg-[#fbf8f1] px-4 py-3.5 text-sm outline-none transition focus:border-[#df513e] focus:bg-white"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold">
                                    Message
                                </label>
                                <textarea
                                    required
                                    rows={5}
                                    value={form.message}
                                    onChange={(e) =>
                                        setForm((prev) => ({
                                            ...prev,
                                            message: e.target.value,
                                        }))
                                    }
                                    placeholder="Tell us how we can help..."
                                    className="w-full resize-y rounded-xl border border-[#eee7dc] bg-[#fbf8f1] px-4 py-3.5 text-sm outline-none transition focus:border-[#df513e] focus:bg-white"
                                />
                            </div>

                            <button
                                type="submit"
                                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#df513e] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#df513e]/20 transition hover:-translate-y-0.5 hover:bg-[#c64030] sm:w-auto"
                            >
                                <Send size={16} />
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
}
