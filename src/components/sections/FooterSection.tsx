"use client"
import { ScrollReveal } from "@/components/ui/ScrollReveal"

export function FooterSection() {
    return (
        <footer className="w-full py-16 px-6 bg-primary text-surface relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>

            <div className="max-w-md mx-auto relative z-10 text-center flex flex-col items-center">
                <ScrollReveal>
                    <div className="font-serif text-xs tracking-[0.3em] uppercase mb-6 text-accent">
                        Terima Kasih
                    </div>

                    <p className="font-serif text-sm leading-relaxed text-surface/80 mb-10 italic px-4">
                        "Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu."
                    </p>

                    <div className="font-script text-5xl text-accent mb-4">
                        Naruto & Hinata
                    </div>

                    <div className="flex items-center gap-4 text-xs tracking-widest font-light text-surface/60 mb-10 justify-center">
                        <span>15</span>
                        <span className="w-1 h-1 rounded-full bg-accent/50"></span>
                        <span>06</span>
                        <span className="w-1 h-1 rounded-full bg-accent/50"></span>
                        <span>2025</span>
                    </div>

                    <div className="pt-8 border-t border-surface/10 w-full font-serif text-[10px] tracking-widest text-surface/40 uppercase">
                        © 2024 Digital Wedding Invitation
                    </div>
                </ScrollReveal>
            </div>
        </footer>
    )
}
