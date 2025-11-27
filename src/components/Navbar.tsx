'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [user, setUser] = useState<{ name: string; email: string } | null>(null);
    const [isClient, setIsClient] = useState(false);
    const router = useRouter();

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
        if (isClient) {
            const userData = localStorage.getItem('user');
            if (userData) {
                setUser(JSON.parse(userData));
            }
        }
    }, [isClient]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        setIsProfileOpen(false);
        router.push('/login');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-amber-200/30">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/">
                        <motion.div
                            className="flex items-center gap-3 cursor-pointer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <div className="w-10 h-10 bg-linear-to-br from-amber-500 to-emerald-500 rounded-full flex items-center justify-center">
                                <span className="text-2xl">🍳</span>
                            </div>
                            <span className="text-2xl font-extrabold gradient-text hidden sm:block">
                                Delicious Recipes
                            </span>
                        </motion.div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link href="/">
                            <motion.span
                                className="text-gray-700 font-semibold hover:text-amber-600 transition-colors"
                                whileHover={{ y: -2 }}
                            >
                                Home
                            </motion.span>
                        </Link>
                        <Link href="/generate-recipe">
                            <motion.span
                                className="text-gray-700 font-semibold hover:text-emerald-600 transition-colors"
                                whileHover={{ y: -2 }}
                            >
                                Generate Recipe
                            </motion.span>
                        </Link>
                        <Link href="/ask-ai">
                            <motion.span
                                className="text-gray-700 font-semibold hover:text-purple-600 transition-colors"
                                whileHover={{ y: -2 }}
                            >
                                Ask AI
                            </motion.span>
                        </Link>
                    </div>

                    {/* Profile Avatar or Login */}
                    <div className="relative">
                        {user ? (
                            <>
                                <motion.button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="flex items-center gap-2 glass-effect px-3 py-2 rounded-full"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <div className="w-8 h-8 bg-linear-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="hidden sm:inline text-sm font-semibold text-gray-700">{user.name}</span>
                                </motion.button>

                                {/* Profile Dropdown */}
                                {isProfileOpen && (
                                    <motion.div
                                        className="absolute right-0 mt-2 w-48 glass-effect rounded-xl shadow-2xl border border-amber-200/30 overflow-hidden"
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                    >
                                        <div className="p-3 border-b border-amber-200/30">
                                            <p className="font-bold text-gray-800">{user.name}</p>
                                            <p className="text-sm text-gray-600">{user.email}</p>
                                        </div>
                                        <Link href="/profile">
                                            <div className="px-4 py-2 hover:bg-amber-100 transition-colors cursor-pointer">
                                                <span className="text-gray-700">👤 Profile</span>
                                            </div>
                                        </Link>
                                        <Link href="/settings">
                                            <div className="px-4 py-2 hover:bg-amber-100 transition-colors cursor-pointer">
                                                <span className="text-gray-700">⚙️ Settings</span>
                                            </div>
                                        </Link>
                                        <div className="border-t border-amber-200/30">
                                            <button onClick={handleLogout} className="w-full px-4 py-2 hover:bg-red-100 transition-colors text-left">
                                                <span className="text-red-600">🚪 Logout</span>
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </>
                        ) : (
                            <Link href="/login">
                                <motion.button
                                    className="glass-effect px-4 py-2 rounded-full font-semibold text-gray-700 hover:border-amber-400 border-2 border-transparent transition-colors"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Login
                                </motion.button>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden glass-effect p-2 rounded-lg"
                    >
                        <div className="w-6 h-5 flex flex-col justify-between">
                            <span className="w-full h-0.5 bg-gray-700 rounded"></span>
                            <span className="w-full h-0.5 bg-gray-700 rounded"></span>
                            <span className="w-full h-0.5 bg-gray-700 rounded"></span>
                        </div>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <motion.div
                        className="md:hidden py-4 space-y-2"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                    >
                        <Link href="/">
                            <div className="px-4 py-2 hover:bg-amber-100 rounded-lg">Home</div>
                        </Link>
                        <Link href="/generate-recipe">
                            <div className="px-4 py-2 hover:bg-emerald-100 rounded-lg">Generate Recipe</div>
                        </Link>
                        <Link href="/ask-ai">
                            <div className="px-4 py-2 hover:bg-purple-100 rounded-lg">Ask AI</div>
                        </Link>
                    </motion.div>
                )}
            </div>
        </nav>
    );
}
