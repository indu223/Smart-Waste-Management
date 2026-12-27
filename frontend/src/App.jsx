import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Detector from './pages/Detector';
import Segregation from './pages/Segregation';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Guide from './pages/Guide';
import About from './pages/About';
import Contact from './pages/Contact';
import { ScanLine } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('smartwaste_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('smartwaste_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('smartwaste_theme', 'light');
    }
  }, [darkMode]);

  const renderActivePage = () => {
    switch (activeTab) {
      case 'home':
        return <Home setActiveTab={setActiveTab} />;
      case 'detector':
        return <Detector setActiveTab={setActiveTab} />;
      case 'segregation':
        return <Segregation setActiveTab={setActiveTab} />;
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} darkMode={darkMode} />;
      case 'history':
        return <History setActiveTab={setActiveTab} />;
      case 'guide':
        return <Guide setActiveTab={setActiveTab} />;
      case 'about':
        return <About setActiveTab={setActiveTab} />;
      case 'contact':
        return <Contact setActiveTab={setActiveTab} />;
      default:
        return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-eco-500 selection:text-white">
      <div>
        <Navbar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          darkMode={darkMode} 
          setDarkMode={setDarkMode} 
        />
        <main className="pt-6">
          {renderActivePage()}
        </main>
      </div>

      {/* Floating Quick Action Pill for Instant Waste Detection */}
      {activeTab !== 'detector' && (
        <button
          onClick={() => {
            setActiveTab('detector');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="fixed bottom-6 right-6 z-40 px-5 py-3 rounded-full bg-gradient-to-r from-eco-600 to-emerald-600 hover:from-eco-500 hover:to-emerald-500 text-white font-bold text-xs shadow-2xl shadow-eco-500/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 group border border-eco-400/30"
          title="Instant AI Waste Detector"
        >
          <ScanLine className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          <span>Quick Scan Waste</span>
        </button>
      )}

      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
