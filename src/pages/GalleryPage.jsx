import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, Star } from 'lucide-react'
import stage1 from "../assets/Gallary/occesion_1.jpeg"
import stage2 from "../assets/Gallary/ocession_2.jpeg"
import stage3 from "../assets/Gallary/ocession_3.jpeg"
import stage4 from "../assets/Gallary/occesion_4.jpeg"
import stage5 from "../assets/Gallary/ocession_5.jpeg"
import stage6 from "../assets/Gallary/occesion_6.jpeg"
import stage7 from "../assets/Gallary/occesion_7.jpeg"
import stage8 from "../assets/Gallary/ocession_9.jpeg"
import stage9 from "../assets/Gallary/occesion_10.jpeg"

import event1 from "../assets/Events/image_1.png"
import event2 from "../assets/Events/image_2.png"
import event3 from "../assets/Events/image_3.png"
import event4 from "../assets/Events/image_4.png"
import event5 from "../assets/Events/image_5.png"
import event6 from "../assets/Events/image_6.png"



const GalleryPage = () => {
    const [activeTab, setActiveTab] = useState('stages')

    const stageImages = [
        { id: 1, title: "Royal Golden Mandap", category: "Wedding", url: stage1 },
        { id: 2, title: "Crystal Chandelier Stage", category: "Reception", url: stage2 },
        { id: 3, title: "Floral Archway Masterpiece", category: "Entrance", url: stage3 },
        { id: 4, title: "Modern Minimalist Glow", category: "Corporate", url: stage4 },
        { id: 5, title: "Enchanted Garden Setup", category: "Cocktail", url: stage5 },
        { id: 6, title: "Majestic Stage Lighting", category: "Live Show", url: stage6 },
        { id: 7, title: "Elegant Reception Backdrop", category: "Reception", url: stage7 },
        { id: 8, title: "Grand Celebration Stage", category: "Event", url: stage8 },
        { id: 9, title: "Grand Royal Stage", category: "Event", url: stage9 },
    ]

    const eventImages = [
        { id: 10, title: "Decoration", category: "Corporate", url: event1 },
        { id: 11, title: "TATA CROMA", category: "Gala", url: event2 },
        { id: 12, title: "Tech Summit", category: "Concert", url: event3 },
        { id: 13, title: "Live show", category: "Branding", url: event4 },
        { id: 14, title: "IIFL CORPORATE EVENT", category: "Branding", url: event5 },
        { id: 15, title: "Premium Branding show", category: "Branding", url: event6 },
    ]

    const tabs = [
        { id: 'stages', label: 'Stage Decoration', icon: <Star size={16} /> },
        { id: 'events', label: 'Event Highlights', icon: <Camera size={16} /> }
    ]

    return (
        <div className="pt-32 pb-40 bg-luxury-black min-h-screen">
            <div className="container mx-auto px-6">

                {/* Header Section */}
                <div className="text-center max-w-4xl mx-auto mb-24">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-6xl md:text-8xl font-serif text-white mb-8"
                    >
                        The <span className="gold-text-gradient italic">Curated</span> Gallery
                    </motion.h1>
                    <p className="text-gray-500 text-xl font-light tracking-wide leading-relaxed">
                        A visual journey through our most prestigious commissions. From grand wedding stages
                        to high-fidelity corporate productions.
                    </p>
                </div>

                {/* Tab Switcher */}
                <div className="flex justify-center gap-12 mb-20">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`relative px-4 py-2 flex items-center gap-3 tracking-[0.3em] uppercase text-[10px] font-bold transition-all ${activeTab === tab.id ? 'text-gold-premium' : 'text-gray-600 hover:text-white'}`}
                        >
                            {tab.icon}
                            {tab.label}
                            {activeTab === tab.id && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute -bottom-2 left-0 w-full h-[1px] bg-gold-premium"
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Gallery Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8"
                    >
                        {(activeTab === 'stages' ? stageImages : eventImages).map((img) => (
                            <motion.div
                                key={img.id}
                                className="relative group overflow-hidden border border-white/5 bg-luxury-dark cursor-crosshair"
                            >
                                <img
                                    src={img.url}
                                    alt={img.title}
                                    className="w-full h-auto object-cover transition-all duration-700 scale-[1.02] group-hover:scale-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 p-10 flex flex-col justify-end">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-8 h-[1px] bg-gold-premium" />
                                        <span className="text-gold-premium text-[10px] tracking-[0.4em] uppercase font-bold">{img.category}</span>
                                    </div>
                                    <h4 className="text-2xl font-serif text-white tracking-wide">{img.title}</h4>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>

                <div className="mt-32 text-center">
                    <p className="text-gray-600 italic font-serif text-2xl mb-12">"Every detail matters, every second counts."</p>
                    <Link 
                        to="/#contact" 
                        className="inline-block gold-gradient text-black px-16 py-6 font-bold tracking-[0.3em] uppercase text-xs hover:scale-105 active:scale-95 transition-all shadow-2xl"
                    >
                        Start Your Journey
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default GalleryPage
