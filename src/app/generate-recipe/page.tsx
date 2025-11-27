'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function GenerateRecipePage() {
  const [ingredients, setIngredients] = useState('');
  const [generatedRecipe, setGeneratedRecipe] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setGeneratedRecipe(null);

    try {
      const response = await fetch('/api/generate-recipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ingredients: ingredients.split(',').map(item => item.trim())
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate recipe');
      }

      setGeneratedRecipe(data.recipe);
    } catch (err: any) {
      console.error("Error generating recipe:", err);
      setError(err.message || "Failed to generate recipe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div
          className="absolute w-96 h-96 rounded-full opacity-20"
          style={{
            top: '10%',
            right: '10%',
            background: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
          }}
          animate={{
            y: [0, -50, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute w-80 h-80 rounded-full opacity-20"
          style={{
            bottom: '10%',
            left: '5%',
            background: 'linear-gradient(135deg, #10b981, #34d399)',
          }}
          animate={{
            y: [0, 50, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link href="/">
            <motion.button
              className="mb-6 glass-effect text-gray-700 font-semibold py-2 px-4 rounded-xl"
              whileHover={{ scale: 1.05, x: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              ← Back to Home
            </motion.button>
          </Link>

          <h1 className="text-5xl md:text-6xl font-extrabold mb-8 text-center gradient-text">
            ✨ Generate Recipe with AI
          </h1>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="mb-8 p-8 glass-effect rounded-3xl shadow-2xl max-w-2xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <label htmlFor="ingredients" className="block text-xl font-bold text-gray-800 mb-3">
            🥗 Enter Ingredients (comma-separated):
          </label>
          <input
            type="text"
            id="ingredients"
            className="mt-1 block w-full px-6 py-4 border-2 border-amber-300 rounded-xl shadow-sm focus:ring-4 focus:ring-amber-400 focus:border-amber-500 text-lg bg-white/80"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="e.g., chicken, rice, broccoli, garlic"
            required
          />
          <motion.button
            type="submit"
            className="mt-6 w-full px-8 py-4 text-lg font-bold rounded-xl shadow-lg text-white bg-linear-to-r from-amber-500 to-emerald-500"
            disabled={loading}
            whileHover={{ scale: 1.03, y: -3 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? '🔄 Generating...' : '🎯 Generate Recipe'}
          </motion.button>
        </motion.form>

        {error && (
          <motion.div
            className="max-w-2xl mx-auto glass-effect border-2 border-red-400 text-red-700 px-6 py-4 rounded-2xl mb-8"
            role="alert"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <strong className="font-bold text-xl">⚠️ Error!</strong>
            <span className="block sm:inline ml-2">{error}</span>
          </motion.div>
        )}

        {generatedRecipe && (
          <motion.div
            className="max-w-4xl mx-auto p-8 glass-effect rounded-3xl shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-4xl font-extrabold mb-6 gradient-text">🍽️ Your Generated Recipe:</h2>
            <div className="whitespace-pre-wrap leading-relaxed text-lg text-gray-800 bg-white/60 p-6 rounded-2xl">
              {generatedRecipe}
            </div>
          </motion.div>
        )}
      </div>
    </main>
  );
}
