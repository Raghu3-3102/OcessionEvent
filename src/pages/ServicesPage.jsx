import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Users, Star, Layers, CheckCircle2 } from 'lucide-react'

const ServicesPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    const detailedServices = [
        {
            title: "Global Event Management",
            icon: <Users size={48} />,
            description: "From corporate gala dinners to international product launches, we manage every logistical nuance with surgical precision.",
            features: [
                "End-to-end Project Management",
                "VIP Guest Logistics & Hospitality",
                "International Talent Booking",
                "On-site Execution & Security"
            ]
        },
        {
            title: "High-Concept Stages",
            icon: <Star size={48} />,
            description: "We don't just decorate; we create world-class theater. Our stage designs are engineering marvels mixed with artistic flair.",
            features: [
                "Thematic Floral Architectures",
                "Custom 3D Stage Rendering",
                "Artisan Mandap Crafting",
                "Boutique Backdrops"
            ]
        },
        {
            title: "Elite Production & AV",
            icon: <Layers size={48} />,
            description: "Cutting-edge technology at the service of human emotion. We deploy the latest in AV technology to amplify your vision.",
            features: [
                "4K LED Wall Integrations",
                "Synchronized Light Shows",
                "Spatial Audio Engineering",
                "Cinematic Drone Photography"
            ]
        }
    ]

    return (
        <div className="bg-luxury-black text-white pt-32 pb-20">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto text-center mb-32"
                >
                    <h2 className="text-gold-premium font-sans text-xs tracking-[0.5em] uppercase mb-8 font-bold">Our Palette</h2>
                    <h1 className="text-5xl md:text-8xl font-serif mb-12">Curated Services</h1>
                    <p className="text-gray-400 text-xl font-light leading-relaxed">
                        Explore our comprehensive suite of luxury event services, designed to meet the most exacting standards.
                    </p>
                </motion.div>

                <div className="space-y-40">
                    {detailedServices.map((service, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-20`}
                        >
                            <div className="w-full md:w-1/2">
                                <div className="text-gold-premium mb-8">{service.icon}</div>
                                <h3 className="text-4xl md:text-5xl font-serif mb-8">{service.title}</h3>
                                <p className="text-gray-400 text-lg font-light leading-relaxed mb-10">
                                    {service.description}
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {service.features.map((feature, j) => (
                                        <div key={j} className="flex items-center gap-3 text-white/80">
                                            <CheckCircle2 className="text-gold-premium shrink-0" size={20} />
                                            <span className="text-sm tracking-wide font-light">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="w-full md:w-1/2">
                                <div className="aspect-video rounded-sm overflow-hidden border border-white/5 relative group">
                                    <div className="absolute inset-0 bg-gold-premium/10 mix-blend-overlay z-10" />
                                    <img
                                        src={`https://images.unsplash.com/photo-${i === 0 ? '1540575861501-7ad05823c93e' : i === 1 ? '1519741497674-611481863552' : '1501281668745-f7f57925c3b4'}?q=80&w=2070&auto=format&fit=crop`}
                                        alt={service.title}
                                        className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ServicesPage
