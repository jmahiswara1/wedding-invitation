"use client"
import { useState } from "react"
import { ScrollReveal } from "@/components/ui/ScrollReveal"

export function RSVPSection() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setStatus("loading")

        // Simulate API call for Netlify Forms / Formspree
        setTimeout(() => {
            setStatus("success")
                ; (e.target as HTMLFormElement).reset()
        }, 1500)
    }

    return (
        <section className="w-full py-24 px-6 bg-background relative border-t border-accent/20">
            <div className="max-w-md mx-auto">
                <ScrollReveal className="text-center mb-12">
                    <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">Kehadiran</h2>
                    <p className="font-serif text-sm text-text/70 leading-relaxed px-4">
                        Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.
                    </p>
                </ScrollReveal>

                <ScrollReveal delay={0.2} className="bg-surface p-8 rounded-2xl shadow-sm border border-accent/20 relative">
                    {status === "success" ? (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                                ✓
                            </div>
                            <h3 className="font-serif text-xl text-primary font-semibold mb-2">Terima Kasih!</h3>
                            <p className="font-serif text-sm text-text/70">Konfirmasi kehadiran Anda telah kami terima.</p>
                            <button
                                onClick={() => setStatus("idle")}
                                className="mt-6 text-sm text-accent underline hover:text-primary transition-colors"
                            >
                                Kirim pesan lain
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="name" className="font-serif text-xs uppercase tracking-widest text-text/80 font-semibold">Nama Lengkap</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    placeholder="Contoh: Sasuke Uchiha"
                                    className="w-full px-4 py-3 bg-background border border-accent/30 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-serif text-sm"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="attendance" className="font-serif text-xs uppercase tracking-widest text-text/80 font-semibold">Konfirmasi Kehadiran</label>
                                <select
                                    id="attendance"
                                    name="attendance"
                                    required
                                    className="w-full px-4 py-3 bg-background border border-accent/30 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-serif text-sm"
                                >
                                    <option value="">Pilih status kehadiran...</option>
                                    <option value="hadir">Ya, Saya akan hadir</option>
                                    <option value="tidak_hadir">Maaf, Saya tidak bisa hadir</option>
                                    <option value="ragu">Masih ragu-ragu</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="guests" className="font-serif text-xs uppercase tracking-widest text-text/80 font-semibold">Jumlah Tamu</label>
                                <select
                                    id="guests"
                                    name="guests"
                                    required
                                    className="w-full px-4 py-3 bg-background border border-accent/30 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-serif text-sm"
                                >
                                    <option value="1">1 Orang</option>
                                    <option value="2">2 Orang</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="message" className="font-serif text-xs uppercase tracking-widest text-text/80 font-semibold">Ucapan & Doa</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={4}
                                    placeholder="Tuliskan ucapan dan doa untuk kedua mempelai..."
                                    className="w-full px-4 py-3 bg-background border border-accent/30 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-serif text-sm resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={status === "loading"}
                                className="mt-4 w-full py-4 bg-primary text-white font-serif tracking-widest uppercase text-xs font-semibold rounded-lg hover:bg-[#7a1515] hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {status === "loading" ? "Mengirim..." : "Kirim Konfirmasi"}
                            </button>
                        </form>
                    )}
                </ScrollReveal>
            </div>
        </section>
    )
}
