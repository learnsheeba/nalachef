import { useState, useEffect } from "react";
import { Download, Smartphone, Sparkles, Star, Award, CheckCircle, Apple, Play } from "lucide-react";

interface HeroProps {
  onExploreRecipes: () => void;
  onSparkClick: () => void;
}

export default function Hero({ onExploreRecipes, onSparkClick }: HeroProps) {
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadPlatform, setDownloadPlatform] = useState<string | null>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isDownloading && downloadProgress < 100) {
      timer = setTimeout(() => {
        setDownloadProgress((prev) => Math.min(prev + 8, 100));
      }, 150);
    } else if (downloadProgress === 100) {
      timer = setTimeout(() => {
        setIsDownloading(false);
        setDownloadProgress(0);
        alert(`🎉 NalaChef Mobile App successfully simulated installing on your virtual ${downloadPlatform} device! Experience offline smart cooking pantry tracking now!`);
        setShowDownloadModal(false);
      }, 800);
    }
    return () => clearTimeout(timer);
  }, [isDownloading, downloadProgress, downloadPlatform]);

  const triggerDownload = (platform: string) => {
    setDownloadPlatform(platform);
    setIsDownloading(true);
    setDownloadProgress(0);
  };

  return (
    <section id="hero-section" className="relative pt-24 pb-20 overflow-hidden bg-radial from-amber-50/40 via-white to-white dark:from-neutral-900/40 dark:via-[#0A0A0B] dark:to-[#0A0A0B]">
      {/* Background elegant glow */}
      <div className="absolute w-[450px] h-[450px] bg-orange-500/10 rounded-full blur-3xl top-1/3 left-1/3 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-3xl bottom-10 right-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-block px-4 py-1.5 bg-orange-500/10 border border-orange-500/20 rounded-full">
              <span className="text-orange-400 text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                Voted #1 Culinary App of 2026
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-neutral-900 dark:text-white tracking-tight leading-[1.1]">
              Elevate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-200">
                Cooking
              </span>
            </h1>

            <p className="text-lg text-neutral-600 dark:text-zinc-400 max-w-xl font-normal leading-relaxed">
              Experience interactive recipe integration with AI-powered meal planning. NalaChef turns your kitchen into a 5-star studio with real-time guided instructions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                id="cta-explore-recipes"
                onClick={onExploreRecipes}
                className="px-8 py-4 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-bold rounded-2xl shadow-xl transform hover:-translate-y-0.5 transition-all text-center cursor-pointer"
              >
                Interactive Recipe Tour
              </button>
              <button
                id="cta-spark-generator"
                onClick={onSparkClick}
                className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl shadow-lg shadow-orange-500/20 transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-5 h-5 animate-pulse" />
                Spark AI Recipe
              </button>
              <button
                id="cta-download-modal"
                onClick={() => setShowDownloadModal(true)}
                className="px-6 py-4 bg-zinc-800 border border-white/10 text-white font-semibold rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer hover:bg-zinc-700"
              >
                <Download className="w-5 h-5 text-orange-400" />
                Get App
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="pt-4 flex flex-wrap items-center gap-6 border-t border-neutral-200/60 dark:border-zinc-800/60">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
                ))}
                <span className="ml-1 text-sm font-bold text-neutral-800 dark:text-zinc-200">4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-zinc-400">
                <Award className="w-4 h-4 text-orange-400" />
                <span>#1 Food Assistant App 2026</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-zinc-400">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>No Ads. Ever.</span>
              </div>
            </div>
          </div>

          {/* Interactive Smartphone Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-80 h-[580px] bg-neutral-900 rounded-[48px] p-3.5 shadow-2xl border-4 border-neutral-800 dark:border-neutral-800 flex flex-col overflow-hidden group">
              {/* Speaker / Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-neutral-900 rounded-b-2xl z-20 flex items-center justify-center">
                <div className="w-12 h-1 bg-neutral-700 rounded-full" />
              </div>

              {/* Screen Content Simulator */}
              <div className="relative flex-1 bg-amber-50/50 dark:bg-neutral-950 rounded-[38px] overflow-hidden flex flex-col p-4 z-10 select-none">
                
                {/* Header status */}
                <div className="flex justify-between items-center text-[10px] font-mono font-medium text-neutral-500 dark:text-neutral-400 mt-2 mb-4">
                  <span>9:41 AM</span>
                  <div className="flex items-center gap-1.5">
                    <span>5G LTE</span>
                    <div className="w-4 h-2 border border-neutral-400 dark:border-neutral-500 rounded-sm p-0.5 flex items-center">
                      <div className="h-full w-2/3 bg-neutral-500 dark:bg-neutral-400 rounded-2xs" />
                    </div>
                  </div>
                </div>

                {/* App Logo & Welcome */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="p-1.5 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg text-white font-bold text-xs">
                      NC
                    </span>
                    <span className="font-extrabold text-xs text-neutral-800 dark:text-white tracking-wider font-sans">
                      NalaChef
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-[9px] text-amber-800 dark:text-amber-400 font-bold">
                    PRO VERSION
                  </span>
                </div>

                {/* Simulated Pantry Section */}
                <div className="p-3 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/50 dark:border-neutral-800/50 shadow-sm mb-3 text-left">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                      My Pantry Status
                    </h4>
                    <span className="text-[10px] text-amber-500 font-semibold cursor-pointer">Manage</span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {["🍗 Chicken", "🥬 Spinach", "🧄 Garlic", "🧀 Cheese"].map((item) => (
                      <span key={item} className="px-2 py-1 bg-amber-50 dark:bg-neutral-950 text-[9px] font-medium text-neutral-700 dark:text-neutral-300 rounded-lg border border-amber-100/50 dark:border-neutral-800">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive Feature Demo */}
                <div className="flex-1 p-3 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/50 dark:border-neutral-800/50 shadow-sm text-left flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span className="p-1 bg-amber-500 rounded-full text-white text-[8px]">✨</span>
                      <h4 className="text-[11px] font-bold text-neutral-800 dark:text-white">Chef AI Recommendation</h4>
                    </div>
                    <p className="text-[10px] text-neutral-600 dark:text-neutral-400 leading-relaxed mb-2">
                      "I see Spinach, Chicken, and Garlic. Shall we construct a savory **Tuscan Garlic Cream Chicken** with parmesan glaze?"
                    </p>
                  </div>
                  
                  {/* Active simulated button */}
                  <button
                    onClick={onExploreRecipes}
                    className="w-full py-1.5 text-center bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-bold text-[9px] shadow-sm transform active:scale-95 transition-transform cursor-pointer"
                  >
                    Simulate Cooking Now
                  </button>
                </div>

                {/* Bottom Navigator */}
                <div className="mt-4 pt-2.5 border-t border-neutral-200/40 dark:border-neutral-800/40 flex justify-around items-center text-[8px] text-neutral-400">
                  <span className="text-amber-500 font-bold flex flex-col items-center gap-0.5">
                    <Smartphone className="w-3 h-3" />
                    Pantry
                  </span>
                  <span className="flex flex-col items-center gap-0.5">
                    <Star className="w-3 h-3" />
                    Recipes
                  </span>
                  <span className="flex flex-col items-center gap-0.5">
                    <Sparkles className="w-3 h-3" />
                    Spark AI
                  </span>
                </div>
              </div>

              {/* Home bar decorator */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-28 h-1 bg-neutral-600 dark:bg-neutral-400 rounded-full z-20" />
            </div>
          </div>

        </div>
      </div>

      {/* Download App Store Modal */}
      {showDownloadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-neutral-900 rounded-3xl p-8 max-w-md w-full shadow-2xl border border-neutral-200 dark:border-neutral-800 relative">
            <button
              onClick={() => setShowDownloadModal(false)}
              className="absolute top-4 right-4 text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-white text-lg font-bold cursor-pointer"
            >
              &times;
            </button>
            <div className="text-center space-y-4">
              <span className="inline-flex p-3 bg-amber-100 dark:bg-amber-950 text-amber-500 rounded-2xl">
                <Smartphone className="w-8 h-8" />
              </span>
              <h3 className="text-2xl font-extrabold text-neutral-950 dark:text-white">
                Download NalaChef App
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Experience the complete smart sensory timer, voice guided instructions, and live pantry scan with barcode detection.
              </p>

              {isDownloading ? (
                <div className="py-4 space-y-2 text-left">
                  <div className="flex justify-between items-center text-xs text-neutral-500">
                    <span>Downloading package...</span>
                    <span>{downloadProgress}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-150"
                      style={{ width: `${downloadProgress}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="pt-4 grid grid-cols-2 gap-4">
                  <button
                    onClick={() => triggerDownload("iOS")}
                    className="flex flex-col items-center justify-center p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 hover:border-amber-500 dark:hover:border-amber-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 cursor-pointer transition-all"
                  >
                    <Apple className="w-8 h-8 text-neutral-900 dark:text-white mb-2" />
                    <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">iOS App Store</span>
                    <span className="text-[9px] text-neutral-400">v2.4.1 (62 MB)</span>
                  </button>

                  <button
                    onClick={() => triggerDownload("Android")}
                    className="flex flex-col items-center justify-center p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 hover:border-amber-500 dark:hover:border-amber-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 cursor-pointer transition-all"
                  >
                    <Play className="w-8 h-8 text-emerald-500 mb-2" />
                    <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">Google Play</span>
                    <span className="text-[9px] text-neutral-400">v2.4.1 (58 MB)</span>
                  </button>
                </div>
              )}

              <p className="text-[10px] text-neutral-400">
                Compatible with iOS 16.0+ and Android 11+. Fully optimized for phone, tablet, and smart kitchen displays.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
