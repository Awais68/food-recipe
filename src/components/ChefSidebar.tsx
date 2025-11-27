'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ChefSidebar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Toggle Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed right-4 top-24 z-40 glass-effect w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                animate={{ rotate: isOpen ? 180 : 0 }}
            >
                👨‍🍳
            </motion.button>

            {/* Sidebar */}
            <motion.div
                className="fixed right-0 top-0 h-full w-80 glass-effect border-l border-amber-200/30 shadow-2xl z-50 overflow-y-auto"
                initial={{ x: '100%' }}
                animate={{ x: isOpen ? 0 : '100%' }}
                transition={{ type: 'spring', damping: 20 }}
            >
                <div className="p-6">
                    {/* Close Button */}
                    <button
                        onClick={() => setIsOpen(false)}
                        className="absolute top-4 right-4 glass-effect w-8 h-8 rounded-full flex items-center justify-center text-gray-600 hover:bg-red-100"
                    >
                        ✕
                    </button>

                    {/* Header */}
                    <h2 className="text-2xl font-extrabold gradient-text mb-6 mt-8">
                        👨‍🍳 Featured Chefs
                    </h2>

                    {/* Chef Cards */}
                    <div className="space-y-4">
                        {[
                            { name: 'Chef Maria', specialty: 'Italian Cuisine', rating: 4.9, recipes: 45 },
                            { name: 'Chef David', specialty: 'Asian Fusion', rating: 4.8, recipes: 38 },
                            { name: 'Chef Sophie', specialty: 'French Pastry', rating: 5.0, recipes: 52 },
                            { name: 'Chef Antonio', specialty: 'Mediterranean', rating: 4.7, recipes: 41 },
                        ].map((chef, index) => (
                            <motion.div
                                key={index}
                                className="glass-effect rounded-2xl p-4 cursor-pointer"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.05, x: -5 }}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-16 h-16 bg-linear-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-3xl">
                                        👨‍🍳
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-gray-800">{chef.name}</h3>
                                        <p className="text-sm text-amber-700">{chef.specialty}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-xs text-emerald-600 font-bold">
                                                ⭐ {chef.rating}
                                            </span>
                                            <span className="text-xs text-gray-600">
                                                📝 {chef.recipes} recipes
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Chef Tips */}
                    <div className="mt-8 glass-effect rounded-2xl p-4 border-2 border-amber-300">
                        <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                            💡 Chef&apos;s Tip of the Day
                        </h3>
                        <p className="text-sm text-gray-700 italic">
                            &quot;Always season your food at every stage of cooking, not just at the end.
                            This builds layers of flavor!&quot;
                        </p>
                        <p className="text-xs text-right mt-2 text-amber-600 font-semibold">
                            - Chef Maria
                        </p>
                    </div>                    {/* Stats */}
                    <div className="mt-6 grid grid-cols-2 gap-3">
                        <div className="glass-effect rounded-xl p-3 text-center">
                            <div className="text-2xl font-bold gradient-text">150+</div>
                            <div className="text-xs text-gray-600">Total Chefs</div>
                        </div>
                        <div className="glass-effect rounded-xl p-3 text-center">
                            <div className="text-2xl font-bold gradient-text">2.5k+</div>
                            <div className="text-xs text-gray-600">Recipes</div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Backdrop */}
            {isOpen && (
                <motion.div
                    className="fixed inset-0 bg-black/30 z-40"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
}
