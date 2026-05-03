import React from 'react'
import { motion } from 'framer-motion'
import { Users, CheckCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const EventManagementPage = () => {
    const features = [
        "End-to-end Concept Design",
        "Venue Selection & Coordination",
        "Guest Management & RSVPs",
        "On-ground Execution & Logistics",
        "Technical & Entertainment Support"
    ]

    return (
        <div className="pt-32 pb-40 bg-luxury-black min-h-screen text-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-20 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:w-1/2"
                    >
                        <h1 className="text-gold-premium font-sans text-xs tracking-[0.5em] uppercase mb-8 font-bold">Services / Management</h1>
                        <h2 className="text-5xl md:text-7xl font-serif mb-10 leading-tight">Masterful <span className="italic font-light">Coordination</span></h2>
                        <p className="text-gray-400 text-xl font-light leading-relaxed mb-12">
                            Occasion Events brings a decade of logistical expertise to every commission.
                            From high-stakes corporate summits to intimate VIP gatherings,
                            we manage the complexities so you can experience the moment.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {features.map((feature, i) => (
                                <div key={i} className="flex items-center gap-4 text-gray-300">
                                    <CheckCircle size={18} className="text-gold-premium" />
                                    <span className="text-sm tracking-wide font-light">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="lg:w-1/2 relative"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop"
                            alt="Event Management"
                            className="rounded-sm border border-white/10 shadow-2xl"
                        />
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 border-b border-r border-gold-premium/30" />
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "Corporate Events", img: "https://images.unsplash.com/photo-1540575861501-7c9117f7aee8?q=80&w=2070&auto=format&fit=crop" },
                        { title: "Product Launches", img: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop" },
                        { title: "Gala Dinners", img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2070&auto=format&fit=crop" }
                    ].map((item, i) => (
                        <div key={i} className="group relative overflow-hidden h-80 border border-white/5">
                            <img src={item.img} alt={item.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                <h4 className="text-2xl font-serif text-white tracking-widest uppercase">{item.title}</h4>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-40 text-center">
                    <Link to="/#contact" className="gold-gradient text-black px-16 py-6 font-bold tracking-[0.3em] uppercase text-xs hover:scale-105 active:scale-95 transition-all shadow-2xl">
                        Consult Our Management Team
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default EventManagementPage
