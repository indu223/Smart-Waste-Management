import React from 'react';
import { 
  Recycle, 
  ScanLine, 
  Layers, 
  Cpu, 
  Sparkles, 
  ArrowRight, 
  TrendingUp, 
  ShieldCheck, 
  TreePine, 
  Globe2, 
  CheckCircle2, 
  ChevronRight, 
  BarChart3, 
  Leaf, 
  Wrench, 
  PackageCheck,
  Zap,
  Flame,
  Award
} from 'lucide-react';

export default function Home({ setActiveTab }) {
  const stats = [
    { label: 'Global Waste Generated', value: '2.01B', unit: 'Tons/yr', desc: 'Predicted to rise by 70% by 2050 without intervention.' },
    { label: 'AI Classification Accuracy', value: '94.8%', unit: 'Validation', desc: 'Powered by MobileNetV2 Deep Convolutional Neural Net.' },
    { label: 'Waste Categories', value: '3 Streams', unit: 'Strict Isolation', desc: 'Dedicated Wet, Dry, and separate Metal streams.' },
    { label: 'Recycling Potential', value: '75%+', unit: 'Recovery', desc: 'Diverting reusable materials directly away from landfills.' }
  ];

  const objectives = [
    {
      icon: Cpu,
      title: 'Automated AI Material Recognition',
      color: 'emerald',
      desc: 'Eliminate tedious and error-prone human segregation by employing Convolutional Neural Networks (CNN) to instantly identify 12 distinct municipal waste classes.'
    },
    {
      icon: Layers,
      title: 'Strict 3-Stream Segregation',
      color: 'blue',
      desc: 'Categorize identified waste into Category 1 (Wet), Category 2 (Dry), and Category 3 (Metal) with metal kept strictly isolated for infinite smelting cycles.'
    },
    {
      icon: Recycle,
      title: 'Intelligent Recycling Advisory',
      color: 'purple',
      desc: 'Provide actionable preparation instructions (rinsing, crushing, safety caps), upcycling suggestions, and verified disposal steps for circular economy value.'
    },
    {
      icon: TreePine,
      title: 'Environmental Footprint Reduction',
      color: 'amber',
      desc: 'Quantify greenhouse gas emissions prevented, carbon offsets, and decompose timelines to inspire proactive consumer waste habits.'
    }
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Image Capture & Upload',
      icon: ScanLine,
      desc: 'Users upload or drag-and-drop waste item photographs (bottles, peels, cans, boxes) via high-resolution image preview or instant camera capture.'
    },
    {
      step: '02',
      title: 'Deep Feature Extraction',
      icon: Cpu,
      desc: 'TensorFlow & MobileNetV2 preprocess the image into 224x224 tensor representations, isolating texture, edge boundaries, and material reflectance.'
    },
    {
      step: '03',
      title: 'Automatic 3-Way Segregation',
      icon: Layers,
      desc: 'The classification engine matches probabilities and automatically routes item to Category 1 (Wet), Category 2 (Dry), or Category 3 (Metal).'
    },
    {
      step: '04',
      title: 'Actionable Circular Advisory',
      icon: Recycle,
      desc: 'Instant output of recyclability status, step-by-step preparation rules, eco-impact metrics, and automated logging into SQLite analytics database.'
    }
  ];

  return (
    <div className="space-y-24 pb-12">
      
      {/* Hero Section */}
      <section className="relative pt-8 sm:pt-14 pb-12 overflow-hidden">
        {/* Ambient Gradient Background Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-eco-500/20 via-emerald-400/10 to-teal-500/20 blur-3xl rounded-full -z-10 pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center px-4 sm:px-6">
          
          {/* Project Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-eco-500/30 text-eco-700 dark:text-eco-400 text-xs sm:text-sm font-semibold mb-8 shadow-sm animate-pulse-slow">
            <Sparkles className="w-4 h-4 text-eco-500" />
            <span>Final-Year B.Tech AIML Project • Artificial Intelligence for Sustainability</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            Smart <span className="gradient-text-eco">Waste Segregation</span> & Recycling System
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg sm:text-2xl font-medium text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            "Transforming Waste into Valuable Resources Through Artificial Intelligence."
          </p>

          <p className="mt-4 text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Deep learning vision platform trained with TensorFlow and MobileNetV2 to automatically classify municipal solid waste, segregate into Wet, Dry, and Metal streams, and deliver intelligent recycling workflows.
          </p>

          {/* Call to Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setActiveTab('detector')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-eco-600 to-emerald-600 hover:from-eco-500 hover:to-emerald-500 text-white font-bold text-base shadow-xl shadow-eco-500/25 hover:shadow-eco-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
            >
              <ScanLine className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span>Get Started • Detect Waste</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                const el = document.getElementById('features-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl glass-card hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-base border border-slate-300 dark:border-slate-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Layers className="w-5 h-5 text-eco-500" />
              <span>Explore Features</span>
            </button>
          </div>

          {/* Animated Illustrated Badges */}
          <div className="mt-14 grid grid-cols-3 max-w-md mx-auto gap-4">
            <div className="p-3 rounded-2xl glass-card text-center flex flex-col items-center">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-1">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Wet Waste</span>
              <span className="text-[10px] text-slate-400">Biodegradable</span>
            </div>

            <div className="p-3 rounded-2xl glass-card text-center flex flex-col items-center">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-1">
                <PackageCheck className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Dry Waste</span>
              <span className="text-[10px] text-slate-400">Recyclables</span>
            </div>

            <div className="p-3 rounded-2xl glass-card text-center flex flex-col items-center">
              <div className="w-10 h-10 rounded-xl bg-slate-500/10 flex items-center justify-center text-slate-700 dark:text-slate-300 mb-1">
                <Wrench className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Metal Waste</span>
              <span className="text-[10px] text-slate-400">Infinite Alloy</span>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((st, i) => (
            <div key={i} className="glass-card glass-card-hover p-6 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-eco-500/5 rounded-full blur-2xl group-hover:bg-eco-500/15 transition-all"></div>
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-baseline gap-1.5">
                <span>{st.value}</span>
                <span className="text-xs font-bold text-eco-600 dark:text-eco-400">{st.unit}</span>
              </div>
              <h3 className="mt-2 text-sm font-bold text-slate-700 dark:text-slate-300">{st.label}</h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Our Project Section */}
      <section id="features-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-eco-500/20 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-500/10 text-eco-600 dark:text-eco-400 text-xs font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Academic Project Overview</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                About Our Project
              </h2>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Municipal solid waste management is one of modern society’s most critical environmental challenges. 
                Traditional manual sorting is hazardous, slow, labor-intensive, and leads to cross-contamination that sends 
                upwards of 80% of recyclable materials directly to overflowing landfills.
              </p>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Our final-year B.Tech project introduces an intelligent, end-to-end cyber-physical software platform that 
                couples <strong>deep convolutional transfer learning</strong> with automated 3-way segregation. 
                Trained on comprehensive image datasets covering 12 common municipal waste classes, the system evaluates real-time photographs, 
                computes calibrated prediction confidence, segregates waste into <strong>Wet</strong>, <strong>Dry</strong>, and <strong>Metal</strong> streams, 
                and provides certified industrial recycling workflows.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-eco-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Zero Guesswork</h4>
                    <p className="text-xs text-slate-500">Uncertain objects trigger confidence warning rather than fake predictions.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-eco-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Independent Metal Stream</h4>
                    <p className="text-xs text-slate-500">Separate metal category preserves high-value smelting purity.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Project Interactive Card */}
            <div className="lg:col-span-5">
              <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 to-charcoal-950 text-white border border-slate-700/60 shadow-2xl space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <div className="w-3 h-3 rounded-full bg-eco-500"></div>
                  </div>
                  <span className="text-xs font-mono text-slate-400">AIML_Inference_Core.py</span>
                </div>

                <div className="space-y-4 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700">
                    <span className="text-eco-400"># Model Architecture</span><br/>
                    <span className="text-blue-300">Backbone:</span> MobileNetV2 (ImageNet)<br/>
                    <span className="text-blue-300">Feature Dimensions:</span> (224, 224, 3)<br/>
                    <span className="text-blue-300">Output Classes:</span> 12 Targeted Waste Types
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700">
                    <span className="text-eco-400"># Segregation Logic</span><br/>
                    <span className="text-emerald-400">Category 1:</span> WET WASTE (Food, Peel, Organic)<br/>
                    <span className="text-blue-400">Category 2:</span> DRY WASTE (Plastic, Paper, Glass)<br/>
                    <span className="text-slate-300">Category 3:</span> METAL WASTE (Aluminium, Steel)
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('about')}
                  className="w-full py-3 rounded-xl bg-eco-500/20 hover:bg-eco-500/30 text-eco-400 font-semibold text-xs border border-eco-500/30 transition-colors flex items-center justify-center gap-2"
                >
                  <span>View Full System Specifications</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Objectives Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-500/10 text-eco-600 dark:text-eco-400 text-xs font-bold">
            <Award className="w-4 h-4" />
            <span>Mission & Purpose</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Our Core Objectives
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Formulated to solve urban municipal solid waste bottlenecks using state-of-the-art computational intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {objectives.map((obj, i) => {
            const Icon = obj.icon;
            return (
              <div key={i} className="glass-card glass-card-hover p-8 rounded-3xl space-y-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  obj.color === 'emerald' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' :
                  obj.color === 'blue' ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400' :
                  obj.color === 'purple' ? 'bg-purple-500/15 text-purple-600 dark:text-purple-400' :
                  'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{obj.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{obj.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-500/10 text-eco-600 dark:text-eco-400 text-xs font-bold">
            <Zap className="w-4 h-4" />
            <span>Operational Pipeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            How It Works
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            From raw camera photograph to high-confidence 3-way segregation and circular advisory in milliseconds.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workflowSteps.map((ws, i) => {
            const Icon = ws.icon;
            return (
              <div key={i} className="glass-card glass-card-hover p-6 rounded-3xl relative flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-black text-eco-500/40 group-hover:text-eco-500 transition-colors font-mono">
                      {ws.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-eco-500/10 flex items-center justify-center text-eco-600 dark:text-eco-400">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">{ws.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{ws.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live CTA Banner */}
        <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-emerald-600 via-eco-600 to-teal-700 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold">Ready to test the AI Detection Model?</h3>
            <p className="text-sm text-emerald-100 max-w-xl">
              Upload any sample waste image or pick from our pre-curated test dataset to experience live transfer learning inference.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('detector')}
            className="px-8 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-eco-700 font-bold text-sm shadow-lg hover:scale-105 active:scale-95 transition-all shrink-0"
          >
            Launch AI Detector Now
          </button>
        </div>
      </section>

    </div>
  );
}
