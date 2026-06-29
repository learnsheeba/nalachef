import { useState } from "react";
import { Search, Globe, Code, FileCode, CheckCircle2 } from "lucide-react";
import { Recipe } from "../types";

interface SEOExplorerProps {
  recipes: Recipe[];
  activeRecipeId: string;
}

export default function SEOExplorer({ recipes, activeRecipeId }: SEOExplorerProps) {
  const activeRecipe = recipes.find(r => r.id === activeRecipeId) || recipes[0];
  const [showJsonLd, setShowJsonLd] = useState(false);

  // Structured JSON-LD representation
  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    "name": activeRecipe.title,
    "image": [activeRecipe.image || "https://nalachef.com/logo.png"],
    "author": {
      "@type": "Organization",
      "name": "NalaChef Kitchen"
    },
    "datePublished": "2026-06-29",
    "description": activeRecipe.description,
    "prepTime": "PT15M",
    "cookTime": "PT20M",
    "totalTime": "PT35M",
    "recipeYield": `${activeRecipe.servings} servings`,
    "recipeCategory": activeRecipe.category || "Classic Dinners",
    "recipeCuisine": "Global Fusion",
    "nutrition": {
      "@type": "NutritionInformation",
      "calories": `${activeRecipe.nutrition?.calories || 450} calories`,
      "proteinContent": activeRecipe.nutrition?.protein || "25g",
      "fatContent": activeRecipe.nutrition?.fat || "15g",
      "carbohydrateContent": activeRecipe.nutrition?.carbs || "10g"
    },
    "recipeIngredient": activeRecipe.ingredients.map(ing => `${ing.amount} ${ing.unit} ${ing.name}`),
    "recipeInstructions": activeRecipe.instructions.map((step, idx) => ({
      "@type": "HowToStep",
      "text": step,
      "position": idx + 1
    }))
  };

  return (
    <section id="seo-explorer-section" className="py-20 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* SEO Explanation Text */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500 block">
              Culinary Search Optimization
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
              SEO-Engineered to magnetize food lovers.
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Every recipe generated on NalaChef is pre-configured with industry-standard <strong>schema.org</strong> structured JSON-LD markup. 
              This tells Google, Bing, and Pinterest exactly how to catalog prep times, ingredients, calorie ratings, and cooking reviews.
            </p>

            <div className="space-y-4">
              <div className="flex gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-neutral-700 dark:text-neutral-300">
                  <strong>Rich Cards Visibility</strong>: Show up in Google carousel search results with beautiful star reviews and cooking times.
                </span>
              </div>
              <div className="flex gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-neutral-700 dark:text-neutral-300">
                  <strong>Pinterest Rich Pins Ready</strong>: Your created recipes instantly format as ingredients checklists on visual boards.
                </span>
              </div>
              <div className="flex gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-neutral-700 dark:text-neutral-300">
                  <strong>Smarter Voice Assistant Search</strong>: Structured instructions allow Alexa and Siri to read your meals aloud seamlessly.
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowJsonLd(!showJsonLd)}
              className="px-6 py-3 border border-neutral-300 dark:border-neutral-800 hover:border-amber-500 dark:hover:border-amber-500 rounded-xl text-xs font-bold text-neutral-800 dark:text-neutral-300 transition-colors flex items-center gap-2 cursor-pointer"
            >
              {showJsonLd ? <Globe className="w-4 h-4" /> : <Code className="w-4 h-4" />}
              {showJsonLd ? "Show Google Snippet Preview" : "Inspect Schema.org JSON-LD Markup"}
            </button>
          </div>

          {/* Interactive Visualizer */}
          <div className="lg:col-span-7 w-full">
            
            {showJsonLd ? (
              /* JSON-LD Markup Block */
              <div className="p-6 bg-neutral-900 text-neutral-200 rounded-3xl border border-neutral-800 shadow-lg text-left font-mono text-xs overflow-hidden max-h-[460px] flex flex-col">
                <div className="flex justify-between items-center border-b border-neutral-800 pb-3 mb-4 shrink-0">
                  <div className="flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-amber-500" />
                    <span className="font-bold text-neutral-400">structured-recipe-schema.json</span>
                  </div>
                  <span className="px-2 py-0.5 bg-neutral-800 text-[9px] text-neutral-400 rounded">JSON-LD</span>
                </div>
                <div className="flex-1 overflow-y-auto space-y-1">
                  <pre className="text-emerald-400">
                    {JSON.stringify(jsonLdData, null, 2)}
                  </pre>
                </div>
              </div>
            ) : (
              /* Google Search Rich Result Card Simulator */
              <div className="p-6 sm:p-8 bg-neutral-50 dark:bg-neutral-900 rounded-3xl border border-neutral-200/60 dark:border-neutral-800/60 shadow-lg text-left space-y-6">
                <div className="flex items-center gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-3">
                  <span className="w-3 h-3 bg-red-500 rounded-full" />
                  <span className="w-3 h-3 bg-yellow-400 rounded-full" />
                  <span className="w-3 h-3 bg-green-500 rounded-full" />
                  <span className="text-xs text-neutral-400 font-bold font-sans ml-2 flex items-center gap-1">
                    <Search className="w-3.5 h-3.5" />
                    Google Search Engine Result Mockup
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-neutral-500 flex items-center gap-1 font-sans">
                    <span>https://nalachef.com</span>
                    <span>&rsaquo;</span>
                    <span>recipes</span>
                    <span>&rsaquo;</span>
                    <span className="text-neutral-400 truncate">{activeRecipe.id}</span>
                  </div>
                  <h4 className="text-xl font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer font-sans leading-tight">
                    {activeRecipe.title} Recipe - NalaChef AI App
                  </h4>
                </div>

                {/* Rich Result Card Details */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 bg-white dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/50 dark:border-neutral-800/40">
                  
                  {/* Small Square Image */}
                  <div className="sm:col-span-3">
                    <img
                      src={activeRecipe.image || "https://picsum.photos/seed/food/300/300"}
                      alt={activeRecipe.title}
                      className="w-full aspect-square object-cover rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Rating Stars and Details */}
                  <div className="sm:col-span-9 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-neutral-600 dark:text-neutral-400">
                      <span className="font-bold text-amber-500 flex items-center">
                        ★ 4.9
                      </span>
                      <span>(1,242 votes)</span>
                      <span>·</span>
                      <span className="font-medium text-neutral-800 dark:text-neutral-200">
                        {activeRecipe.prepTime} Prep
                      </span>
                      <span>·</span>
                      <span className="font-medium text-neutral-800 dark:text-neutral-200">
                        {activeRecipe.nutrition?.calories || 450} cal
                      </span>
                    </div>

                    <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                      {activeRecipe.description} Learn ingredients lists, substitutions, scaling calculations, and step checklists inside NalaChef.
                    </p>

                    {/* Rich ingredients list parsed snippets */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeRecipe.ingredients.slice(0, 3).map((ing, i) => (
                        <span key={i} className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-900 rounded text-[10px] text-neutral-500 font-mono">
                          ✔ {ing.name}
                        </span>
                      ))}
                      <span className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-900 rounded text-[10px] text-neutral-500 font-mono">
                        + {activeRecipe.ingredients.length - 3} more
                      </span>
                    </div>
                  </div>

                </div>

                <p className="text-[10px] text-neutral-400 leading-relaxed font-sans">
                  💡 <strong>Search Insight</strong>: By specifying precise preparation times, ingredients quantities, ratings, and step instructions in schemas, Google highlights your recipes as high-clickability Rich Cards over raw textual links.
                </p>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
