import React, { useState, useEffect } from 'react';
import { 
  Recycle, 
  ScanLine, 
  Layers, 
  BarChart3, 
  History, 
  BookOpen, 
  Info, 
  Mail, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import axios from 'axios';

export default function Navbar({ activeTab, setActiveTab, darkMode, setDarkMode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [backendStatus, setBackendStatus] = useState('checking'); // 'online' | 'offline' | 'checking'

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const res = await axios.get('/api/health', { timeout: 3000 });
        if (res.data && res.data.status === 'healthy') {
          setBackendStatus('online');
        } else {
          setBackendStatus('offline');
        }
      } catch (err) {
        setBackendStatus('offline');
      }
    };

    checkBackend();
    const interval = setInterval(checkBackend, 15000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home', icon: Recycle },
    { id: 'detector', label: 'AI Detector', icon: ScanLine },
    { id: 'segregation', label: 'Waste Categories', icon: Layers },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'history', label: 'History', icon: History },
    { id: 'guide', label: 'Recycling Guide', icon: BookOpen },
    { id: 'about', label: 'About Project', icon: Info },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-charcoal-900/80 border-b border-eco-500/20 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-eco-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-eco-500/30 group-hover:scale-105 transition-transform duration-300">
              <Recycle className="w-7 h-7 text-white animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                  Smart<span className="text-eco-500">Waste</span>
                </span>
                <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-eco-500/10 text-eco-600 dark:text-eco-400 border border-eco-500/20">
                  AIML 2026
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                AI Waste Segregation & Recycling
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/70 dark:bg-slate-800/70 p-1.5 rounded-2xl border border-slate-200/50 dark:border-slate-700/50">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-white dark:bg-charcoal-900 text-eco-600 dark:text-eco-400 shadow-md shadow-slate-200/50 dark:shadow-black/20'
                      : 'text-slate-600 dark:text-slate-300 hover:text-eco-600 dark:hover:text-eco-400 hover:bg-white/40 dark:hover:bg-slate-700/40'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-eco-500' : 'opacity-70'}`} />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: AI Engine Status & Dark Mode & Mobile Menu */}
          <div className="flex items-center gap-3">
            
            {/* Live Backend Indicator */}
            <div 
              title={backendStatus === 'online' ? 'TensorFlow/Keras AI Engine Online' : 'Connecting to Backend API...'}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            >
              <span className="relative flex h-2.5 w-2.5">
                {backendStatus === 'online' && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-eco-400 opacity-75"></span>
                )}
                <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                  backendStatus === 'online' ? 'bg-eco-500' : (backendStatus === 'checking' ? 'bg-amber-400' : 'bg-rose-500')
                }`}></span>
              </span>
              <span className="text-slate-700 dark:text-slate-300">
                {backendStatus === 'online' ? 'AI Model Online' : (backendStatus === 'checking' ? 'Connecting...' : 'API Offline')}
              </span>
            </div>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors border border-slate-200 dark:border-slate-700 shadow-sm"
              aria-label="Toggle Theme"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-amber-400 transition-transform rotate-0 hover:rotate-90 duration-300" />
              ) : (
                <Moon className="w-5 h-5 text-slate-600 transition-transform rotate-0 hover:-rotate-12 duration-300" />
              )}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 dark:bg-charcoal-900/95 border-b border-eco-500/20 backdrop-blur-2xl px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                  isActive
                    ? 'bg-eco-500/10 text-eco-600 dark:text-eco-400 border border-eco-500/30'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-eco-500' : 'opacity-70'}`} />
                <span>{link.label}</span>
              </button>
            );
          })}
          
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 px-2">
            <span>Status: {backendStatus.toUpperCase()}</span>
            <span>B.Tech Capstone Project</span>
          </div>
        </div>
      )}
    </header>
  );
}
