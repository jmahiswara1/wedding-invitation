"use client"
import { useState } from "react"
import { ScrollReveal } from "@/components/ui/ScrollReveal"
import { Copy, Gift } from "lucide-react"

export function GiftSection() {
    const [copiedBCA, setCopiedBCA] = useState(false)

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text)
        setCopiedBCA(true)
        setTimeout(() => setCopiedBCA(false), 2000)
    }

    return (
        <section className="w-full py-24 px-6 bg-surface relative">
            <div className="max-w-md mx-auto text-center">
                <ScrollReveal className="mb-12">
                    <div className="flex justify-center mb-6">
                        <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                            <Gift size={32} strokeWidth={1.5} />
                        </div>
                    </div>
                    <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">Wedding Gift</h2>
                    <p className="font-serif text-sm text-text/70 leading-relaxed px-4">
                        Doa restu Anda merupakan karunia yang sangat berarti bagi kami.
                        Namun jika Anda bermaksud memberikan tanda kasih, kami menyediakan fitur di bawah ini.
                    </p>
                </ScrollReveal>

                <ScrollReveal delay={0.2} className="bg-background p-6 rounded-2xl shadow-sm border border-accent/20 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>

                    <h3 className="font-serif font-bold text-lg text-primary mb-2">BCA</h3>
                    <p className="font-serif text-sm text-text/80 mb-4 tracking-widest">
                        1234 5678 90
                        <br />
                        <span className="text-xs text-text/60">a.n. Naruto Uzumaki</span>
                    </p>

                    <button
                        onClick={() => handleCopy("1234567890")}
                        className="flex items-center justify-center gap-2 w-full py-3 bg-white border border-primary/20 text-primary font-serif uppercase tracking-widest text-xs font-semibold rounded-lg hover:bg-primary/5 hover:border-primary transition-all group"
                    >
                        {copiedBCA ? (
                            <span className="text-green-600 flex items-center gap-2">✓ Tersalin</span>
                        ) : (
                            <>
                                <Copy size={14} className="group-hover:scale-110 transition-transform" />
                                Salin No. Rekening
                            </>
                        )}
                    </button>
                </ScrollReveal>
            </div>
        </section>
    )
}
