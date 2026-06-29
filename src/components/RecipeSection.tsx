import { useState, useEffect, useRef, FormEvent } from "react";
import { 
  Play, Pause, RotateCcw, Check, Sparkles, Send, 
  HelpCircle, ChevronRight, Scale, Clock, Award, CheckCircle 
} from "lucide-react";
import { Recipe, ChatMessage } from "../types";

interface RecipeSectionProps {
  recipes: Recipe[];
  activeRecipeId: string;
  setActiveRecipeId: (id: string) => void;
}

export default function RecipeSection({ 
  recipes, 
  activeRecipeId, 
  setActiveRecipeId 
}: RecipeSectionProps) {
  const activeRecipe = recipes.find(r => r.id === activeRecipeId) || recipes[0];

  // Scaling state
  const [servingMultiplier, setServingMultiplier] = useState(1);

  // Active steps checked state
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  // Timer complete visual state
  const [timerAlert, setTimerAlert] = useState(false);

  // Timer states
  const [timerDuration, setTimerDuration] = useState(10); // in minutes
  const [timeLeft, setTimeLeft] = useState(600); // in seconds
  const [timerRunning, setTimerRunning] = useState(false);
  const [customMinutes, setCustomMinutes] = useState("10");
  const timerInterval = useRef<NodeJS.Timeout | null>(null);

  // Chat states
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Reset steps and multiplier when recipe changes
  useEffect(() => {
    setCompletedSteps({});
    setServingMultiplier(1);
    
    // Set timer based on cook time if possible
    const minutes = parseInt(activeRecipe.cookTime) || 10;
    setTimerDuration(minutes);
    setTimeLeft(minutes * 60);
    setTimerRunning(false);
    setCustomMinutes(minutes.toString());
    
    // Clear chat and add introductory assistant message
    setChatMessages([
      {
        id: "intro",
        role: "model",
        text: `Bonjour! I'm **NalaChef AI**, your digital Sous Chef. 👨‍🍳\n\nI have the complete recipe for **${activeRecipe.title}** loaded. \n\nAsk me about ingredient substitutions (like dairy-free or gluten-free alternatives), beverage pairings, calorie counts, or culinary techniques!`,
        timestamp: new Date()
      }
    ]);
  }, [activeRecipeId]);

  // Handle step checkbox toggle
  const toggleStep = (stepIndex: number) => {
    const key = `${activeRecipeId}-${stepIndex}`;
    setCompletedSteps(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Cooking progress calculation
  const totalSteps = activeRecipe.instructions.length;
  const checkedStepsCount = activeRecipe.instructions.filter((_, idx) => 
    completedSteps[`${activeRecipeId}-${idx}`]
  ).length;
  const progressPercentage = totalSteps > 0 ? Math.round((checkedStepsCount / totalSteps) * 100) : 0;

  // Timer runner
  useEffect(() => {
    if (timerRunning) {
      timerInterval.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setTimerRunning(false);
            if (timerInterval.current) clearInterval(timerInterval.current);
            setTimerAlert(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerInterval.current) clearInterval(timerInterval.current);
    }

    return () => {
      if (timerInterval.current) clearInterval(timerInterval.current);
    };
  }, [timerRunning]);

  const handleTimerStartStop = () => {
    setTimerRunning(!timerRunning);
  };

  const handleTimerReset = () => {
    setTimerRunning(false);
    setTimerAlert(false);
    setTimeLeft(timerDuration * 60);
  };

  const handleCustomTimerSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mins = parseInt(customMinutes);
    if (mins > 0 && mins < 180) {
      setTimerDuration(mins);
      setTimeLeft(mins * 60);
      setTimerRunning(false);
      setTimerAlert(false);
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Substitution / scaling chat helper
  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      text: inputMessage,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMsg]);
    setInputMessage("");
    setIsChatLoading(true);

    // Scroll to bottom
    setTimeout(() => {
      chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50);

    try {
      // Build basic history context
      const history = chatMessages.slice(-5).map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const response = await fetch("/api/recipe/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMsg.text,
          recipeTitle: activeRecipe.title,
          ingredients: activeRecipe.ingredients,
          history
        })
      });

      const data = await response.json();
      if (data.success && data.answer) {
        setChatMessages(prev => [
          ...prev,
          {
            id: Date.now().toString() + "-chef",
            role: "model",
            text: data.answer,
            timestamp: new Date()
          }
        ]);
      } else {
        throw new Error(data.error || "No answer received.");
      }
    } catch (err: any) {
      setChatMessages(prev => [
        ...prev,
        {
          id: Date.now().toString() + "-error",
          role: "model",
          text: `⚠️ **Chef AI Alert**: I was unable to connect. Please ensure your **GEMINI_API_KEY** is configured in your Secrets panel.\n\n*Error details: ${err.message || "Network Timeout"}*`,
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsChatLoading(false);
      setTimeout(() => {
        chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  };

  return (
    <div id="recipe-section" className="space-y-8">
      
      {/* Recipe Tabs */}
      <div className="flex flex-wrap gap-2.5 pb-2 border-b border-neutral-200/60 dark:border-neutral-800/60 overflow-x-auto">
        {recipes.map((rec) => (
          <button
            key={rec.id}
            id={`tab-recipe-${rec.id}`}
            onClick={() => setActiveRecipeId(rec.id || "")}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeRecipeId === rec.id
                ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                : "bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
            }`}
          >
            {rec.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column: Recipe showcase & scaling & instructions */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Header & Image */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-bold uppercase rounded-full">
                {activeRecipe.category || "Interactive Culinary Tour"}
              </span>
              <span className="flex items-center gap-1 text-xs text-neutral-500 dark:text-neutral-400">
                <Award className="w-3.5 h-3.5 text-orange-400" />
                {activeRecipe.difficulty} level
              </span>
            </div>

            <h3 className="text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight leading-tight">
              {activeRecipe.title}
            </h3>
            
            <p className="text-sm text-neutral-600 dark:text-neutral-400 italic">
              {activeRecipe.description}
            </p>

            {/* Custom image with fallback constraint */}
            {activeRecipe.image && (
              <div className="w-full h-64 sm:h-80 rounded-3xl overflow-hidden relative border border-neutral-200/50 dark:border-neutral-800/50">
                <img
                  src={activeRecipe.image}
                  alt={activeRecipe.title}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-xs font-semibold block uppercase text-orange-400">Preparation & Cooking</span>
                  <span className="text-sm font-bold">{activeRecipe.prepTime} prep · {activeRecipe.cookTime} cook</span>
                </div>
              </div>
            )}
          </div>

          {/* Scaler controls and ingredients grid */}
          <div className="p-6 bg-neutral-50 dark:bg-neutral-900 rounded-3xl border border-neutral-200/40 dark:border-neutral-800/40 space-y-4 text-left">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-neutral-200/60 dark:border-neutral-800/60 pb-4">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-orange-400" />
                <h4 className="font-extrabold text-sm text-neutral-900 dark:text-white uppercase tracking-wider">
                  Ingredient Scaler Engine
                </h4>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="text-xs text-neutral-500">Servings multiplier:</span>
                <div className="flex rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 overflow-hidden">
                  {[0.5, 1, 2, 4].map((mult) => (
                    <button
                      key={mult}
                      onClick={() => setServingMultiplier(mult)}
                      className={`px-3 py-1.5 text-xs font-extrabold cursor-pointer transition-colors ${
                        servingMultiplier === mult
                          ? "bg-orange-500 text-white"
                          : "text-neutral-700 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900"
                      }`}
                    >
                      {mult}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {activeRecipe.ingredients.map((ing, i) => (
                <li key={i} className="flex justify-between items-center py-2 border-b border-neutral-200/30 dark:border-neutral-800/30">
                  <span className="text-neutral-700 dark:text-neutral-300 font-medium">
                    {ing.name}
                  </span>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200/40 dark:border-neutral-800/40 text-orange-500 dark:text-orange-400 shadow-sm shrink-0">
                    {Number((ing.amount * servingMultiplier).toFixed(1))} {ing.unit}
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-[10px] text-neutral-400 italic">
              *All quantities dynamically scale in real-time. Double or quadruple to cook for larger groups!
            </p>
          </div>

          {/* Checklist Instructions */}
          <div className="space-y-4 text-left">
            <div className="flex justify-between items-center">
              <h4 className="font-extrabold text-sm text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-orange-400" />
                Guided Steps & Progress
              </h4>
              <span className="text-xs font-bold text-orange-400">
                {progressPercentage}% Completed
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2.5 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            <div className="space-y-3">
              {activeRecipe.instructions.map((step, i) => {
                const isChecked = !!completedSteps[`${activeRecipeId}-${i}`];
                return (
                  <div
                    key={i}
                    onClick={() => toggleStep(i)}
                    className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer select-none transition-all ${
                      isChecked
                        ? "bg-emerald-50/40 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-900/50 opacity-70"
                        : "bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 hover:border-orange-500/50 dark:hover:border-orange-950/50"
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      isChecked
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : "border-neutral-300 dark:border-neutral-700"
                    }`}>
                      {isChecked && <Check className="w-3.5 h-3.5" />}
                    </div>
                    <div className="space-y-1">
                      <span className={`text-xs font-bold uppercase tracking-wider block ${
                        isChecked ? "text-emerald-600 dark:text-emerald-400" : "text-orange-400"
                      }`}>
                        Step {i + 1}
                      </span>
                      <p className={`text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed ${
                        isChecked ? "line-through text-neutral-400 dark:text-neutral-500" : ""
                      }`}>
                        {step}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right column: Interactive Timer & Chef AI live chat */}
        <div className="lg:col-span-5 space-y-8 text-left">
          
          {/* Digital Cooking Timer */}
          <div className="p-6 bg-neutral-900 text-white rounded-3xl shadow-xl relative overflow-hidden flex flex-col items-center justify-center text-center">
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl animate-pulse" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-rose-500/10 rounded-full blur-2xl" />

            <h4 className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-4 flex items-center gap-1.5 relative z-10">
              <Clock className="w-3.5 h-3.5" />
              Interactive Kitchen Timer
            </h4>

            {/* Simulated progress circle */}
            <div className="relative w-40 h-40 flex items-center justify-center mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-neutral-800" />
              <div 
                className={`absolute inset-0 rounded-full border-4 border-orange-500 border-t-transparent border-l-transparent transition-transform ${
                  timerRunning ? "animate-spin [animation-duration:8s]" : ""
                }`} 
              />
              <div className="relative z-10 space-y-1">
                <span className="text-4xl font-mono font-extrabold tracking-wider block">
                  {formatTime(timeLeft)}
                </span>
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                  Target: {timerDuration} mins
                </span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <button
                onClick={handleTimerStartStop}
                className={`w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-transform active:scale-95 ${
                  timerRunning 
                    ? "bg-rose-500 hover:bg-rose-600 text-white" 
                    : "bg-orange-500 hover:bg-orange-600 text-neutral-950"
                }`}
                aria-label={timerRunning ? "Pause Timer" : "Start Timer"}
              >
                {timerRunning ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 fill-neutral-950 text-neutral-950 ml-0.5" />}
              </button>
              <button
                onClick={handleTimerReset}
                className="w-10 h-10 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 flex items-center justify-center cursor-pointer transition-transform active:scale-95"
                aria-label="Reset Timer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Set Form */}
            <form onSubmit={handleCustomTimerSubmit} className="flex gap-2 relative z-10 w-full max-w-xs justify-center">
              <input
                type="number"
                value={customMinutes}
                onChange={(e) => setCustomMinutes(e.target.value)}
                placeholder="10"
                min="1"
                max="120"
                className="w-16 px-2.5 py-1.5 bg-neutral-800 text-white rounded-lg text-xs font-mono font-bold text-center border border-neutral-700 focus:outline-none focus:ring-1 focus:ring-orange-500"
                disabled={timerRunning}
              />
              <button
                type="submit"
                className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-orange-400 font-bold rounded-lg text-[10px] uppercase cursor-pointer tracking-wider"
                disabled={timerRunning}
              >
                Set Minutes
              </button>
            </form>

            {/* Non-blocking overlay for timer finished */}
            {timerAlert && (
              <div className="absolute inset-0 bg-neutral-950/95 flex flex-col items-center justify-center p-4 z-30 animate-fade-in">
                <span className="text-4xl animate-bounce">🔔</span>
                <h5 className="text-base font-extrabold text-orange-400 mt-2">Plating Time!</h5>
                <p className="text-xs text-neutral-300 mt-1 max-w-[200px]">
                  Your culinary masterpiece is ready.
                </p>
                <button
                  onClick={() => setTimerAlert(false)}
                  className="mt-4 px-4 py-1.5 bg-orange-500 text-white text-[11px] font-bold rounded-lg hover:bg-orange-600 cursor-pointer transition-colors"
                >
                  Dismiss Alert
                </button>
              </div>
            )}
          </div>

          {/* Chef AI Companion Chat */}
          <div className="border border-neutral-200 dark:border-neutral-800 rounded-3xl bg-white dark:bg-neutral-950 shadow-xl overflow-hidden flex flex-col h-[420px]">
            {/* Chat header */}
            <div className="p-4 bg-orange-500 text-white flex justify-between items-center shadow-lg shadow-orange-500/10">
              <div className="flex items-center gap-2">
                <span className="p-1 bg-white/20 rounded-lg">
                  <Sparkles className="w-4 h-4 text-white" />
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider">Chef AI Substitutions</h4>
                  <span className="text-[10px] text-orange-100 block mt-0.5">Online Assistant</span>
                </div>
              </div>
              <HelpCircle className="w-4.5 h-4.5 text-orange-100 cursor-help" />
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs font-sans">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                    msg.role === "user"
                      ? "bg-orange-500 text-white rounded-tr-none shadow-md shadow-orange-500/10"
                      : "bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 rounded-tl-none border border-neutral-200/30 dark:border-neutral-800/30"
                  }`}>
                    {/* Tiny custom markdown visualizer */}
                    <div className="space-y-1 whitespace-pre-line font-sans">
                      {msg.text.split("\n\n").map((para, pIdx) => (
                        <p key={pIdx}>
                          {para.split("**").map((part, partIdx) => {
                            if (partIdx % 2 === 1) {
                              return <strong key={partIdx} className="font-extrabold text-orange-500 dark:text-orange-400">{part}</strong>;
                            }
                            return part;
                          })}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {isChatLoading && (
                <div className="flex justify-start">
                  <div className="bg-neutral-100 dark:bg-neutral-900 text-neutral-500 p-3 rounded-2xl rounded-tl-none border border-neutral-200/30 dark:border-neutral-800/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* Quick Questions suggestion */}
            <div className="px-3 py-2 bg-neutral-50 dark:bg-neutral-900/50 border-t border-b border-neutral-200/30 dark:border-neutral-800/30 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-1.5">
              {[
                "Make it Dairy-Free",
                "Substitute Sake/Wine",
                "Gluten-Free alternative",
                "Calculate Calories"
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => setInputMessage(`How can I ${q.toLowerCase()}?`)}
                  className="px-2.5 py-1 bg-white dark:bg-neutral-900 text-[10px] text-neutral-600 dark:text-neutral-400 rounded-full border border-neutral-200 dark:border-neutral-800 hover:border-orange-400 dark:hover:border-orange-500 cursor-pointer transition-all"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Chat Input form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-neutral-200/60 dark:border-neutral-800/60 flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask Chef AI substitution or pairing..."
                className="flex-1 px-3 py-2 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 text-xs text-neutral-900 dark:text-white"
                disabled={isChatLoading}
              />
              <button
                type="submit"
                className="p-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl cursor-pointer disabled:opacity-50 shrink-0 shadow-lg shadow-orange-500/20"
                disabled={isChatLoading || !inputMessage.trim()}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}
