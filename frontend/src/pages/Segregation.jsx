import React, { useState, useEffect } from 'react';
import { 
  Layers, 
  Leaf, 
  Package, 
  Wrench, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Search, 
  Recycle, 
  ShieldCheck, 
  Sparkles,
  Info
} from 'lucide-react';
import axios from 'axios';
import { WASTE_CATEGORIES_INFO } from '../data/sampleImages';

export default function Segregation({ setActiveTab }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStream, setSelectedStream] = useState('ALL'); // 'ALL' | 'WET' | 'DRY' | 'METAL'
  const [stats, setStats] = useState({ wet: 0, dry: 0, metal: 0 });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const res = await axios.get('/api/dashboard');
        if (res.data && res.data.success) {
          setStats({
            wet: res.data.wet_waste_count || 0,
            dry: res.data.dry_waste_count || 0,
            metal: res.data.metal_waste_count || 0
          });
        }
      } catch (err) {
        console.error('Error fetching segregation counts:', err);
      }
    };
    fetchCounts();
  }, []);

  const materialsData = [
    {
      name: 'Plastic bottles',
      category: 'CATEGORY 2: DRY WASTE',
      code: 'DRY',
      recyclable: '100% Recyclable',
      bin: 'Blue Bin',
      instructions: 'Rinse, crush bottle, screw cap on, deposit in Dry Waste.'
    },
    {
      name: 'Food leftovers & cooked waste',
      category: 'CATEGORY 1: WET WASTE',
      code: 'WET',
      recyclable: 'Compostable',
      bin: 'Green Bin',
      instructions: 'Drain liquids, do not mix with wrappers, place in compost.'
    },
    {
      name: 'Aluminium cans',
      category: 'CATEGORY 3: METAL WASTE',
      code: 'METAL',
      recyclable: 'Infinitely Recyclable',
      bin: 'Silver / Grey Bin',
      instructions: 'Drain remaining drink, rinse clean, deposit in Metal Waste.'
    },
    {
      name: 'Cardboard & packaging boxes',
      category: 'CATEGORY 2: DRY WASTE',
      code: 'DRY',
      recyclable: '100% Recyclable',
      bin: 'Blue Bin',
      instructions: 'Remove adhesive tape, flatten box completely, keep dry.'
    },
    {
      name: 'Vegetable peels & fruit cores',
      category: 'CATEGORY 1: WET WASTE',
      code: 'WET',
      recyclable: 'Compostable',
      bin: 'Green Bin',
      instructions: 'Remove produce labels/stickers, ideal for home vermicomposting.'
    },
    {
      name: 'Tin cans & steel containers',
      category: 'CATEGORY 3: METAL WASTE',
      code: 'METAL',
      recyclable: 'Infinitely Recyclable',
      bin: 'Silver / Grey Bin',
      instructions: 'Empty food scraps, rinse with water, tuck sharp lid inside.'
    },
    {
      name: 'Glass bottles & food jars',
      category: 'CATEGORY 2: DRY WASTE',
      code: 'DRY',
      recyclable: 'Infinitely Recyclable',
      bin: 'Blue Bin',
      instructions: 'Rinse out residues, remove metal caps to metal stream.'
    },
    {
      name: 'Transparent glass bottles',
      category: 'CATEGORY 2: DRY WASTE',
      code: 'DRY',
      recyclable: 'Infinitely Recyclable (Clear Cullet)',
      bin: 'Blue Bin / Glass Drop-off',
      instructions: 'Rinse thoroughly, remove caps (metal → Metal Waste, plastic → Dry Waste), sort clear glass separately.'
    },
    {
      name: 'Green glass bottles',
      category: 'CATEGORY 2: DRY WASTE',
      code: 'DRY',
      recyclable: 'Infinitely Recyclable (Green Cullet)',
      bin: 'Blue Bin / Glass Drop-off',
      instructions: 'Sort from clear and brown glass, rinse clean, send to colour-sorted glass recycler.'
    },
    {
      name: 'Brown glass bottles',
      category: 'CATEGORY 2: DRY WASTE',
      code: 'DRY',
      recyclable: 'Infinitely Recyclable (Amber Cullet)',
      bin: 'Blue Bin / Glass Drop-off',
      instructions: 'Keep separate from green and clear glass, rinse clean, deposit at glass collection point.'
    },
    {
      name: 'Glass jars & containers',
      category: 'CATEGORY 2: DRY WASTE',
      code: 'DRY',
      recyclable: 'Infinitely Recyclable',
      bin: 'Blue Bin / Glass Drop-off',
      instructions: 'Remove lids (metal lids → Metal Waste, plastic lids → Dry Waste), rinse out food residue, then deposit.'
    },
    {
      name: 'Broken glass pieces',
      category: 'CATEGORY 2: DRY WASTE',
      code: 'DRY',
      recyclable: 'Recyclable with Special Handling',
      bin: 'Dedicated Glass Drop-off',
      instructions: 'NEVER put loose broken glass in ordinary bins. Wrap in thick cardboard, label SHARP, deliver to authorised drop-off.'
    },
    {
      name: 'Garden leaves & plant clippings',
      category: 'CATEGORY 1: WET WASTE',
      code: 'WET',
      recyclable: 'Compostable',
      bin: 'Green Bin',
      instructions: 'Ensure no plastic tags or wire ties, compost with kitchen waste.'
    },
    {
      name: 'Aluminium foils & clean trays',
      category: 'CATEGORY 3: METAL WASTE',
      code: 'METAL',
      recyclable: 'Infinitely Recyclable',
      bin: 'Silver / Grey Bin',
      instructions: 'Rinse off food particles, roll foil into a ball before binning.'
    },
    {
      name: 'Office paper & newspapers',
      category: 'CATEGORY 2: DRY WASTE',
      code: 'DRY',
      recyclable: '100% Recyclable',
      bin: 'Blue Bin',
      instructions: 'Keep dry, remove plastic sleeves, stack in paper recycling.'
    },
    {
      name: 'Iron hardware, nails & screws',
      category: 'CATEGORY 3: METAL WASTE',
      code: 'METAL',
      recyclable: 'Infinitely Recyclable',
      bin: 'Silver / Grey Bin',
      instructions: 'Collect in a sturdy container and deposit at metal collection.'
    },
    {
      name: 'E-waste (keyboards, cables, PCBs)',
      category: 'CATEGORY 2: DRY WASTE',
      code: 'DRY',
      recyclable: 'Specialized Recovery',
      bin: 'E-Waste Dropbox',
      instructions: 'Never throw in domestic bins, remove batteries, hand over to e-waste hub.'
    }
  ];

  const filteredMaterials = materialsData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStream = selectedStream === 'ALL' || item.code === selectedStream;
    return matchesSearch && matchesStream;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 pb-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-500/10 text-eco-600 dark:text-eco-400 text-xs font-bold">
          <Layers className="w-4 h-4" />
          <span>Strict 3-Stream Segregation Protocol</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Automatic Waste Segregation
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Our system separates materials into three distinct streams. In compliance with modern circular recycling guidelines, 
          <strong> Metal Waste is maintained as an independent category</strong> from dry waste to protect high-efficiency electric smelting purity.
        </p>
      </div>

      {/* 3 Main Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Category 1: Wet Waste */}
        <div className="glass-card rounded-3xl p-8 border-2 border-emerald-500/30 relative overflow-hidden flex flex-col justify-between group hover:border-emerald-500 transition-all shadow-lg">
          <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl -z-10 group-hover:bg-emerald-500/20 transition-all"></div>
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                Category 1
              </span>
              <span className="text-xs font-mono font-bold text-slate-500">
                Live DB: {stats.wet} Items
              </span>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6">
              <Leaf className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-black text-slate-900 dark:text-white">
              WET WASTE
            </h3>
            <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              Green Bin • Biodegradable & Organic
            </p>

            <p className="mt-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Organic decomposition stream. Suitable for direct vermicomposting, soil enrichment, and anaerobic biomethane generation.
            </p>

            <div className="mt-6 space-y-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Typical Items:</h4>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Food leftovers & cooked scraps</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Vegetable peels & fruit waste</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Garden leaves & biodegradable organics</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500">
            <strong>Rule:</strong> Keep free from plastic wrappers and sauce packets.
          </div>
        </div>

        {/* Category 2: Dry Waste */}
        <div className="glass-card rounded-3xl p-8 border-2 border-blue-500/30 relative overflow-hidden flex flex-col justify-between group hover:border-blue-500 transition-all shadow-lg">
          <div className="absolute top-0 right-0 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl -z-10 group-hover:bg-blue-500/20 transition-all"></div>
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-700 dark:text-blue-300 border border-blue-500/30">
                Category 2
              </span>
              <span className="text-xs font-mono font-bold text-slate-500">
                Live DB: {stats.dry} Items
              </span>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6">
              <Package className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-black text-slate-900 dark:text-white">
              DRY WASTE
            </h3>
            <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mt-1">
              Blue Bin • Recyclables & Polymers
            </p>

            <p className="mt-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Non-biodegradable recyclable materials processed by mechanical re-pelletizing, repulping, or glass cullet melting.
            </p>

            <div className="mt-6 space-y-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Typical Items:</h4>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>Plastic bottles & clean covers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>Cardboard boxes & paper/newsprint</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>Glass bottles & clean jars</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500">
            <strong>Rule:</strong> Keep dry and free of greasy food contamination.
          </div>
        </div>

        {/* Category 3: Metal Waste */}
        <div className="glass-card rounded-3xl p-8 border-2 border-slate-400/40 relative overflow-hidden flex flex-col justify-between group hover:border-slate-400 transition-all shadow-lg">
          <div className="absolute top-0 right-0 w-36 h-36 bg-slate-500/10 rounded-full blur-2xl -z-10 group-hover:bg-slate-500/20 transition-all"></div>
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-500/20 text-slate-800 dark:text-slate-200 border border-slate-500/30">
                Category 3
              </span>
              <span className="text-xs font-mono font-bold text-slate-500">
                Live DB: {stats.metal} Items
              </span>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-slate-500/15 text-slate-700 dark:text-slate-300 flex items-center justify-center mb-6">
              <Wrench className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-black text-slate-900 dark:text-white">
              METAL WASTE
            </h3>
            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-1">
              Silver / Grey Bin • 100% Infinite Circular Alloys
            </p>

            <p className="mt-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Ferrous and non-ferrous metals. Maintained as a separate stream because metals have 100% infinite recyclability with huge energy savings.
            </p>

            <div className="mt-6 space-y-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Typical Items:</h4>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Aluminium beverage cans</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Tinplate food cans & steel drums</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Scrap iron, metal lids & cookware</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500">
            <strong>Rule:</strong> Empty all liquid, rinse, and push sharp lids inside.
          </div>
        </div>

      </div>

      {/* Interactive Material Segregation Directory */}
      <div className="glass-card rounded-3xl p-8 sm:p-10 border border-eco-500/20 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Material Segregation Directory
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Search or filter across all 12 trained material classes to review their exact stream, bin assignment, and disposal rules.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search material or category..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-eco-500 transition-colors"
            />
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          {['ALL', 'WET', 'DRY', 'METAL'].map((stream) => (
            <button
              key={stream}
              onClick={() => setSelectedStream(stream)}
              className={`px-4 py-2 rounded-xl transition-all ${
                selectedStream === stream
                  ? 'bg-eco-600 text-white shadow-md shadow-eco-500/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {stream === 'ALL' ? 'All Materials (12)' : `${stream} Waste Stream`}
            </button>
          ))}
        </div>

        {/* Materials Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMaterials.map((mat, i) => {
            const isWet = mat.code === 'WET';
            const isDry = mat.code === 'DRY';
            return (
              <div 
                key={i} 
                className="p-5 rounded-2xl bg-white/70 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/60 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      isWet ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' :
                      isDry ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20' :
                      'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20'
                    }`}>
                      {mat.category}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                      {mat.bin}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-3">
                    {mat.name}
                  </h4>
                  <p className="text-xs text-eco-600 dark:text-eco-400 font-semibold mt-0.5">
                    {mat.recyclable}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  <strong>Disposal:</strong> {mat.instructions}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
