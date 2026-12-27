import React, { useState } from 'react';
import { 
  BookOpen, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Recycle, 
  TreePine, 
  Droplet, 
  Zap, 
  Globe2, 
  Sparkles,
  HelpCircle,
  Lightbulb
} from 'lucide-react';

export default function Guide({ setActiveTab }) {
  const [activeTabSub, setActiveTabSub] = useState('timeline'); // 'timeline' | 'dos' | 'quiz'

  const decompositionItems = [
    { name: 'Organic Fruit & Veg Peels', time: '2 to 5 weeks', category: 'Category 1: Wet Waste', color: 'emerald', progress: 5 },
    { name: 'Paper & Cardboard Packaging', time: '2 to 3 months', category: 'Category 2: Dry Waste', color: 'blue', progress: 15 },
    { name: 'Cotton Rags & Natural Fibers', time: '5 to 6 months', category: 'Category 1: Wet Waste', color: 'emerald', progress: 25 },
    { name: 'Tinplate & Steel Food Cans', time: '50 to 100 years', category: 'Category 3: Metal Waste', color: 'slate', progress: 50 },
    { name: 'Aluminium Beverage Cans', time: '200 to 500 years', category: 'Category 3: Metal Waste', color: 'slate', progress: 70 },
    { name: 'Plastic Bottles (PET 1 / HDPE 2)', time: '450 to 1,000 years', category: 'Category 2: Dry Waste', color: 'blue', progress: 90 },
    { name: 'Glass Bottles & Containers', time: 'Over 1 Million Years', category: 'Category 2: Dry Waste', color: 'blue', progress: 100 }
  ];

  const dosAndDonts = [
    {
      do: 'Rinse all beverage and food containers before placing them in Dry or Metal bins to prevent bacterial contamination.',
      dont: 'Never throw unrinsed jars with half-eaten yogurt or sticky gravy into paper or plastic bins.'
    },
    {
      do: 'Flatten corrugated cardboard boxes and crush plastic bottles to conserve bin volume and lower logistics carbon emissions.',
      dont: 'Do not throw assembled bulky shipping cartons whole into recycling bins, wasting 80% space.'
    },
    {
      do: 'Keep Metal Waste (aluminium soda cans, food tins) strictly separated for high-efficiency electric smelting.',
      dont: 'Never mix metal cans with household organic compost or contaminated wet garbage.'
    },
    {
      do: 'Segregate hazardous E-Waste (lithium batteries, phones, cords) and deliver them to designated e-waste dropboxes.',
      dont: 'Never toss lithium-ion batteries into household garbage bins — they cause catastrophic fires in collection trucks.'
    },
    {
      do: 'Compost kitchen vegetable peels, coffee grounds, and tea leaves into nutrient-rich organic soil humus.',
      dont: 'Do not include glossy plastic stickers, plastic ties, or chemically treated wood in wet compost piles.'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 pb-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-500/10 text-eco-600 dark:text-eco-400 text-xs font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Educational Environmental Resource</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Recycling & Decomposition Guide
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Knowledge is the foundation of waste reduction. Learn how long discarded materials persist in nature, 
          essential segregation protocols, and simple habits that maximize circular economy outcomes.
        </p>
      </div>

      {/* Sub Tabs */}
      <div className="flex justify-center">
        <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setActiveTabSub('timeline')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTabSub === 'timeline'
                ? 'bg-white dark:bg-charcoal-900 text-eco-600 dark:text-eco-400 shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Decomposition Timelines</span>
          </button>

          <button
            onClick={() => setActiveTabSub('dos')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTabSub === 'dos'
                ? 'bg-white dark:bg-charcoal-900 text-eco-600 dark:text-eco-400 shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Lightbulb className="w-4 h-4" />
            <span>Do's and Don'ts</span>
          </button>
        </div>
      </div>

      {/* Section 1: Decomposition Timelines */}
      {activeTabSub === 'timeline' && (
        <div className="glass-card p-6 sm:p-10 rounded-3xl border border-eco-500/20 space-y-8 animate-fadeIn">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              How Long Does Waste Persist in Landfills?
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Natural decomposition rates when waste is discarded into municipal landfills without recycling intervention.
            </p>
          </div>

          <div className="space-y-6">
            {decompositionItems.map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800 dark:text-slate-200">{item.name}</span>
                    <span className="text-[10px] text-slate-400">({item.category})</span>
                  </div>
                  <span className="font-mono font-bold text-eco-600 dark:text-eco-400">
                    {item.time}
                  </span>
                </div>

                <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      item.color === 'emerald' ? 'bg-emerald-500' :
                      item.color === 'blue' ? 'bg-blue-500' : 'bg-slate-400'
                    }`}
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/70 border border-slate-200/50 dark:border-slate-700/50 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong>Key Insight:</strong> Glass and synthetic plastics survive for centuries or millennia, yet both can be 
            recycled repeatedly into high-value products when clean segregation is maintained.
          </div>
        </div>
      )}

      {/* Section 2: Do's and Don'ts */}
      {activeTabSub === 'dos' && (
        <div className="space-y-6 animate-fadeIn">
          {dosAndDonts.map((rule, idx) => (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* DO */}
              <div className="glass-card p-6 rounded-3xl border border-emerald-500/30 bg-emerald-500/5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>DO THIS</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                  {rule.do}
                </p>
              </div>

              {/* DON'T */}
              <div className="glass-card p-6 rounded-3xl border border-rose-500/30 bg-rose-500/5 space-y-3">
                <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-xs uppercase tracking-wider">
                  <XCircle className="w-4 h-4" />
                  <span>AVOID THIS</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                  {rule.dont}
                </p>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* 3 Pillars of Circular Economy Showcase */}
      <div className="glass-card p-8 rounded-3xl border border-eco-500/20 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div className="p-4 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-eco-500/10 text-eco-600 dark:text-eco-400 flex items-center justify-center mx-auto">
            <TreePine className="w-6 h-6" />
          </div>
          <h4 className="text-base font-bold text-slate-900 dark:text-white">Reduce & Refuse</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Eliminate unnecessary single-use items at the source. Choose durable reusable bottles, grocery bags, and washable containers.
          </p>
        </div>

        <div className="p-4 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
            <RefreshCw className="w-6 h-6" />
          </div>
          <h4 className="text-base font-bold text-slate-900 dark:text-white">Reuse & Repurpose</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Give packaging a second life: clean glass jars make ideal pantry containers, and sturdy cardboard boxes facilitate home storage.
          </p>
        </div>

        <div className="p-4 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mx-auto">
            <Recycle className="w-6 h-6" />
          </div>
          <h4 className="text-base font-bold text-slate-900 dark:text-white">Recycle & Compost</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Maintain pristine stream purity. Segregate into Wet, Dry, and Metal streams to ensure maximum material recovery efficiency.
          </p>
        </div>
      </div>

    </div>
  );
}
