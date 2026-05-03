import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Float, Stars, Sparkles } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Stage from './Stage'
import Lights from './Lights'

const Hero3D = () => {
    return (
        <section className="relative h-screen w-full bg-[#050505] overflow-hidden flex flex-col md:items-center md:justify-center lg:justify-center">
            {/* Luxury Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(197,160,33,0.1)_0%,rgba(0,0,0,1)_80%)]" />
                <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')]" />
            </div>

            {/* Content Overlay */}
            <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 pt-32 md:pt-20">

                {/* Left Side: Typography */}
                <div className="w-full md:w-1/2 text-center md:text-left mt-0 px-4 md:px-0">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <h1 className="text-3xl sm:text-5xl md:text-8xl font-serif text-white leading-[1.3] md:leading-[1.1] mb-6 md:mb-8">
                            Occasion <span className="text-white italic block md:inline mt-1 md:mt-0">Events</span>
                        </h1>
                        <p className="text-gold-premium font-sans text-xl md:text-3xl font-semibold tracking-[0.15em] mb-4 md:mb-6 mx-auto md:mx-0">
                            Plan. Celebrate. Repeat.
                        </p>
                        <p className="text-gray-400 text-sm md:text-lg max-w-lg mb-8 md:mb-12 leading-relaxed font-sans font-light mx-auto md:mx-0">
                            Crafting unforgettable moments with unparalleled sophistication.
                            Occasion Events transforms spaces into dreamscapes.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center md:justify-start items-center mb-16 md:mb-0">
                            <a
                                href="#contact"
                                className="w-full sm:w-auto text-center gold-gradient text-black px-8 md:px-10 py-4 md:py-5 rounded-sm font-bold tracking-widest text-[10px] md:text-sm uppercase transition-all hover:scale-105 active:scale-95 shadow-2xl"
                            >
                                Inquire Now
                            </a>
                            <Link
                                to="/gallery"
                                className="w-full sm:w-auto text-center border border-white/20 text-white hover:border-gold-premium px-8 md:px-10 py-4 md:py-5 rounded-sm font-bold tracking-widest text-[10px] md:text-sm uppercase transition-all hover:bg-white/5"
                            >
                                Explore Portfolio
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Right Side: 3D Scene */}
                <div className="w-full h-[40vh] md:h-[80vh] md:w-1/2 relative cursor-grab active:cursor-grabbing">
                    <Canvas dpr={[1, 2]} shadows>
                        <PerspectiveCamera makeDefault position={[0, 2, 12]} fov={45} />
                        <color attach="background" args={['#050505']} />
                        <fog attach="fog" args={['#050505', 10, 25]} />

                        <Suspense fallback={null}>
                            <Stage />
                            <Lights />
                            <Sparkles count={100} scale={15} size={2} color="#C5A021" speed={0.5} />
                            <Stars radius={50} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
                        </Suspense>

                        <OrbitControls
                            enableZoom={false}
                            enablePan={false}
                            autoRotate
                            autoRotateSpeed={0.3}
                            maxPolarAngle={Math.PI / 2}
                            minPolarAngle={Math.PI / 3}
                        />
                    </Canvas>

                    {/* Subtle Glow Behind Canvas */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-premium/10 blur-[120px] rounded-full -z-10" />
                </div>
            </div>

            {/* Discover Label */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
                <span className="text-[10px] tracking-[0.4em] uppercase text-gray-500 font-bold">Discover</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-[1px] h-16 bg-gradient-to-b from-gold-premium to-transparent"
                />
            </div>
        </section>
    )
}

export default Hero3D
