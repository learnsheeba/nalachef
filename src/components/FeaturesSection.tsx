import { 
  ScanLine, CalendarRange, Mic, Share2, Sparkles, Smartphone 
} from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: <ScanLine className="w-6 h-6 text-amber-500" />,
      title: "Smart Pantry Scan",
      description: "Snap a photo of your fridge or cupboard shelves. Our proprietary vision algorithms instantly inventory your raw proteins, veggies, and spices with zero typing."
    },
    {
      icon: <CalendarRange className="w-6 h-6 text-orange-500" />,
      title: "AI Meal Prep Planner",
      description: "Generate customized weekly meal prep calendars that balance macros, caloric targets, and minimize waste by reuse of pantry leftovers across sequential days."
    },
    {
      icon: <Mic className="w-6 h-6 text-rose-500" />,
      title: "Hands-Free Voice Assistant",
      description: "Cook stress-free without touching your screen. Say 'Nala, next step' or 'Nala, repeat ingredients' for continuous vocal instructions while your hands are covered in flour."
    },
    {
      icon: <Share2 className="w-6 h-6 text-amber-500" />,
      title: "Culinary Social Feed",
      description: "Join a passionate network of global cooks. Share high-contrast photos, exchange recipe variants, and earn Verified Chef badges for cooking masterpieces."
    }
  ];

  return (
    <section id="features-section" className="py-20 bg-neutral-50 dark:bg-neutral-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500 block">
            Designed for Modern Cooks
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            Elevate your cooking from chores to culinary art.
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            NalaChef brings elite professional culinary assistant tech right to your pocket. Save money on grocery shopping, reduce food waste, and prepare amazing recipes.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="p-8 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/50 dark:border-neutral-800/50 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all group text-left"
            >
              <span className="inline-flex p-3 bg-neutral-50 dark:bg-neutral-950 rounded-2xl group-hover:bg-amber-50 dark:group-hover:bg-amber-950/40 transition-colors mb-6">
                {feat.icon}
              </span>
              <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2 font-sans">
                {feat.title}
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
