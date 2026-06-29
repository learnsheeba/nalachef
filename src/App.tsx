import { useState, useEffect } from "react";
import { Sparkles, Soup, Heart, MessageSquare, Compass, ShieldCheck, ArrowRight, Download } from "lucide-react";

import { PRELOADED_RECIPES, REVIEWS } from "./data";
import { Recipe, Review } from "./types";

import ThemeToggle from "./components/ThemeToggle";
import Hero from "./components/Hero";
import ChefAIPanel from "./components/ChefAIPanel";
import RecipeSection from "./components/RecipeSection";
import FeaturesSection from "./components/FeaturesSection";
import SEOExplorer from "./components/SEOExplorer";
import ReviewsSection from "./components/ReviewsSection";
import CommunitySocial from "./components/CommunitySocial";
import Footer from "./components/Footer";

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [recipes, setRecipes] = useState<Recipe[]>(PRELOADED_RECIPES);
  const [activeRecipeId, setActiveRecipeId] = useState<string>("tuscan-chicken");
  const [reviews, setReviews] = useState<Review[]>(REVIEWS);

  // Sync dark class on document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  const toggleDark = () => {
    setIsDark(!isDark);
  };

  // Add custom spawned recipe to state and focus on it
  const handleRecipeGenerated = (newRecipe: Recipe) => {
    const uniqueId = `ai-${Date.now()}`;
    const formatted: Recipe = {
      ...newRecipe,
      id: uniqueId,
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800", // delightful gourmet generic fallback
      category: "AI Crafted Masterpiece"
    };

    setRecipes((prev) => [formatted, ...prev]);
    setActiveRecipeId(uniqueId);

    // Scroll smoothly to active cooking section
    const element = document.getElementById("active-tour-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Add verified review to state
  const handleAddReview = (newReview: Review) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  // Helper scroll anchors
  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className={`min-h-screen font-sans antialiased text-neutral-800 bg-white dark:bg-neutral-950 dark:text-neutral-200 transition-colors duration-300`}>
      
      {/* Sleek Floating Navigation Bar */}
      <nav id="navbar" className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-[#0A0A0B]/80 backdrop-blur-md border-b border-neutral-200/40 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToId("hero-section")}>
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
              <span className="text-xl font-bold text-white">N</span>
            </div>
            <span className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white">
              NalaChef
            </span>
          </div>

          {/* Nav Links (Desktop) */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600 dark:text-zinc-400">
            <button onClick={() => scrollToId("chef-ai-anchor")} className="hover:text-orange-400 transition-colors cursor-pointer">Spark AI</button>
            <button onClick={() => scrollToId("active-tour-section")} className="hover:text-orange-400 transition-colors cursor-pointer">Recipes</button>
            <button onClick={() => scrollToId("features-section")} className="hover:text-orange-400 transition-colors cursor-pointer">Features</button>
            <button onClick={() => scrollToId("seo-explorer-section")} className="hover:text-orange-400 transition-colors cursor-pointer">Culinary SEO</button>
            <button onClick={() => scrollToId("reviews-section")} className="hover:text-orange-400 transition-colors cursor-pointer">Reviews</button>
          </div>

          {/* Theme switcher and Download Button */}
          <div className="flex items-center gap-4">
            <ThemeToggle isDark={isDark} toggleDark={toggleDark} />
            <button
              onClick={() => scrollToId("hero-section")}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-orange-500/20 flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Download App</span>
            </button>
          </div>

        </div>
      </nav>

      {/* Hero Presentation & Download Center */}
      <Hero 
        onExploreRecipes={() => scrollToId("active-tour-section")} 
        onSparkClick={() => scrollToId("chef-ai-anchor")} 
      />

      {/* Main Content Sections Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 py-16">
        
        {/* Spark AI Custom Generator Block */}
        <div id="chef-ai-anchor" className="scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-500 block">
              Sensory AI Cooking Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 dark:text-white tracking-tight">
              Don't guess what's for dinner. Create it.
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Type whatever ingredients are sitting in your fridge, select a dietary constraint, and our customized Gemini deep-learning recipe processor will compile an elegant, complete meal card ready for cooking.
            </p>
          </div>
          
          <ChefAIPanel onRecipeGenerated={handleRecipeGenerated} />
        </div>

        {/* Interactive Recipe Tour Section (Dashboard) */}
        <div id="active-tour-section" className="scroll-mt-24 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-500 block">
              Interactive Recipe Integration Tour
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 dark:text-white tracking-tight">
              Interactive Culinary Companion Mode
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Select a preloaded master dish (or cook a newly spawned AI custom recipe). Click servings multipliers to scale ingredient amounts, check off steps as you complete them, monitor timers, and chat with NalaChef AI about milk substitutions or wine pairings.
            </p>
          </div>

          <RecipeSection 
            recipes={recipes} 
            activeRecipeId={activeRecipeId} 
            setActiveRecipeId={setActiveRecipeId} 
          />
        </div>

        {/* Core Product Features Section */}
        <div className="w-full">
          <FeaturesSection />
        </div>

        {/* SEO-Optimized Snippet Explorer */}
        <div className="w-full">
          <SEOExplorer recipes={recipes} activeRecipeId={activeRecipeId} />
        </div>

        {/* Social Proof Reviews Dashboard */}
        <div className="w-full">
          <ReviewsSection reviews={reviews} recipes={recipes} onAddReview={handleAddReview} />
        </div>

        {/* Social Sharing Intent previews */}
        <div className="w-full">
          <CommunitySocial recipes={recipes} activeRecipeId={activeRecipeId} />
        </div>

      </main>

      {/* Footer Navigation */}
      <Footer />

    </div>
  );
}
