import { useState } from "react";
import { Facebook, Instagram, Share2, Sparkles, Check, Copy, ExternalLink } from "lucide-react";
import { Recipe } from "../types";

interface CommunitySocialProps {
  recipes: Recipe[];
  activeRecipeId: string;
}

export default function CommunitySocial({ recipes, activeRecipeId }: CommunitySocialProps) {
  const activeRecipe = recipes.find(r => r.id === activeRecipeId) || recipes[0];
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe>(activeRecipe);
  
  const [caption, setCaption] = useState(
    `Just cooked this incredible ${activeRecipe.title} using the NalaChef App! 🍳 Scaled the ingredients seamlessly, and the Chef AI assistant suggested amazing substitutions. Download the app today to revolutionize your kitchen! #NalaChef #AIKitchen #GourmetLife`
  );

  const [shareStep, setShareStep] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync state if active recipe shifts on parent tour
  const handleRecipeChange = (recId: string) => {
    const rec = recipes.find(r => r.id === recId);
    if (rec) {
      setSelectedRecipe(rec);
      setCaption(
        `Just cooked this incredible ${rec.title} using the NalaChef App! 🍳 Scaled the ingredients seamlessly, and the Chef AI assistant suggested amazing substitutions. Download the app today to revolutionize your kitchen! #NalaChef #AIKitchen #GourmetLife`
      );
    }
  };

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const simulateShare = (platform: "Facebook" | "Instagram") => {
    setShareStep("formatting");
    setTimeout(() => {
      setShareStep("generating");
      setTimeout(() => {
        setShareStep("complete");
        // Trigger realistic URL opening or simulation
        const dummyUrl = platform === "Facebook" 
          ? `https://www.facebook.com/sharer/sharer.php?u=https://nalachef.com&quote=${encodeURIComponent(caption)}`
          : `https://www.instagram.com/`;
        
        // Window alerts or logs instead of actual window.open in iframe bounds
        console.log(`Simulated sharing on ${platform} with caption:`, caption);
      }, 1000);
    }, 800);
  };

  return (
    <section id="community-social-section" className="py-20 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Mock Post Editor Controls */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider">
              <Share2 className="w-3.5 h-3.5" />
              Community Sharing Engine
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight leading-tight">
              Share your creations, foster community.
            </h2>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              NalaChef makes sharing your kitchen triumphs highly aesthetic. Choose your cooked masterpiece, generate high-contrast visual recipe templates, and post directly to your social feeds with customized, high-ranking SEO hashtags.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wide mb-1.5 dark:text-neutral-400">
                  1. Choose Recipe to Share
                </label>
                <select
                  value={selectedRecipe.id}
                  onChange={(e) => handleRecipeChange(e.target.value)}
                  className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-orange-500 text-neutral-900 dark:text-white"
                >
                  {recipes.map(r => (
                    <option key={r.id} value={r.id}>{r.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wide mb-1.5 dark:text-neutral-400">
                  2. Customize Post Caption & Tags
                </label>
                <textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 text-neutral-800 dark:text-neutral-200 font-sans leading-relaxed"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-2">
              <button
                onClick={() => simulateShare("Facebook")}
                className="flex-1 py-3 px-4 bg-[#1877F2] hover:bg-[#155fc2] text-white font-bold rounded-2xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Facebook className="w-4 h-4 fill-white text-[#1877F2]" />
                Share on Facebook
              </button>

              <button
                onClick={() => simulateShare("Instagram")}
                className="flex-1 py-3 px-4 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F56040] hover:opacity-90 text-white font-bold rounded-2xl text-xs transition-opacity flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Instagram className="w-4 h-4" />
                Share on Instagram
              </button>
            </div>
          </div>

          {/* Social Card Mock Visualizer */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            <div className="w-full max-w-sm bg-neutral-50 dark:bg-neutral-900 rounded-[32px] border border-neutral-200/50 dark:border-neutral-800/50 p-6 shadow-xl space-y-4 text-left">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-neutral-400 block text-center">
                Visual Card Output Preview
              </span>

              {/* Instagram Card Wrapper */}
              <div className="bg-white dark:bg-neutral-950 rounded-2xl border border-neutral-200/40 dark:border-neutral-800/40 overflow-hidden shadow-sm flex flex-col">
                {/* Header author info */}
                <div className="p-3 flex items-center gap-2 border-b border-neutral-100 dark:border-neutral-900">
                  <span className="w-7 h-7 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-[10px] rounded-full flex items-center justify-center">
                    NC
                  </span>
                  <div>
                    <span className="text-xs font-bold text-neutral-900 dark:text-white block">nalachef_app</span>
                    <span className="text-[8px] text-neutral-400 block -mt-0.5">Kitchen Community hub</span>
                  </div>
                </div>

                {/* Recipe Graphic Mock */}
                <div className="relative aspect-square w-full bg-neutral-100 overflow-hidden">
                  <img
                    src={selectedRecipe.image || "https://picsum.photos/seed/culinary/600/600"}
                    alt={selectedRecipe.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Visual Recipe Overlay card */}
                  <div className="absolute bottom-3 left-3 right-3 bg-black/75 backdrop-blur-sm rounded-xl p-3 border border-white/10 text-white flex justify-between items-center">
                    <div className="space-y-0.5 max-w-[70%]">
                      <span className="text-[9px] font-extrabold text-orange-400 block uppercase tracking-wider">Cooked with NalaChef</span>
                      <h4 className="text-xs font-black truncate">{selectedRecipe.title}</h4>
                      <span className="text-[8px] text-neutral-300 block">Difficulty: {selectedRecipe.difficulty} · {selectedRecipe.cookTime} cook</span>
                    </div>
                    <span className="px-2 py-1 bg-orange-500 rounded text-[9px] font-bold text-white shadow-md shrink-0">
                      View Recipe
                    </span>
                  </div>
                </div>

                {/* Engagement icons */}
                <div className="p-3 border-t border-neutral-100 dark:border-neutral-900 text-xs text-neutral-500 flex items-center justify-between">
                  <div className="flex gap-3">
                    <span className="cursor-pointer">❤️ 42 Likes</span>
                    <span className="cursor-pointer">💬 3 Comments</span>
                  </div>
                  <span className="font-semibold text-orange-400 text-[10px] uppercase tracking-wider">#CookWithNala</span>
                </div>
              </div>

              {/* Copy caption utility */}
              <div className="flex items-center justify-between p-3 bg-neutral-100 dark:bg-neutral-950 rounded-xl text-xs text-neutral-600 dark:text-neutral-400">
                <span className="truncate max-w-[70%] italic">"{caption}"</span>
                <button
                  onClick={handleCopyCaption}
                  className="px-2.5 py-1 bg-white dark:bg-neutral-900 rounded-lg text-[10px] font-bold text-neutral-700 dark:text-neutral-300 flex items-center gap-1 border border-neutral-200 dark:border-neutral-800 hover:border-orange-500/50 cursor-pointer"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  {copied ? "Copied!" : "Copy Caption"}
                </button>
              </div>
            </div>

            {/* Sharing Simulation Progression modal */}
            {shareStep && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <div className="bg-white dark:bg-neutral-900 rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-neutral-200 dark:border-neutral-800 text-center space-y-6">
                  {shareStep === "formatting" && (
                    <>
                      <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-neutral-900 dark:text-white">Formatting Aspect Ratio</h4>
                        <p className="text-xs text-neutral-500">Optimizing canvas layout to high-contrast social grid standards...</p>
                      </div>
                    </>
                  )}

                  {shareStep === "generating" && (
                    <>
                      <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-neutral-900 dark:text-white">Injecting Metadata Schemas</h4>
                        <p className="text-xs text-neutral-500">Embedding culinary rich tags into the mock share headers...</p>
                      </div>
                    </>
                  )}

                  {shareStep === "complete" && (
                    <>
                      <span className="inline-flex p-3 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-full">
                        <Check className="w-8 h-8" />
                      </span>
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-neutral-900 dark:text-white">Simulated Post Prepared!</h4>
                        <p className="text-xs text-neutral-500">
                          The social card and tailored caption are ready. Copy the caption text below to share on your real accounts!
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={handleCopyCaption}
                          className="flex-1 py-2 px-3 bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 rounded-xl text-xs font-bold cursor-pointer animate-pulse"
                        >
                          {copied ? "Copied!" : "Copy Caption Text"}
                        </button>
                        <button
                          onClick={() => setShareStep(null)}
                          className="py-2 px-4 border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-xl text-xs cursor-pointer"
                        >
                          Close
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
