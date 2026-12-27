import React from 'react';
import { Recycle, Heart, Github, Award, ExternalLink, Sparkles, ShieldCheck } from 'lucide-react';

export default function Footer({ setActiveTab }) {
  return (
    <footer className="mt-24 border-t border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-charcoal-900/60 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand & Mission */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-eco-500 to-emerald-700 flex items-center justify-center text-white shadow-md shadow-eco-500/30">
                <Recycle className="w-6 h-6" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                Smart<span className="text-eco-500">Waste</span> Segregation System
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
              Transforming Waste into Valuable Resources Through Artificial Intelligence.
              A state-of-the-art Deep Learning computer vision platform that automates municipal solid waste classification, 
              3-way segregation into Wet, Dry, and Metal streams, and generates closed-loop circular economy recycling intelligence.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-eco-500/10 text-eco-600 dark:text-eco-400 border border-eco-500/20">
                TensorFlow 2.21
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                MobileNetV2 Transfer Learning
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                Python Flask REST
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                SQLite3
              </span>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Project Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-eco-500 transition-colors">
                  Project Overview
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('detector')} className="hover:text-eco-500 transition-colors">
                  AI Waste Image Detector
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('segregation')} className="hover:text-eco-500 transition-colors">
                  3-Way Automatic Segregation
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dashboard')} className="hover:text-eco-500 transition-colors">
                  Analytics & Visual Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('history')} className="hover:text-eco-500 transition-colors">
                  Analysis Database History
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('guide')} className="hover:text-eco-500 transition-colors">
                  Recycling & Decomposition Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Academic Context */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Academic Demonstration
            </h4>
            <div className="p-4 rounded-2xl bg-slate-100/70 dark:bg-slate-800/70 border border-slate-200/50 dark:border-slate-700/50 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-eco-600 dark:text-eco-400">
                <Award className="w-4 h-4" />
                <span>Final Year B.Tech AIML Project</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Designed and engineered for live defense presentation, demonstration, and evaluation before university project examiners.
              </p>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700/50 flex items-center justify-between text-[11px] text-slate-500">
                <span>Academic Year: 2026</span>
                <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-eco-500" />
                  Verified Model
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© 2026 Smart Waste Segregation and Recycling System. Built for Environmental Sustainability.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1">
              Engineered with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Planet Earth
            </span>
            <button 
              onClick={() => setActiveTab('about')}
              className="hover:text-eco-500 font-semibold transition-colors"
            >
              Academic Specifications →
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
