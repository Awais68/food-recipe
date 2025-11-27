'use client';

import { fetchRecipeById, fetchRecipes } from "@/lib/api";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";
import { use } from "react";

export default function RecipeDetails({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [recipe, setRecipe] = useState<any>(null);
  const [relatedRecipes, setRelatedRecipes] = useState<any[]>([]);
  const [summary, setSummary] = useState<string | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [errorSummary, setErrorSummary] = useState<string | null>(null);

  useEffect(() => {
    const getRecipeData = async () => {
      try {
        const fetchedRecipe = await fetchRecipeById(resolvedParams.id);
        setRecipe(fetchedRecipe);

        const allRecipes = await fetchRecipes();
        const filteredRelated = allRecipes
          .filter((r: any) => r.id !== fetchedRecipe.id && r.cuisine === fetchedRecipe.cuisine)
          .sort((a: any, b: any) => b.rating - a.rating)
          .slice(0, 3);
        setRelatedRecipes(filteredRelated);
      } catch (error) {
        console.error("Error fetching recipe details:", error);
      }
    };
    getRecipeData();
  }, [resolvedParams.id]);

  const handleSummarizeRecipe = async () => {
    if (!recipe || !recipe.instructions) return;

    setLoadingSummary(true);
    setErrorSummary(null);
    setSummary(null);

    try {
      const fullRecipeText = `Recipe Name: ${recipe.name}\nIngredients: ${recipe.ingredients.join(", ")}\nInstructions: ${recipe.instructions.join(" ")}`;

      const response = await fetch('/api/summarize-recipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipeText: fullRecipeText }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to summarize recipe');
      }

      setSummary(data.summary);
    } catch (err: any) {
      console.error("Error generating summary:", err);
      setErrorSummary(err.message || "Failed to generate summary. Please try again.");
    } finally {
      setLoadingSummary(false);
    }
  };

  if (!recipe) {
    return (
      <main className="container mx-auto p-4 text-center min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="text-6xl"
        >
          🍳
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div
          className="absolute w-72 h-72 rounded-full opacity-15"
          style={{
            top: '5%',
            right: '5%',
            background: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute w-64 h-64 rounded-full opacity-15"
          style={{
            bottom: '10%',
            left: '10%',
            background: 'linear-gradient(135deg, #10b981, #34d399)',
          }}
          animate={{
            y: [0, 30, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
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
        </motion.div>

        <motion.div
          className="glass-effect rounded-3xl overflow-hidden mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Recipe Hero Image */}
          <div className="relative h-96 w-full">
            <Image
              src={recipe.image || '/placeholder-food.jpg'}
              alt={recipe.name}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

            {/* Title Overlay on Image */}
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">{recipe.name}</h1>
              <div className="flex gap-4 mt-4 flex-wrap">
                <span className="glass-effect px-4 py-2 rounded-full text-sm font-bold text-white">
                  ⏱️ {recipe.prepTimeMinutes} min prep
                </span>
                <span className="glass-effect px-4 py-2 rounded-full text-sm font-bold text-white">
                  🍳 {recipe.cookTimeMinutes} min cook
                </span>
                <span className="glass-effect px-4 py-2 rounded-full text-sm font-bold text-white">
                  🍽️ {recipe.servings} servings
                </span>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="glass-effect p-4 rounded-xl">
                <p className="text-lg font-semibold text-amber-700">🌍 Cuisine</p>
                <p className="text-xl font-bold text-gray-800">{recipe.cuisine}</p>
              </div>
              <div className="glass-effect p-4 rounded-xl">
                <p className="text-lg font-semibold text-emerald-700">📊 Difficulty</p>
                <p className="text-xl font-bold text-gray-800">{recipe.difficulty}</p>
              </div>
              <div className="glass-effect p-4 rounded-xl">
                <p className="text-lg font-semibold text-amber-600">⭐ Rating</p>
                <p className="text-xl font-bold text-gray-800">{recipe.rating} ({recipe.reviewCount} reviews)</p>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-4 text-gray-800">🥗 Ingredients</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {recipe.ingredients.map((ingredient: string, index: number) => (
                  <motion.li
                    key={index}
                    className="glass-effect p-3 rounded-xl flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <span className="text-amber-500 mr-2">✓</span>
                    <span className="text-gray-800">{ingredient}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-4 text-gray-800">👨‍🍳 Instructions</h2>
              <ol className="space-y-4">
                {recipe.instructions.map((instruction: string, index: number) => (
                  <motion.li
                    key={index}
                    className="glass-effect p-4 rounded-xl"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <span className="inline-block w-8 h-8 rounded-full bg-linear-to-r from-amber-500 to-emerald-500 text-white font-bold text-center leading-8 mr-3">
                      {index + 1}
                    </span>
                    <span className="text-gray-800">{instruction}</span>
                  </motion.li>
                ))}
              </ol>
            </div>

            <motion.button
              className="glass-effect text-purple-900 font-bold py-3 px-8 rounded-2xl shadow-lg border-2 border-purple-300 disabled:opacity-50"
              onClick={handleSummarizeRecipe}
              disabled={loadingSummary}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              {loadingSummary ? '✨ Summarizing...' : '🤖 Summarize Recipe with AI'}
            </motion.button>
          </div>
        </motion.div>        {errorSummary && (
          <motion.div
            className="glass-effect border-2 border-red-400 text-red-700 px-6 py-4 rounded-2xl mb-8"
            role="alert"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <strong className="font-bold text-xl">⚠️ Error!</strong>
            <span className="block sm:inline ml-2">{errorSummary}</span>
          </motion.div>
        )}

        {summary && (
          <motion.div
            className="glass-effect p-8 rounded-3xl shadow-2xl mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-4xl font-extrabold mb-6 gradient-text">🧠 AI Summary:</h2>
            <div className="whitespace-pre-wrap leading-relaxed text-lg text-gray-800 bg-white/60 p-6 rounded-2xl">
              {summary}
            </div>
          </motion.div>
        )}

        {relatedRecipes.length > 0 && (
          <section className="mt-12">
            <h2 className="text-4xl font-extrabold mb-8 gradient-text">🔥 Related Recipes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedRecipes.map((relatedRecipe: any, index: number) => (
                <Link key={relatedRecipe.id} href={`/recipes/${relatedRecipe.id}`}>
                  <motion.div
                    className="glass-effect rounded-2xl overflow-hidden cursor-pointer relative group"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)",
                    }}
                  >
                    {/* Related Recipe Image */}
                    <div className="relative h-40 w-full">
                      <Image
                        src={relatedRecipe.image || '/placeholder-food.jpg'}
                        alt={relatedRecipe.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                    </div>

                    <motion.div
                      className="absolute inset-0 bg-linear-to-br from-amber-200 to-emerald-200 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl"
                    />

                    <div className="relative z-10 p-6">
                      <h3 className="text-2xl font-bold mb-3 text-gray-800">
                        {relatedRecipe.name}
                      </h3>
                      <p className="text-lg text-amber-700 font-semibold mb-2">
                        🌍 {relatedRecipe.cuisine}
                      </p>
                      <p className="text-md text-emerald-700 font-bold">
                        ⭐ {relatedRecipe.rating}
                      </p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
