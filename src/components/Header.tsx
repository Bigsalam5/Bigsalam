import { Search, Bell } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function Header() {
  const location = useLocation();
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Simulcast', path: '/simulcast' },
    { name: 'Explore', path: '/explore' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-[#0e0e13]/60 backdrop-blur-xl transition-all duration-300">
      <nav className="flex justify-between items-center px-8 h-20 w-full shadow-[0_0_40px_rgba(187,0,252,0.08)]">
        <div className="flex items-center gap-12">
          <Link to="/" className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#df8eff] to-[#d878ff] font-headline uppercase tracking-tight">
            AniStream
          </Link>
          <div className="hidden md:flex items-center gap-8 font-headline uppercase tracking-tight text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "transition-all duration-300 pb-1",
                  location.pathname === link.path 
                    ? "text-[#df8eff] border-b-2 border-[#df8eff]" 
                    : "text-slate-400 hover:text-[#00e0ff]"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="relative hidden lg:block group">
            <input 
              className="bg-surface-container-highest border-none rounded-full px-6 py-2 w-64 text-sm focus:ring-1 focus:ring-secondary/20 transition-all placeholder:text-outline outline-none" 
              placeholder="Search titles..." 
              type="text"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-outline text-xl w-5 h-5 group-focus-within:text-secondary transition-colors" />
          </div>
          
          <button className="active:scale-95 transition-transform text-on-surface-variant hover:text-primary">
            <Bell className="w-6 h-6" />
          </button>
          
          <Link to="/profile" className="active:scale-95 transition-transform border-2 border-primary-dim/30 rounded-full p-0.5">
            <img 
              alt="User Avatar" 
              className="w-8 h-8 rounded-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbhA7DqIh8hlJpi3y3bVu-1-OXem64ScO5GFPzZUpjUs3h057kN5lnkK2EYdqIorHnAZiNXWL0TxjlKL-IoKwmwLBMEJBBBsJGcvA9GUvIgEZuSSAaTE9V22yKL6zxTFHsFSUU_CfiRk0UusS25ZWP85Cl78ohzWFjvvLtAc_TFXf-cc9Xl9nGZYPsKX3DFLMQFuSCStmJI1_5MtL50O-jRWopl0VfGIRJOeIT_gAfr0qIQQrgF1P1BG3i5R072vur52pRkW7-H1E" 
            />
          </Link>
        </div>
      </nav>
    </header>
  );
}
