'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Recipe {
    id: number;
    name: string;
    image: string;
    cuisine: string;
    rating: number;
    difficulty: string;
}

export default function FeaturedCarousel({ recipes }: { recipes: Recipe[] }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const featuredRecipes = recipes.slice(0, 5);

    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1);
            setCurrentIndex((prev) => (prev + 1) % featuredRecipes.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [featuredRecipes.length]);

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.9,
        }),
        center: {
            x: 0,
            opacity: 1,
            scale: 1,
        },
        exit: (direction: number) => ({
            x: direction < 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.9,
        }),
    };

    const paginate = (newDirection: number) => {
        setDirection(newDirection);
        setCurrentIndex((prev) => {
            let next = prev + newDirection;
            if (next < 0) next = featuredRecipes.length - 1;
            if (next >= featuredRecipes.length) next = 0;
            return next;
        });
    };

    if (featuredRecipes.length === 0) return null;

    return (
        <div className="relative w-full h-[600px] md:h-[700px] mb-12 px-4 md:px-8">
            <div className="relative h-full flex items-center justify-center overflow-hidden rounded-3xl shadow-2xl">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                    <motion.div
                        key={currentIndex}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: "spring", stiffness: 300, damping: 30 },
                            opacity: { duration: 0.3 },
                            scale: { duration: 0.3 },
                        }}
                        className="absolute w-full h-full rounded-3xl overflow-hidden"
                    >
                        <Link href={`/recipes/${featuredRecipes[currentIndex].id}`}>
                            <div className="relative w-full h-full cursor-pointer group">
                                {/* Background Image */}
                                <Image
                                    src={featuredRecipes[currentIndex].image}
                                    alt={featuredRecipes[currentIndex].name}
                                    fill
                                    className="object-cover"
                                    priority
                                    sizes="100vw"
                                />

                                {/* Gradient Overlay - Darker at bottom */}
                                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />

                                {/* Content - Bottom Left */}
                                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                                    <motion.div
                                        className="max-w-4xl"
                                        initial={{ y: 50, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.2, duration: 0.5 }}
                                    >
                                        <motion.span
                                            className="inline-block px-5 py-2 bg-linear-to-r from-amber-500 to-emerald-500 text-white rounded-full text-sm md:text-base font-bold mb-4"
                                            initial={{ scale: 0, x: -20 }}
                                            animate={{ scale: 1, x: 0 }}
                                            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                                        >
                                            ⭐ FEATURED RECIPE
                                        </motion.span>

                                        <motion.h1
                                            className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-4 leading-tight drop-shadow-lg"
                                            initial={{ y: 30, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{ delay: 0.4, duration: 0.6 }}
                                        >
                                            {featuredRecipes[currentIndex].name}
                                        </motion.h1>

                                        <motion.button
                                            className="bg-linear-to-r from-amber-500 to-emerald-500 text-white px-8 py-3 rounded-full font-bold text-base md:text-lg shadow-2xl mt-2"
                                            initial={{ scale: 0, x: -20 }}
                                            animate={{ scale: 1, x: 0 }}
                                            transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                                            whileHover={{ scale: 1.05, x: 5 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            View Recipe →
                                        </motion.button>
                                    </motion.div>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                </AnimatePresence>

                {/* Navigation Arrows */}
                <button
                    onClick={() => paginate(-1)}
                    className="absolute left-8 md:left-12 z-10 glass-effect w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-xl md:text-2xl text-white hover:scale-110 transition-transform border-2 border-white/30 shadow-xl"
                >
                    ←
                </button>
                <button
                    onClick={() => paginate(1)}
                    className="absolute right-8 md:right-12 z-10 glass-effect w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-xl md:text-2xl text-white hover:scale-110 transition-transform border-2 border-white/30 shadow-xl"
                >
                    →
                </button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-3 mt-6">
                {featuredRecipes.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => {
                            setDirection(index > currentIndex ? 1 : -1);
                            setCurrentIndex(index);
                        }}
                        className={`h-2.5 rounded-full transition-all shadow-lg ${index === currentIndex
                            ? 'w-10 bg-linear-to-r from-amber-500 to-emerald-500'
                            : 'w-2.5 bg-gray-400 hover:bg-gray-300'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}