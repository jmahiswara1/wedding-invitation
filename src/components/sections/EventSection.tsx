"use client"
import { ScrollReveal } from "@/components/ui/ScrollReveal"
import { MapPin, Calendar, Clock } from "lucide-react"

export function EventSection() {
    return (
        <section className="w-full py-24 px-6 bg-background relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
                <ScrollReveal className="text-center mb-16">
                    <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">Waktu & Tempat</h2>
                    <p className="font-serif text-sm tracking-widest uppercase text-text/60">
                        Jadwal Acara Pernikahan
                    </p>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                    {/* Akad Nikah */}
                    <ScrollReveal delay={0.2} className="bg-surface rounded-2xl p-8 md:p-10 shadow-sm border border-accent/10 flex flex-col items-center text-center relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>

                        <h3 className="font-serif text-3xl text-primary font-semibold mb-6">Akad Nikah</h3>

                        <div className="flex flex-col gap-4 text-sm font-serif text-text/80 mb-8 w-full">
                            <div className="flex items-center justify-center gap-3">
                                <Calendar size={18} className="text-accent" />
                                <span>Minggu, 15 Juni 2025</span>
                            </div>
                            <div className="flex items-center justify-center gap-3">
                                <Clock size={18} className="text-accent" />
                                <span>08:00 WIB - Selesai</span>
                            </div>
                            <div className="flex items-start justify-center gap-3 pt-2">
                                <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                                <span className="leading-relaxed">
                                    <strong>Masjid Raya Konoha</strong><br />
                                    Jl. Pahlawan Shinobi No. 1, Konohagakure
                                </span>
                            </div>
                        </div>

                        <a
                            href="https://maps.google.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-auto px-6 py-3 border border-primary text-primary font-serif uppercase tracking-widest text-xs hover:bg-primary hover:text-white transition-colors duration-300 w-full md:w-auto"
                        >
                            Lihat Peta
                        </a>
                    </ScrollReveal>

                    {/* Resepsi */}
                    <ScrollReveal delay={0.4} className="bg-primary text-white rounded-2xl p-8 md:p-10 shadow-lg flex flex-col items-center text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/60 to-transparent"></div>

                        <h3 className="font-serif text-3xl font-semibold mb-6 text-surface">Resepsi</h3>

                        <div className="flex flex-col gap-4 text-sm font-serif text-surface/90 mb-8 w-full">
                            <div className="flex items-center justify-center gap-3">
                                <Calendar size={18} className="text-accent" />
                                <span>Minggu, 15 Juni 2025</span>
                            </div>
                            <div className="flex items-center justify-center gap-3">
                                <Clock size={18} className="text-accent" />
                                <span>11:00 WIB - 15:00 WIB</span>
                            </div>
                            <div className="flex items-start justify-center gap-3 pt-2">
                                <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                                <span className="leading-relaxed">
                                    <strong>Gedung Pertemuan Hokage</strong><br />
                                    Jl. Api Semangat No. 10, Konohagakure
                                </span>
                            </div>
                        </div>

                        <a
                            href="https://maps.google.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-auto px-6 py-3 bg-accent text-primary font-serif uppercase tracking-widest text-xs font-semibold hover:bg-[#ebd094] transition-colors duration-300 w-full md:w-auto"
                        >
                            Lihat Peta
                        </a>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    )
}
