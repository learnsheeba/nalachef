import { Smartphone, Apple, Play } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="bg-neutral-900 text-neutral-400 py-16 border-t border-neutral-800 text-left font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-neutral-800 pb-12 mb-12">
          
          {/* Logo Brand column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl text-white font-extrabold text-sm">
                NC
              </span>
              <span className="font-extrabold text-white text-lg tracking-wider">
                NalaChef
              </span>
            </div>
            <p className="text-sm text-neutral-400 max-w-sm">
              The AI culinary intelligence application that translates simple fridge leftovers into gourmet dining experiences. Track, plan, scale, and cook with your own personalized digital Sous Chef.
            </p>
            <div className="text-xs text-neutral-500">
              © 2026 NalaChef Inc. All culinary copyrights reserved.
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase text-white tracking-widest">
              Application Features
            </h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#hero-section" className="hover:text-amber-400 transition-colors">Smart Pantry Scan</a></li>
              <li><a href="#chef-ai-panel" className="hover:text-amber-400 transition-colors">AI Custom Generator</a></li>
              <li><a href="#recipe-section" className="hover:text-amber-400 transition-colors">Interactive Scaler</a></li>
              <li><a href="#seo-explorer-section" className="hover:text-amber-400 transition-colors">Rich Recipe Cards SEO</a></li>
            </ul>
          </div>

          {/* App download references */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase text-white tracking-widest">
              Available Mobile Platforms
            </h4>
            <p className="text-xs text-neutral-400 max-w-xs">
              Take the AI Sous Chef with you. Sync recipes directly with your Google Nest Hub, Apple iPad, and major smart fridge panels.
            </p>
            
            <div className="flex flex-wrap gap-2.5 pt-1">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-neutral-800 border border-neutral-700 rounded-xl text-white text-[10px] font-bold">
                <Apple className="w-4 h-4 text-white fill-white" />
                iOS App Store
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-neutral-800 border border-neutral-700 rounded-xl text-white text-[10px] font-bold">
                <Play className="w-4 h-4 text-emerald-500 fill-emerald-500" />
                Google Play Store
              </div>
            </div>
          </div>

        </div>

        {/* Legal and compliance disclaimer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
          <div className="flex gap-4">
            <span className="cursor-pointer hover:text-neutral-400">Privacy Policy</span>
            <span className="cursor-pointer hover:text-neutral-400">Terms of Service</span>
            <span className="cursor-pointer hover:text-neutral-400">API Documentation</span>
          </div>
          <span className="text-[10px] text-neutral-600">
            NalaChef uses advanced deep learning weights fine-tuned on gourmet culinary corpuses. Please verify major allergy substitutions.
          </span>
        </div>

      </div>
    </footer>
  );
}
