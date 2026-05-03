import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const ReviewCarousel = () => {
    const reviews = [
        {
            name: "Rahul Sharma",
            title: "CEO, TechFlow Solutions",
            content: "Occasion Events handled our annual gala with absolute perfection. Their attention to detail in the AV setup was unlike anything we've seen in Jamshedpur.",
            rating: 5
        },
        {
            name: "Anjali Mehta",
            title: "Private Commission",
            content: "The wedding stage was a dream. They turned our vague ideas into a floral masterpiece. Truly the Gold standard for luxury in the city.",
            rating: 5
        },
        {
            name: "Vikram Aditya",
            title: "Marketing Director, Orion Corp",
            content: "Seamless execution. Their production team is world-class. The LED mapping for our launch event was breathtakingly futuristic.",
            rating: 5
        },
        {
            name: "Sanjana Roy",
            title: "Fashion Designer",
            content: "Atmosphere is everything in fashion. Occasion created a runway experience that felt like it belonged in Milan or Paris. Meticulous planning.",
            rating: 5
        },
        {
            name: "Deepak Kumar",
            title: "Chairman, DK Metals",
            content: "Professionalism at its peak. They managed a 2000+ guest event without a single lag in services. Highly recommended for corporate meets.",
            rating: 5
        }
    ]

    const [currentIndex, setCurrentIndex] = React.useState(0)

    React.useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % reviews.length)
        }, 5000)
        return () => clearInterval(timer)
    }, [reviews.length])

    return (
        <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -40, filter: 'blur(10px)' }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-4xl text-center px-6"
                >
                    <Quote className="text-gold-premium/20 mx-auto mb-10" size={80} />
                    <div className="flex justify-center gap-2 mb-8">
                        {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                            <Star key={i} size={14} className="fill-gold-premium text-gold-premium" />
                        ))}
                    </div>
                    <p className="text-2xl md:text-3xl font-serif italic mb-10 text-white leading-relaxed">
                        "{reviews[currentIndex].content}"
                    </p>
                    <div>
                        <h4 className="text-gold-premium font-sans text-[10px] tracking-[0.4em] uppercase font-bold mb-2">
                            {reviews[currentIndex].name}
                        </h4>
                        <p className="text-gray-600 text-[10px] tracking-widest uppercase mb-12">
                            {reviews[currentIndex].title}
                        </p>
                    </div>
                </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-4">
                {reviews.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentIndex(i)}
                        className={`h-[1px] transition-all duration-700 ${currentIndex === i ? 'w-12 bg-gold-premium' : 'w-4 bg-white/10'}`}
                    />
                ))}
            </div>
        </div>
    )
}

export default ReviewCarousel
