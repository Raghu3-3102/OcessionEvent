import React from 'react'
import { motion } from 'framer-motion'
import { Layers, Lightbulb, Camera, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

const ProductionAVPage = () => {
    const techStack = [
        "4K UHD LED Wall Systems",
        "Cinematic DMX Lighting Control",
        "L-Acoustics Linear Rigging",
        "Steadicam & Drone Cinematography",
        "Live Multicam Broadcasting"
    ]

    return (
        <div className="pt-32 pb-40 bg-luxury-black min-h-screen text-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-20 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="lg:w-1/2 overflow-hidden rounded-sm border border-white/10 shadow-2xl"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop"
                            alt="Production AV"
                            className="w-full hover:scale-105 transition-transform duration-[3s]"
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:w-1/2"
                    >
                        <h1 className="text-gold-premium font-sans text-xs tracking-[0.5em] uppercase mb-8 font-bold">Services / Production</h1>
                        <h2 className="text-5xl md:text-7xl font-serif mb-10 leading-tight">High <span className="italic font-light">Fidelity</span></h2>
                        <p className="text-gray-400 text-xl font-light leading-relaxed mb-12">
                            Our production unit delivers broadcast-quality environments for concerts,
                            product launches, and grand events. We deploy world-class AV technology
                            to ensure your message is seen and heard with clinical precision.
                        </p>
                        <div className="space-y-6">
                            {techStack.map((tech, i) => (
                                <div key={i} className="flex items-center gap-4 text-gray-300">
                                    <div className="w-2 h-2 rounded-full bg-gold-premium shadow-[0_0_10px_rgba(197,160,33,0.5)]" />
                                    <span className="text-sm tracking-[0.2em] uppercase font-bold">{tech}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="p-12 border border-white/5 bg-[#080808] group overflow-hidden relative">
                        <div className="absolute inset-0 bg-gold-premium/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                        <Camera className="text-gold-premium mb-8 relative z-10" size={40} />
                        <h4 className="text-3xl font-serif mb-6 relative z-10 text-white">Cinematography</h4>
                        <p className="text-gray-500 font-light relative z-10">Capturing every frame of your event with high-concept cinematic techniques and aerial perspectives.</p>
                    </div>
                    <div className="p-12 border border-white/5 bg-[#080808] group overflow-hidden relative">
                        <div className="absolute inset-0 bg-gold-premium/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                        <Lightbulb className="text-gold-premium mb-8 relative z-10" size={40} />
                        <h4 className="text-3xl font-serif mb-6 relative z-10 text-white">Lighting Design</h4>
                        <p className="text-gray-500 font-light relative z-10">Designing immersive light shows that sync perfectly with your event's rhythm and mood.</p>
                    </div>
                </div>

                <div className="mt-40 text-center">
                    <Link to="/#contact" className="gold-gradient text-black px-16 py-6 font-bold tracking-[0.3em] uppercase text-xs hover:scale-105 active:scale-95 transition-all shadow-2xl">
                        BOOK PRODUCTION CREW
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default ProductionAVPage
