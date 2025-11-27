'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="relative mt-20 glass-effect border-t border-amber-200/30">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-linear-to-br from-amber-500 to-emerald-500 rounded-full flex items-center justify-center">
                                <span className="text-2xl">🍳</span>
                            </div>
                            <span className="text-xl font-extrabold gradient-text">
                                Delicious Recipes
                            </span>
                        </div>
                        <p className="text-gray-600 text-sm">
                            Your ultimate AI-powered recipe companion. Discover, create, and cook amazing dishes!
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold text-gray-800 mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/" className="text-gray-600 hover:text-amber-600 transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/generate-recipe" className="text-gray-600 hover:text-amber-600 transition-colors">
                                    Generate Recipe
                                </Link>
                            </li>
                            <li>
                                <Link href="/ask-ai" className="text-gray-600 hover:text-amber-600 transition-colors">
                                    Ask AI
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="font-bold text-gray-800 mb-4">Categories</h3>
                        <ul className="space-y-2 text-gray-600">
                            <li className="hover:text-emerald-600 transition-colors cursor-pointer">🍝 Italian</li>
                            <li className="hover:text-emerald-600 transition-colors cursor-pointer">🍜 Asian</li>
                            <li className="hover:text-emerald-600 transition-colors cursor-pointer">🌮 Mexican</li>
                            <li className="hover:text-emerald-600 transition-colors cursor-pointer">🥗 Healthy</li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h3 className="font-bold text-gray-800 mb-4">Connect</h3>
                        <div className="flex gap-4">
                            <motion.div
                                className="w-10 h-10 bg-linear-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center cursor-pointer"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <span className="text-white">f</span>
                            </motion.div>
                            <motion.div
                                className="w-10 h-10 bg-linear-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center cursor-pointer"
                                whileHover={{ scale: 1.1, rotate: -5 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <span className="text-white">📷</span>
                            </motion.div>
                            <motion.div
                                className="w-10 h-10 bg-linear-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center cursor-pointer"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <span className="text-white">🐦</span>
                            </motion.div>
                        </div>
                        <p className="text-gray-600 text-sm mt-4">
                            📧 contact@deliciousrecipes.com
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-amber-200/30 mt-8 pt-6 text-center">
                    <p className="text-gray-600 text-sm">
                        © 2025 Delicious Recipes. All rights reserved. Made with ❤️ and AI
                    </p>
                </div>
            </div>
        </footer>
    );
}
