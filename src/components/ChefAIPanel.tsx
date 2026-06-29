import { useState, FormEvent } from "react";
import { Sparkles, Soup, Clock, List, AlertTriangle, HelpCircle, Check, Printer } from "lucide-react";
import { Recipe } from "../types";

interface ChefAIPanelProps {
  onRecipeGenerated: (recipe: Recipe) => void;
}

export default function ChefAIPanel({ onRecipeGenerated }: ChefAIPanelProps) {
  const [prompt, setPrompt] = useState("");
  const [restrictions, setRestrictions] = useState("None");
  const [duration, setDuration] = useState("Under 30 mins");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  const [generatedRecipe, setGeneratedRecipe] = useState<Recipe | null>(null);
  const [servingsScale, setServingsScale] = useState(1); // multiplier

  const loadingMessages = [
    "Analyzing your pantry ingredients...",
    "Brainstorming Michelin-star flavors...",
    "Simulating sautéing and spice combinations...",
    "Structuring preparation steps and nutrition cards...",
    "Perfecting NalaChef presentation tips..."
  ];

  const handleSpark = async (e: FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError(null);
    setGeneratedRecipe(null);
    setLoadingStep(0);

    // Animate loading stages
    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev >= loadingMessages.length - 1) {
          return prev;
        }
        return prev + 1;
      });
    }, 2000);

    try {
      const response = await fetch("/api/recipe/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          restrictions,
          duration,
        }),
      });

      const data = await response.json();
      clearInterval(interval);

      if (data.success && data.recipe) {
        setGeneratedRecipe(data.recipe);
        setServingsScale(1); // reset multiplier
      } else {
        throw new Error(data.error || "Failed to generate recipe. Please verify your GEMINI_API_KEY.");
      }
    } catch (err: any) {
      clearInterval(interval);
      setError(err.message || "An unexpected error occurred while communicating with NalaChef.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportToTour = () => {
    if (generatedRecipe) {
      onRecipeGenerated(generatedRecipe);
    }
  };

  return (
    <div id="chef-ai-panel" className="p-6 sm:p-8 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/60 dark:border-neutral-800/60 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <span className="p-2.5 bg-orange-500 rounded-2xl text-white shadow-lg shadow-orange-500/20">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </span>
        <div>
          <h3 className="text-xl font-extrabold text-neutral-950 dark:text-white font-sans">
            NalaChef Spark AI
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Enter leftovers or cravings to build your tailored recipe
          </p>
        </div>
      </div>

      <form onSubmit={handleSpark} className="space-y-6">
        <div>
          <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2 dark:text-neutral-400">
            Available Ingredients or Theme
          </label>
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., chicken breasts, leftover spinach, parmesan cheese"
            className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-sm text-neutral-900 dark:text-white transition-all"
            required
            disabled={isLoading}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2 dark:text-neutral-400">
              Dietary Option
            </label>
            <select
              value={restrictions}
              onChange={(e) => setRestrictions(e.target.value)}
              className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-sm text-neutral-950 dark:text-neutral-300 transition-all cursor-pointer"
              disabled={isLoading}
            >
              <option value="None">None (Standard)</option>
              <option value="Gluten-Free">Gluten-Free</option>
              <option value="Dairy-Free">Dairy-Free</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Vegan">Vegan</option>
              <option value="Keto">Keto Friendly</option>
              <option value="Nut-Free">Nut-Free</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2 dark:text-neutral-400">
              Max Cook Duration
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-sm text-neutral-950 dark:text-neutral-300 transition-all cursor-pointer"
              disabled={isLoading}
            >
              <option value="Under 15 mins">Under 15 mins (Speedy)</option>
              <option value="Under 30 mins">Under 30 mins (Standard)</option>
              <option value="Under 60 mins">Under 60 mins (Leisurely)</option>
              <option value="Any">Any time length</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 px-6 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          disabled={isLoading || !prompt.trim()}
        >
          <Sparkles className="w-5 h-5" />
          {isLoading ? "Consulting NalaChef..." : "Spark Custom AI Recipe"}
        </button>
      </form>

      {/* Loading State */}
      {isLoading && (
        <div className="mt-8 p-8 border border-orange-200/50 dark:border-orange-950/40 rounded-3xl bg-orange-50/5 dark:bg-orange-950/5 flex flex-col items-center justify-center text-center space-y-4">
          <Soup className="w-12 h-12 text-orange-500 animate-bounce" />
          <p className="text-sm font-bold text-neutral-800 dark:text-neutral-200">
            {loadingMessages[loadingStep]}
          </p>
          <div className="w-48 h-1 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
            <div className="h-full bg-orange-500 animate-pulse w-2/3 mx-auto" />
          </div>
          <span className="text-[10px] text-neutral-400">Powered by Gemini 3.5 Flash</span>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="mt-8 p-4 border border-rose-200 dark:border-rose-950 bg-rose-50/50 dark:bg-rose-950/20 rounded-2xl text-left flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-rose-800 dark:text-rose-400">Chef AI Encountered an Issue</h4>
            <p className="text-xs text-rose-700 dark:text-rose-300">
              {error}
            </p>
            <p className="text-[10px] text-neutral-500 mt-2">
              Tip: Confirm your <strong>GEMINI_API_KEY</strong> is configured properly in the <strong>Secrets</strong> menu.
            </p>
          </div>
        </div>
      )}

      {/* Generated Recipe Display */}
      {generatedRecipe && (
        <div className="mt-8 text-left border-t border-neutral-200/80 dark:border-neutral-800/80 pt-6 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-[10px] text-emerald-800 dark:text-emerald-400 font-extrabold uppercase tracking-wide mb-2">
                Sparked successfully!
              </span>
              <h4 className="text-2xl font-extrabold text-neutral-900 dark:text-white">
                {generatedRecipe.title}
              </h4>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">
                {generatedRecipe.description}
              </p>
            </div>

            <button
              onClick={handleExportToTour}
              className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              Cook This Recipe
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-neutral-50 dark:bg-neutral-950 rounded-xl border border-neutral-200/40 dark:border-neutral-800/40">
              <span className="text-[10px] text-neutral-400 block uppercase font-bold tracking-wider">Prep Duration</span>
              <span className="text-sm font-bold text-neutral-800 dark:text-white">{generatedRecipe.prepTime}</span>
            </div>
            <div className="p-3 bg-neutral-50 dark:bg-neutral-950 rounded-xl border border-neutral-200/40 dark:border-neutral-800/40">
              <span className="text-[10px] text-neutral-400 block uppercase font-bold tracking-wider">Cook Duration</span>
              <span className="text-sm font-bold text-neutral-800 dark:text-white">{generatedRecipe.cookTime}</span>
            </div>
            <div className="p-3 bg-neutral-50 dark:bg-neutral-950 rounded-xl border border-neutral-200/40 dark:border-neutral-800/40">
              <span className="text-[10px] text-neutral-400 block uppercase font-bold tracking-wider">Difficulty</span>
              <span className="text-sm font-bold text-orange-400">{generatedRecipe.difficulty}</span>
            </div>
            <div className="p-3 bg-neutral-50 dark:bg-neutral-950 rounded-xl border border-neutral-200/40 dark:border-neutral-800/40">
              <span className="text-[10px] text-neutral-400 block uppercase font-bold tracking-wider">Default Servings</span>
              <span className="text-sm font-bold text-neutral-800 dark:text-white">{generatedRecipe.servings}</span>
            </div>
          </div>

          {/* Ingredient list with dynamic scaling slider */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h5 className="font-extrabold text-sm text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-1">
                <Clock className="w-4 h-4 text-orange-400" />
                Scalable Ingredients
              </h5>
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-500">Scale serving sizes:</span>
                <div className="inline-flex rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden bg-neutral-50 dark:bg-neutral-950">
                  {[0.5, 1, 2, 3].map((multiplier) => (
                    <button
                      key={multiplier}
                      type="button"
                      onClick={() => setServingsScale(multiplier)}
                      className={`px-2.5 py-1 text-[11px] font-bold cursor-pointer transition-colors ${
                        servingsScale === multiplier
                          ? "bg-orange-500 text-white"
                          : "text-neutral-700 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900"
                      }`}
                    >
                      {multiplier}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/40 dark:border-neutral-800/40">
              {generatedRecipe.ingredients.map((ing, i) => (
                <li key={i} className="flex items-center justify-between border-b border-neutral-200/30 dark:border-neutral-800/30 py-1.5 font-sans">
                  <span className="text-neutral-700 dark:text-neutral-300 font-medium">{ing.name}</span>
                  <span className="text-xs font-mono font-bold bg-neutral-200/60 dark:bg-neutral-900 px-2 py-0.5 rounded text-orange-500 dark:text-orange-400">
                    {Number((ing.amount * servingsScale).toFixed(1))} {ing.unit}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions checklist */}
          <div className="space-y-3">
            <h5 className="font-extrabold text-sm text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-1">
              <List className="w-4 h-4 text-orange-400" />
              Preparation Directions
            </h5>
            <ol className="space-y-3">
              {generatedRecipe.instructions.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                  <span className="w-5 h-5 bg-orange-100 dark:bg-orange-950/40 text-orange-800 dark:text-orange-400 text-xs font-bold rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Tips block */}
          {generatedRecipe.tips && generatedRecipe.tips.length > 0 && (
            <div className="p-4 rounded-2xl border border-orange-500/20 dark:border-orange-950/40 bg-orange-50/5 dark:bg-orange-950/10 space-y-1.5">
              <h6 className="text-xs font-bold text-orange-400 uppercase tracking-wide flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" />
                NalaChef Secret Tips
              </h6>
              <ul className="list-disc pl-4 space-y-1 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {generatedRecipe.tips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
