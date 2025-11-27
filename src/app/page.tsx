'use client';

import { fetchRecipes } from "@/lib/api";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import FeaturedCarousel from "@/components/FeaturedCarousel";

export default function Home() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const getRecipes = async () => {
      const fetchedRecipes = await fetchRecipes();
      setRecipes(fetchedRecipes);
    };
    getRecipes();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
    },
  };

  const floatingShapes = [
    { size: 100, top: "10%", left: "5%", delay: 0 },
    { size: 150, top: "20%", right: "10%", delay: 2 },
    { size: 80, bottom: "15%", left: "15%", delay: 4 },
    { size: 120, bottom: "25%", right: "5%", delay: 1 },
    { size: 90, top: "50%", left: "50%", delay: 3 },
  ];

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Featured Carousel */}
        <FeaturedCarousel recipes={recipes} />
      </div>

      {/* Animated Background Shapes */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {floatingShapes.map((shape, index) => (
          <motion.div
            key={index}
            className="absolute rounded-full opacity-20"
            style={{
              width: shape.size,
              height: shape.size,
              top: shape.top,
              bottom: shape.bottom,
              left: shape.left,
              right: shape.right,
              background: index % 2 === 0
                ? "linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)"
                : "linear-gradient(135deg, #10b981 0%, #34d399 100%)",
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8 + index * 2,
              repeat: Infinity,
              delay: shape.delay,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <div className="relative z-10 container mx-auto px-4 pt-16 pb-12">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <motion.h1
            className="text-7xl md:text-8xl font-extrabold mb-6 gradient-text"
            animate={{
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            🍳 Delicious Recipes
          </motion.h1>
          <motion.p
            className="text-2xl md:text-3xl text-gray-700 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Discover, Create & Cook Amazing Dishes with AI
          </motion.p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Link href="/generate-recipe">
            <motion.button
              className="glass-effect text-amber-900 font-bold py-4 px-8 rounded-2xl shadow-2xl border-2 border-amber-300"
              whileHover={{
                scale: 1.08,
                boxShadow: "0 20px 40px rgba(245, 158, 11, 0.4)",
                y: -5,
              }}
              whileTap={{ scale: 0.95 }}
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                y: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            >
              <span className="text-xl">✨ Generate Recipe with AI</span>
            </motion.button>
          </Link>
          <Link href="/ask-ai">
            <motion.button
              className="glass-effect text-emerald-900 font-bold py-4 px-8 rounded-2xl shadow-2xl border-2 border-emerald-300"
              whileHover={{
                scale: 1.08,
                boxShadow: "0 20px 40px rgba(16, 185, 129, 0.4)",
                y: -5,
              }}
              whileTap={{ scale: 0.95 }}
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                y: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.3,
                },
              }}
            >
              <span className="text-xl">💬 Ask AI a Question</span>
            </motion.button>
          </Link>
        </motion.div>

        {/* Recipes Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {recipes.map((recipe: any) => (
            <Link key={recipe.id} href={`/recipes/${recipe.id}`}>
              <motion.div
                className="glass-effect rounded-2xl overflow-hidden cursor-pointer relative group"
                variants={cardVariants}
                whileHover={{
                  scale: 1.05,
                  rotateY: 5,
                  boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Recipe Image */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={recipe.image || '/placeholder-food.jpg'}
                    alt={recipe.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />

                  {/* Difficulty Badge */}
                  <div className="absolute top-3 right-3 glass-effect px-3 py-1 rounded-full text-xs font-bold text-gray-800">
                    📊 {recipe.difficulty}
                  </div>
                </div>

                {/* Gradient Overlay on Hover */}
                <motion.div
                  className="absolute inset-0 bg-linear-to-br from-amber-200 to-emerald-200 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl"
                />

                <div className="relative z-10 p-6">
                  <motion.h2
                    className="text-2xl font-bold mb-3 text-gray-800"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {recipe.name}
                  </motion.h2>

                  <div className="space-y-2">
                    <p className="text-lg text-amber-700 font-semibold flex items-center gap-2">
                      🌍 {recipe.cuisine}
                    </p>
                    <div className="flex items-center gap-2">
                      <p className="text-md text-emerald-700 font-bold flex items-center gap-1">
                        ⭐ {recipe.rating}
                      </p>
                      <p className="text-sm text-gray-600">({recipe.reviewCount} reviews)</p>
                    </div>
                    <p className="text-sm text-gray-600 flex items-center gap-2">
                      ⏱️ {recipe.prepTimeMinutes + recipe.cookTimeMinutes} mins total
                    </p>
                  </div>
                </div>

                {/* Decorative Corner Element */}
                <motion.div
                  className="absolute -top-4 -right-4 w-16 h-16 bg-linear-to-br from-amber-400 to-emerald-400 rounded-full opacity-50"
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                />
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
