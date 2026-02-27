import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { Search, Menu, Landmark, LogOut, MessageSquare, Users, Newspaper, X, User as UserIcon } from 'lucide-react';
import { useApp } from '../store';
import { useState, useEffect } from 'react';
import { clsx } from 'clsx';

export function Header() {
  const { user, logout, leaders } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (query) {
      // Check for exact leader match
      const exactLeader = leaders.find(l => l.name.toLowerCase() === query.toLowerCase());
      if (exactLeader) {
        navigate(`/leader/${exactLeader.id}`);
      } else {
        // If not exact match, search globally on home page
        navigate(`/?q=${encodeURIComponent(query)}`);
      }
      setIsMobileSearchOpen(false);
    } else {
      navigate('/');
      setIsMobileSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 backdrop-blur-xl transition-colors duration-500" style={{ backgroundColor: 'var(--header-bg)' }}>
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button 
            className="p-2 -ml-2 text-zinc-400 hover:text-white md:hidden transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <Link to="/" className="flex items-center gap-3 group">
            <div className="theme-bg text-white p-2 rounded-xl shadow-sm transition-all duration-300 group-hover:scale-105" style={{ boxShadow: '0 0 20px var(--theme-glow)' }}>
              <Landmark className="w-5 h-5" />
            </div>
            <span className="text-2xl font-display font-black tracking-[0.2em] theme-gradient-text hidden sm:block uppercase">
              Preamble
            </span>
          </Link>

          {user && (
            <nav className="hidden md:flex items-center gap-2 ml-6">
              <Link 
                to="/" 
                className={clsx(
                  "px-5 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 tracking-wide",
                  location.pathname === '/' ? "bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]" : "text-zinc-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <Users className="w-4 h-4" /> Leaders
              </Link>
              <Link 
                to="/posts" 
                className={clsx(
                  "px-5 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 tracking-wide",
                  location.pathname === '/posts' ? "bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]" : "text-zinc-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <MessageSquare className="w-4 h-4" /> Discussions
              </Link>
              <Link 
                to="/leader-posts" 
                className={clsx(
                  "px-5 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 tracking-wide",
                  location.pathname === '/leader-posts' ? "bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]" : "text-zinc-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <Landmark className="w-4 h-4" /> Decisions
              </Link>
              <Link 
                to="/news" 
                className={clsx(
                  "px-5 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 tracking-wide",
                  location.pathname === '/news' ? "bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]" : "text-zinc-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <Newspaper className="w-4 h-4" /> News
              </Link>
            </nav>
          )}
        </div>

        {location.pathname !== '/login' && (
          <div className="flex-1 max-w-md px-4 mx-auto hidden md:block">
            <form onSubmit={handleSearch} className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-zinc-500 group-focus-within:text-[var(--theme-primary)] transition-colors" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-11 pr-4 py-2.5 border border-white/10 rounded-full leading-5 bg-black/50 placeholder-zinc-500 text-white focus:outline-none focus:bg-black focus:ring-1 focus:ring-[var(--theme-primary)] focus:border-[var(--theme-primary)] sm:text-sm transition-all shadow-inner"
                placeholder="Search leaders, parties, states..."
              />
            </form>
          </div>
        )}

        <div className="flex items-center gap-5">
          {location.pathname !== '/login' && (
            <button 
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              className="p-2 text-zinc-400 hover:text-white md:hidden transition-colors"
            >
              {isMobileSearchOpen ? <X className="w-6 h-6" /> : <Search className="w-6 h-6" />}
            </button>
          )}
          
          {user ? (
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col items-end">
                <Link to="/profile" className="text-sm font-bold text-white tracking-wide hover:text-[var(--theme-primary)] transition-colors">{user.name}</Link>
                <button onClick={logout} className="text-xs text-zinc-500 hover:text-red-400 flex items-center gap-1 transition-colors mt-0.5">
                  <LogOut className="w-3 h-3" /> Sign out
                </button>
              </div>
              <Link to="/profile" className="w-10 h-10 rounded-full theme-bg flex items-center justify-center overflow-hidden border border-white/20 shadow-lg p-0.5 hover:scale-105 transition-transform cursor-pointer">
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover rounded-full border border-black" referrerPolicy="no-referrer" />
              </Link>
            </div>
          ) : (
            <Link 
              to="/login"
              className="px-6 py-2.5 theme-bg text-white text-sm font-bold rounded-full hover:opacity-90 transition-all shadow-[0_0_15px_var(--theme-shadow)] hover:shadow-[0_0_25px_var(--theme-glow)] uppercase tracking-widest"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Search Bar */}
      {isMobileSearchOpen && location.pathname !== '/login' && (
        <div className="md:hidden px-4 pb-4 border-t border-white/5 pt-4 transition-colors duration-500" style={{ backgroundColor: 'var(--bg-color)' }}>
          <form onSubmit={handleSearch} className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-zinc-500 group-focus-within:text-[var(--theme-primary)] transition-colors" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-11 pr-4 py-3 border border-white/10 rounded-full leading-5 bg-black/50 placeholder-zinc-500 text-white focus:outline-none focus:bg-black focus:ring-1 focus:ring-[var(--theme-primary)] focus:border-[var(--theme-primary)] text-sm transition-all shadow-inner"
              placeholder="Search leaders, parties, states..."
              autoFocus
            />
          </form>
        </div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-white/5 transition-colors duration-500" style={{ backgroundColor: 'var(--bg-color)' }}>
          <nav className="flex flex-col p-4 gap-2">
            <Link 
              to="/" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={clsx(
                "px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-3",
                location.pathname === '/' ? "bg-white/10 text-white" : "text-zinc-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <Users className="w-5 h-5" /> Leaders
            </Link>
            <Link 
              to="/posts" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={clsx(
                "px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-3",
                location.pathname === '/posts' ? "bg-white/10 text-white" : "text-zinc-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <MessageSquare className="w-5 h-5" /> Discussions
            </Link>
            <Link 
              to="/leader-posts" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={clsx(
                "px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-3",
                location.pathname === '/leader-posts' ? "bg-white/10 text-white" : "text-zinc-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <Landmark className="w-5 h-5" /> Decisions
            </Link>
            <Link 
              to="/news" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={clsx(
                "px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-3",
                location.pathname === '/news' ? "bg-white/10 text-white" : "text-zinc-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <Newspaper className="w-5 h-5" /> News
            </Link>
            {user && (
              <Link 
                to="/profile" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={clsx(
                  "px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-3",
                  location.pathname === '/profile' ? "bg-white/10 text-white" : "text-zinc-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <UserIcon className="w-5 h-5" /> Profile
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
