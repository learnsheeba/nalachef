import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  isDark: boolean;
  toggleDark: () => void;
}

export default function ThemeToggle({ isDark, toggleDark }: ThemeToggleProps) {
  return (
    <button
      id="theme-toggle-btn"
      onClick={toggleDark}
      className="relative flex items-center justify-between w-14 h-8 px-1 bg-neutral-200 dark:bg-zinc-800 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
      aria-label="Toggle dark/light mode"
    >
      <div
        className={`absolute w-6 h-6 bg-white dark:bg-zinc-100 rounded-full shadow-md transform transition-transform duration-300 flex items-center justify-center ${
          isDark ? "translate-x-6" : "translate-x-0"
        }`}
      >
        {isDark ? (
          <Moon className="w-3.5 h-3.5 text-[#0A0A0B]" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-orange-500" />
        )}
      </div>
      <Sun className={`w-4 h-4 text-orange-500 ml-1 transition-opacity ${isDark ? 'opacity-0' : 'opacity-100'}`} />
      <Moon className={`w-4 h-4 text-zinc-400 mr-1 transition-opacity ${isDark ? 'opacity-100' : 'opacity-0'}`} />
    </button>
  );
}
