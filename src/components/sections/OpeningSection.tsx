"use client"
import { ScrollReveal } from "@/components/ui/ScrollReveal"

export function OpeningSection() {
    return (
        <section className="w-full py-24 px-6 flex flex-col items-center justify-center text-center bg-surface relative">
            {/* Decorative Top Accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1 px] h-12 bg-accent/30"></div>

            <ScrollReveal delay={0.2} className="max-w-md mx-auto">
                <h2 className="font-script text-4xl md:text-5xl text-primary mb-6">
                    Assalamu&apos;alaikum <br />
                    Warahmatullahi Wabarakatuh
                </h2>

                <p className="font-serif text-sm md:text-base leading-relaxed text-text/80 mb-8 px-4">
                    Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud
                    menyelenggarakan acara pernikahan putra-putri kami:
                </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4} className="flex flex-col items-center gap-6 w-full max-w-sm mb-12">
                {/* Groom */}
                <div className="flex flex-col items-center">
                    <h3 className="font-serif text-2xl font-semibold mb-2 text-primary">Naruto Uzumaki</h3>
                    <p className="font-serif text-xs text-text/70 leading-relaxed">
                        Putra dari Bapak Minato Namikaze<br />
                        & Ibu Kushina Uzumaki
                    </p>
                </div>

                <div className="font-script text-4xl text-accent">&</div>

                {/* Bride */}
                <div className="flex flex-col items-center">
                    <h3 className="font-serif text-2xl font-semibold mb-2 text-primary">Hinata Hyuga</h3>
                    <p className="font-serif text-xs text-text/70 leading-relaxed">
                        Putri dari Bapak Hiashi Hyuga<br />
                        & Ibu (Almh) Hyuga
                    </p>
                </div>
            </ScrollReveal>

            <ScrollReveal delay={0.6} className="max-w-md mx-auto px-4 mt-8">
                <div className="border-t border-b border-accent/20 py-8 relative">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-surface px-4 text-accent">
                        ❦
                    </div>
                    <p className="font-serif text-xs md:text-sm leading-loose italic text-text/70 italic">
                        "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir."
                    </p>
                    <p className="font-serif text-xs font-semibold mt-4 text-primary">
                        — Q.S. Ar-Rum: 21 —
                    </p>
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-surface px-4 text-accent">
                        ❦
                    </div>
                </div>
            </ScrollReveal>
        </section>
    )
}
