import { Link, useLocation } from 'react-router-dom';
import { Gift, Bookmark, Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export function Navbar() {
  const location = useLocation();
  const { theme, setTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-indigo-600 dark:bg-indigo-500 text-white p-2 rounded-xl group-hover:scale-105 transition-transform">
              <Gift size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">MakeGiftIdeas</span>
          </Link>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link 
              to="/saved" 
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full font-medium transition-colors ${
                location.pathname === '/saved' 
                  ? 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'
              }`}
            >
              <Bookmark size={18} />
              <span className="hidden sm:inline">Saved Ideas</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
