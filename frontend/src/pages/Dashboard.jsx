import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  PieChart as PieIcon, 
  TrendingUp, 
  Recycle, 
  Leaf, 
  Package, 
  Wrench, 
  RefreshCw, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight,
  Sparkles,
  Layers
} from 'lucide-react';
import axios from 'axios';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  PointElement,
  LineElement
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  PointElement,
  LineElement
);

export default function Dashboard({ setActiveTab, darkMode }) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get('/api/dashboard');
      if (res.data && res.data.success) {
        setData(res.data);
      } else {
        setError('Failed to load dashboard metrics.');
      }
    } catch (err) {
      console.error(err);
      setError('Unable to connect to Flask backend. Please verify server status.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading && !data) {
    return (
      <div className="min-h-[500px] flex flex-col items-center justify-center space-y-4">
        <RefreshCw className="w-10 h-10 text-eco-500 animate-spin" />
        <p className="text-sm font-semibold text-slate-500">Querying SQLite Database Analytics...</p>
      </div>
    );
  }

  // Fallback defaults if database has empty counts
  const totalImages = data?.total_images || 0;
  const totalRecyclable = data?.total_recyclable || 0;
  const wetCount = data?.wet_waste_count || 0;
  const dryCount = data?.dry_waste_count || 0;
  const metalCount = data?.metal_waste_count || 0;
  const recyclingPercentage = data?.recycling_percentage || 0;

  // Chart 1: Doughnut Chart (Waste Distribution)
  const doughnutData = {
    labels: ['Wet Waste (Organic)', 'Dry Waste (Recyclable)', 'Metal Waste (Alloy)'],
    datasets: [
      {
        data: [wetCount, dryCount, metalCount],
        backgroundColor: [
          '#10b981', // emerald
          '#3b82f6', // blue
          '#94a3b8'  // slate/silver
        ],
        borderColor: darkMode ? '#0f172a' : '#ffffff',
        borderWidth: 3,
        hoverOffset: 8
      }
    ]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: darkMode ? '#cbd5e1' : '#475569',
          font: { family: 'Plus Jakarta Sans', size: 12, weight: '600' },
          padding: 20
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => ` ${context.label}: ${context.raw} items`
        }
      }
    },
    cutout: '72%'
  };

  // Chart 2: Bar Chart (Material-wise breakdown)
  const materialLabels = data?.material_breakdown?.map(m => m.material) || [];
  const materialCounts = data?.material_breakdown?.map(m => m.count) || [];
  const barColors = data?.material_breakdown?.map(m => 
    m.category === 'WET' ? '#10b981' : (m.category === 'METAL' ? '#94a3b8' : '#3b82f6')
  ) || [];

  const barData = {
    labels: materialLabels.length > 0 ? materialLabels : ['Plastic bottles', 'Aluminium', 'Food waste', 'Cardboard', 'Glass'],
    datasets: [
      {
        label: 'Items Analysed',
        data: materialCounts.length > 0 ? materialCounts : [3, 2, 2, 1, 1],
        backgroundColor: barColors.length > 0 ? barColors : '#10b981',
        borderRadius: 8,
        borderSkipped: false
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => ` Total Count: ${context.raw}`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: darkMode ? '#94a3b8' : '#64748b',
          font: { family: 'Plus Jakarta Sans', size: 11, weight: '500' }
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: darkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'
        },
        ticks: {
          stepSize: 1,
          color: darkMode ? '#94a3b8' : '#64748b',
          font: { family: 'Plus Jakarta Sans', size: 11 }
        }
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-16">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-500/10 text-eco-600 dark:text-eco-400 text-xs font-bold mb-2">
            <BarChart3 className="w-4 h-4" />
            <span>Real-time SQLite Analytics Engine</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Waste Segregation Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Aggregated metrics, stream distributions, and recyclability percentages calculated from live database records.
          </p>
        </div>

        <button
          onClick={fetchDashboardData}
          disabled={loading}
          className="self-start sm:self-auto px-4 py-2.5 rounded-xl glass-card hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 flex items-center gap-2 transition-all"
        >
          <RefreshCw className={`w-4 h-4 text-eco-500 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* 6 Key Performance Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        
        {/* Total Images */}
        <div className="glass-card p-5 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[11px] font-bold uppercase tracking-wider">Total Scanned</span>
            <Layers className="w-4 h-4 text-eco-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {totalImages}
          </div>
          <div className="text-[10px] text-slate-400 font-medium">Validated items</div>
        </div>

        {/* Total Recyclable */}
        <div className="glass-card p-5 rounded-2xl border border-eco-500/30 bg-eco-500/5 space-y-2">
          <div className="flex items-center justify-between text-eco-600 dark:text-eco-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Recyclable</span>
            <Recycle className="w-4 h-4" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-eco-600 dark:text-eco-400">
            {totalRecyclable}
          </div>
          <div className="text-[10px] text-slate-400 font-medium">Circular recovery</div>
        </div>

        {/* Wet Waste Count */}
        <div className="glass-card p-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 space-y-2">
          <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Wet Waste</span>
            <Leaf className="w-4 h-4" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {wetCount}
          </div>
          <div className="text-[10px] text-slate-400 font-medium">Category 1 (Compost)</div>
        </div>

        {/* Dry Waste Count */}
        <div className="glass-card p-5 rounded-2xl border border-blue-500/30 bg-blue-500/5 space-y-2">
          <div className="flex items-center justify-between text-blue-600 dark:text-blue-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Dry Waste</span>
            <Package className="w-4 h-4" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400">
            {dryCount}
          </div>
          <div className="text-[10px] text-slate-400 font-medium">Category 2 (Dry Stream)</div>
        </div>

        {/* Metal Waste Count */}
        <div className="glass-card p-5 rounded-2xl border border-slate-400/40 bg-slate-500/5 space-y-2">
          <div className="flex items-center justify-between text-slate-700 dark:text-slate-300">
            <span className="text-[11px] font-bold uppercase tracking-wider">Metal Waste</span>
            <Wrench className="w-4 h-4" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-200">
            {metalCount}
          </div>
          <div className="text-[10px] text-slate-400 font-medium">Category 3 (Alloys)</div>
        </div>

        {/* Recycling Percentage */}
        <div className="glass-card p-5 rounded-2xl border border-purple-500/30 bg-purple-500/5 space-y-2">
          <div className="flex items-center justify-between text-purple-600 dark:text-purple-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Recycling %</span>
            <TrendingUp className="w-4 h-4" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-purple-600 dark:text-purple-400">
            {recyclingPercentage}%
          </div>
          <div className="text-[10px] text-slate-400 font-medium">Diversion efficiency</div>
        </div>

      </div>

      {/* Interactive Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Pie/Doughnut Chart: 3-Stream Waste Distribution */}
        <div className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl border border-eco-500/20 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <PieIcon className="w-4 h-4 text-eco-500" />
                <span>3-Stream Distribution</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Ratio of Wet vs Dry vs Metal Waste</p>
            </div>
            <span className="text-xs font-mono font-bold px-2 py-1 rounded-lg bg-eco-500/10 text-eco-600 dark:text-eco-400">
              Live SQLite
            </span>
          </div>

          <div className="h-64 sm:h-72 relative flex items-center justify-center">
            <Doughnut data={doughnutData} options={doughnutOptions} />
            <div className="absolute flex flex-col items-center pointer-events-none pb-8">
              <span className="text-xs font-bold text-slate-400 uppercase">Total</span>
              <span className="text-3xl font-black text-slate-900 dark:text-white">{totalImages}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-center text-xs">
            <div>
              <span className="text-[10px] text-slate-400 block">Wet Waste</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">{wetCount}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Dry Waste</span>
              <span className="font-bold text-blue-600 dark:text-blue-400">{dryCount}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Metal Waste</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">{metalCount}</span>
            </div>
          </div>
        </div>

        {/* Bar Chart: Material-wise breakdown */}
        <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl border border-eco-500/20 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-eco-500" />
                <span>Material-Wise Frequency</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Frequency count of detected materials</p>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold">
              <span className="inline-flex items-center gap-1 text-emerald-600"><span className="w-2 h-2 rounded-full bg-emerald-500"></span>Wet</span>
              <span className="inline-flex items-center gap-1 text-blue-600"><span className="w-2 h-2 rounded-full bg-blue-500"></span>Dry</span>
              <span className="inline-flex items-center gap-1 text-slate-500"><span className="w-2 h-2 rounded-full bg-slate-400"></span>Metal</span>
            </div>
          </div>

          <div className="h-64 sm:h-72">
            <Bar data={barData} options={barOptions} />
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
            <span>Data dynamically indexed from image inference logs</span>
            <button 
              onClick={() => setActiveTab('history')}
              className="text-eco-600 dark:text-eco-400 font-bold hover:underline"
            >
              Inspect Complete History →
            </button>
          </div>
        </div>

      </div>

      {/* Recent Image Analysis History Table */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-eco-500/20 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-eco-500" />
              <span>Recent Image Analysis History</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Latest waste scans logged into the database</p>
          </div>
          <button
            onClick={() => setActiveTab('history')}
            className="text-xs font-bold text-eco-600 dark:text-eco-400 hover:underline flex items-center gap-1"
          >
            <span>Full History Archive</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="pb-3 pl-2">Sample</th>
                <th className="pb-3">Detected Material</th>
                <th className="pb-3">Assigned Category</th>
                <th className="pb-3">Confidence</th>
                <th className="pb-3">Recyclability</th>
                <th className="pb-3 pr-2">Date & Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
              {data?.recent_history?.map((item) => {
                const isWet = item.category_code === 'WET';
                const isDry = item.category_code === 'DRY';
                return (
                  <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-3 pl-2">
                      <img 
                        src={item.image_url} 
                        alt={item.material_name} 
                        className="w-10 h-10 object-cover rounded-xl border border-slate-200 dark:border-slate-700"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1562077772-3ab1218634e2?w=100&q=80';
                        }}
                      />
                    </td>
                    <td className="py-3 font-bold text-slate-900 dark:text-white">
                      {item.material_name}
                    </td>
                    <td className="py-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        isWet ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' :
                        isDry ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20' :
                        'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20'
                      }`}>
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3 font-mono font-bold text-slate-700 dark:text-slate-300">
                      {item.confidence}%
                    </td>
                    <td className="py-3">
                      {item.is_recyclable ? (
                        <span className="inline-flex items-center gap-1 text-eco-600 dark:text-eco-400 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Recyclable</span>
                        </span>
                      ) : (
                        <span className="text-slate-400">Non-recyclable</span>
                      )}
                    </td>
                    <td className="py-3 pr-2 text-slate-500">
                      {item.created_at}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
