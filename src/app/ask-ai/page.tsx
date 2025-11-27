'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AskAiPage() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setAnswer(null);

    try {
      const response = await fetch('/api/ask-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get answer');
      }

      setAnswer(data.answer);
    } catch (err: any) {
      console.error("Error answering question:", err);
      setError(err.message || "Failed to get an answer. Please try again.");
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
            top: '15%',
            left: '10%',
            background: 'linear-gradient(135deg, #10b981, #34d399)',
          }}
          animate={{
            y: [0, -40, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute w-80 h-80 rounded-full opacity-20"
          style={{
            bottom: '15%',
            right: '5%',
            background: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
          }}
          animate={{
            y: [0, 40, 0],
            rotate: [360, 0],
          }}
          transition={{
            duration: 14,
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
            💬 Ask AI a Cooking Question
          </h1>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="mb-8 p-8 glass-effect rounded-3xl shadow-2xl max-w-2xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <label htmlFor="question" className="block text-xl font-bold text-gray-800 mb-3">
            🤔 Your Question:
          </label>
          <textarea
            id="question"
            className="mt-1 block w-full px-6 py-4 border-2 border-emerald-300 rounded-xl shadow-sm focus:ring-4 focus:ring-emerald-400 focus:border-emerald-500 text-lg h-40 bg-white/80"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g., How do I perfectly poach an egg? What's the best way to make fluffy pancakes?"
            required
          />
          <motion.button
            type="submit"
            className="mt-6 w-full px-8 py-4 text-lg font-bold rounded-xl shadow-lg text-white bg-linear-to-r from-emerald-500 to-amber-500"
            disabled={loading}
            whileHover={{ scale: 1.03, y: -3 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? '🔍 Getting Answer...' : '📩 Submit Question'}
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

        {answer && (
          <motion.div
            className="max-w-4xl mx-auto p-8 glass-effect rounded-3xl shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-4xl font-extrabold mb-6 gradient-text">🧠 AI Answer:</h2>
            <div className="whitespace-pre-wrap leading-relaxed text-lg text-gray-800 bg-white/60 p-6 rounded-2xl">
              {answer}
            </div>
          </motion.div>
        )}
      </div>
    </main>
  );
}
