'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const router = useRouter();

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        // Store user data in localStorage
        localStorage.setItem('user', JSON.stringify({ email, name }));
        router.push('/');
    };

    const handleGoogleSignup = () => {
        // Simulate Google signup
        localStorage.setItem('user', JSON.stringify({
            email: 'user@gmail.com',
            name: 'Google User',
            avatar: '👤'
        }));
        router.push('/');
    };

    return (
        <main className="min-h-screen flex items-center justify-center relative overflow-hidden py-12">
            {/* Animated Background Shapes */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full opacity-20"
                    style={{
                        width: 80 + i * 25,
                        height: 80 + i * 25,
                        background: i % 2 === 0
                            ? 'linear-gradient(135deg, #f59e0b, #fbbf24)'
                            : 'linear-gradient(135deg, #10b981, #34d399)',
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        y: [0, -40, 0],
                        x: [0, 30, 0],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 8 + i,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}

            <motion.div
                className="glass-effect rounded-3xl p-8 md:p-12 max-w-md w-full mx-4 relative z-10 border-2 border-emerald-200/50"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                {/* Logo */}
                <motion.div
                    className="flex justify-center mb-6"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                >
                    <div className="w-20 h-20 bg-linear-to-br from-emerald-500 to-amber-500 rounded-full flex items-center justify-center">
                        <span className="text-5xl">👨‍🍳</span>
                    </div>
                </motion.div>

                <h1 className="text-4xl font-extrabold text-center gradient-text mb-2">
                    Join Us Today!
                </h1>
                <p className="text-center text-gray-600 mb-8">
                    Create your account and start cooking
                </p>

                {/* Google Signup Button */}
                <motion.button
                    onClick={handleGoogleSignup}
                    className="w-full glass-effect border-2 border-gray-300 rounded-xl py-3 px-4 mb-4 flex items-center justify-center gap-3 font-semibold text-gray-700 hover:border-emerald-400 transition-colors"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <svg className="w-6 h-6" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Sign up with Google
                </motion.button>

                <div className="flex items-center gap-4 mb-6">
                    <div className="flex-1 h-px bg-gray-300"></div>
                    <span className="text-gray-500 text-sm">OR</span>
                    <div className="flex-1 h-px bg-gray-300"></div>
                </div>

                {/* Signup Form */}
                <form onSubmit={handleSignup} className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full glass-effect border-2 border-emerald-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                            placeholder="John Doe"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full glass-effect border-2 border-emerald-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full glass-effect border-2 border-emerald-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                            placeholder="••••••••"
                            required
                            minLength={6}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full glass-effect border-2 border-emerald-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                            placeholder="••••••••"
                            required
                            minLength={6}
                        />
                    </div>

                    <div className="flex items-start gap-2">
                        <input type="checkbox" className="w-4 h-4 mt-1 accent-emerald-500" required />
                        <span className="text-sm text-gray-600">
                            I agree to the{' '}
                            <a href="#" className="text-emerald-600 hover:text-emerald-700 font-semibold">
                                Terms of Service
                            </a>{' '}
                            and{' '}
                            <a href="#" className="text-emerald-600 hover:text-emerald-700 font-semibold">
                                Privacy Policy
                            </a>
                        </span>
                    </div>

                    <motion.button
                        type="submit"
                        className="w-full bg-linear-to-r from-emerald-500 to-amber-500 text-white font-bold py-3 rounded-xl"
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        Create Account
                    </motion.button>
                </form>

                <p className="text-center mt-6 text-gray-600">
                    Already have an account?{' '}
                    <Link href="/login" className="text-emerald-600 hover:text-emerald-700 font-bold">
                        Sign In
                    </Link>
                </p>
            </motion.div>
        </main>
    );
}
