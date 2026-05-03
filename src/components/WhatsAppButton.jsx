import React from 'react'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

const WhatsAppButton = () => {
    return (
        <motion.a
            href="https://wa.me/918051436534"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-8 right-8 z-[100] bg-gold-premium p-4 rounded-full shadow-[0_0_30px_rgba(197,160,33,0.4)] flex items-center justify-center transition-all group"
        >
            <MessageCircle size={28} className="text-black" />
            <span className="absolute right-full mr-4 bg-luxury-black border border-gold-premium/30 px-4 py-2 rounded-sm text-[10px] tracking-[0.3em] uppercase font-bold text-gold-premium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
                Inquire via WhatsApp
            </span>
        </motion.a>
    )
}

export default WhatsAppButton
