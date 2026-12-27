import React, { useState, useEffect } from 'react';
import { 
  History as HistoryIcon, 
  Search, 
  Filter, 
  Trash2, 
  Download, 
  CheckCircle2, 
  AlertTriangle, 
  ExternalLink, 
  Layers, 
  Recycle, 
  RefreshCw, 
  X, 
  Calendar, 
  Clock, 
  FileText,
  LayoutGrid,
  List
} from 'lucide-react';
import axios from 'axios';

export default function History({ setActiveTab }) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ALL');
  const [recyclable, setRecyclable] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
  const [selectedItem, setSelectedItem] = useState(null); // Modal detail view
  const [actionMessage, setActionMessage] = useState(null);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/history', {
        params: {
          search: search || undefined,
          category: category !== 'ALL' ? category : undefined,
          recyclable: recyclable !== 'all' ? recyclable : undefined,
          limit: 100
        }
      });
      if (res.data && res.data.success) {
        setItems(res.data.items || []);
        setTotal(res.data.total || 0);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [category, recyclable]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchHistory();
  };

  const handleDeleteItem = async (id, e) => {
    e?.stopPropagation();
    if (!window.confirm(`Are you sure you want to delete analysis record #${id}?`)) return;

    try {
      await axios.delete(`/api/history/${id}`);
      setActionMessage(`Record #${id} successfully deleted.`);
      setTimeout(() => setActionMessage(null), 3000);
      if (selectedItem?.id === id) setSelectedItem(null);
      fetchHistory();
    } catch (err) {
      console.error(err);
      alert('Failed to delete item.');
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm('Are you sure you want to clear all history records from the database?')) return;

    try {
      await axios.delete('/api/history');
      setActionMessage('All history records cleared.');
      setTimeout(() => setActionMessage(null), 3000);
      setSelectedItem(null);
      fetchHistory();
    } catch (err) {
      console.error(err);
      alert('Failed to clear history.');
    }
  };

  // Export to CSV
  const handleExportCSV = () => {
    if (items.length === 0) return;
    const headers = ['ID', 'Material Name', 'Category', 'Confidence %', 'Recyclable', 'Date Logged'];
    const rows = items.map(it => [
      it.id,
      `"${it.material_name}"`,
      `"${it.category}"`,
      it.confidence,
      it.is_recyclable ? 'Yes' : 'No',
      `"${it.created_at}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `smart_waste_analysis_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 pb-16">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-500/10 text-eco-600 dark:text-eco-400 text-xs font-bold mb-2">
            <HistoryIcon className="w-4 h-4" />
            <span>SQLite Database Archive</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Waste Analysis History
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Complete historical audit trail of all classified waste items, assigned categories, and circular recycling parameters.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleExportCSV}
            disabled={items.length === 0}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-2 transition-colors disabled:opacity-50"
          >
            <Download className="w-4 h-4 text-eco-500" />
            <span>Export CSV Report</span>
          </button>

          <button
            onClick={handleClearAll}
            disabled={items.length === 0}
            className="px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-bold flex items-center gap-2 transition-colors disabled:opacity-50 border border-rose-500/20"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear History</span>
          </button>
        </div>
      </div>

      {/* Action Notification Banner */}
      {actionMessage && (
        <div className="p-4 rounded-2xl bg-eco-500/10 border border-eco-500/30 text-eco-700 dark:text-eco-300 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{actionMessage}</span>
        </div>
      )}

      {/* Search & Filter Controls Bar */}
      <div className="glass-card p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search material or file name..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-eco-500"
          />
        </form>

        {/* Filters Group */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          
          {/* Category Filter */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-semibold">Category:</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-none focus:border-eco-500"
            >
              <option value="ALL">All Categories</option>
              <option value="WET">Category 1: Wet Waste</option>
              <option value="DRY">Category 2: Dry Waste</option>
              <option value="METAL">Category 3: Metal Waste</option>
            </select>
          </div>

          {/* Recyclability Filter */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-semibold">Recyclable:</span>
            <select
              value={recyclable}
              onChange={(e) => setRecyclable(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-none focus:border-eco-500"
            >
              <option value="all">All Status</option>
              <option value="true">Recyclable Only</option>
              <option value="false">Non-Recyclable</option>
            </select>
          </div>

          {/* Grid / Table Toggle */}
          <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 ml-auto">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-white dark:bg-slate-700 text-eco-500 shadow-sm' : 'text-slate-400 hover:text-slate-600'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'table' ? 'bg-white dark:bg-slate-700 text-eco-500 shadow-sm' : 'text-slate-400 hover:text-slate-600'
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="min-h-[300px] flex flex-col items-center justify-center space-y-3">
          <RefreshCw className="w-8 h-8 text-eco-500 animate-spin" />
          <p className="text-xs text-slate-500 font-semibold">Loading analysis records...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="glass-card p-12 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-4">
          <HistoryIcon className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">
            No Analysis Records Found
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            No items matched your search and filter criteria. You can run new AI classifications in the AI Detector.
          </p>
          <button
            onClick={() => setActiveTab('detector')}
            className="px-6 py-2.5 rounded-xl bg-eco-600 hover:bg-eco-500 text-white text-xs font-bold transition-all shadow-md shadow-eco-500/20"
          >
            Scan Waste Image Now
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => {
            const isWet = item.category_code === 'WET';
            const isDry = item.category_code === 'DRY';
            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="glass-card glass-card-hover rounded-3xl overflow-hidden border border-slate-200/60 dark:border-slate-800 cursor-pointer flex flex-col justify-between group"
              >
                {/* Thumbnail Header */}
                <div className="relative h-48 bg-black/10 overflow-hidden">
                  <img
                    src={item.image_url}
                    alt={item.material_name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1562077772-3ab1218634e2?w=400&q=80';
                    }}
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md backdrop-blur-md border ${
                      isWet ? 'bg-emerald-500/90 text-white border-emerald-400' :
                      isDry ? 'bg-blue-500/90 text-white border-blue-400' :
                      'bg-slate-700/90 text-white border-slate-600'
                    }`}>
                      {item.category}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="text-[10px] font-mono font-bold px-2 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white shadow-md">
                      {item.confidence}% Match
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 space-y-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                      Record #{item.id}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5 line-clamp-1">
                      {item.material_name}
                    </h3>
                    <p className="text-xs text-eco-600 dark:text-eco-400 font-semibold mt-0.5">
                      {item.recyclability_type || (item.is_recyclable ? 'Recyclable' : 'Special Handling')}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{item.created_at}</span>
                    </span>

                    <button
                      onClick={(e) => handleDeleteItem(item.id, e)}
                      title="Delete Record"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="glass-card rounded-3xl overflow-hidden border border-slate-200/60 dark:border-slate-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-4 pl-6">ID & Image</th>
                  <th className="py-4">Detected Material</th>
                  <th className="py-4">Stream / Category</th>
                  <th className="py-4">Confidence</th>
                  <th className="py-4">Recyclability</th>
                  <th className="py-4">Date Logged</th>
                  <th className="py-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                {items.map((item) => {
                  const isWet = item.category_code === 'WET';
                  const isDry = item.category_code === 'DRY';
                  return (
                    <tr 
                      key={item.id} 
                      onClick={() => setSelectedItem(item)}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 pl-6 flex items-center gap-3">
                        <span className="font-mono text-slate-400">#{item.id}</span>
                        <img 
                          src={item.image_url} 
                          alt={item.material_name} 
                          className="w-10 h-10 object-cover rounded-xl border border-slate-200 dark:border-slate-700"
                        />
                      </td>
                      <td className="py-3.5 font-bold text-slate-900 dark:text-white">
                        {item.material_name}
                      </td>
                      <td className="py-3.5">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                          isWet ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' :
                          isDry ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20' :
                          'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20'
                        }`}>
                          {item.category}
                        </span>
                      </td>
                      <td className="py-3.5 font-mono font-bold text-slate-700 dark:text-slate-300">
                        {item.confidence}%
                      </td>
                      <td className="py-3.5">
                        {item.is_recyclable ? (
                          <span className="inline-flex items-center gap-1 text-eco-600 dark:text-eco-400 font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Recyclable</span>
                          </span>
                        ) : (
                          <span className="text-slate-400">Non-recyclable</span>
                        )}
                      </td>
                      <td className="py-3.5 text-slate-500">
                        {item.created_at}
                      </td>
                      <td className="py-3.5 pr-6 text-right">
                        <button
                          onClick={(e) => handleDeleteItem(item.id, e)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Item Detail Inspection Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="glass-card max-w-2xl w-full rounded-3xl overflow-hidden border border-eco-500/30 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto bg-white dark:bg-charcoal-900 p-6 sm:p-8">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-slate-400 uppercase">
                  Analysis Record #{selectedItem.id} • {selectedItem.created_at}
                </span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                  {selectedItem.material_name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image & Category Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="h-44 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-black/5">
                <img 
                  src={selectedItem.image_url} 
                  alt={selectedItem.material_name} 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Assigned Stream</span>
                  <div className="text-sm font-black text-slate-900 dark:text-white">
                    {selectedItem.category}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Model Confidence</span>
                  <div className="text-sm font-mono font-bold text-eco-600 dark:text-eco-400">
                    {selectedItem.confidence}% High Match
                  </div>
                </div>
              </div>
            </div>

            {/* Recycling Possibilities */}
            {selectedItem.recycling_possibilities?.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Recycling Possibilities:
                </h4>
                <div className="space-y-2">
                  {selectedItem.recycling_possibilities.map((pos, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-700 dark:text-slate-300">
                      <Recycle className="w-4 h-4 text-eco-500 shrink-0 mt-0.5" />
                      <span>{pos}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Disposal Instructions */}
            {selectedItem.disposal_instructions?.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Disposal Guidelines:
                </h4>
                <div className="space-y-2">
                  {selectedItem.disposal_instructions.map((inst, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-eco-500 shrink-0 mt-0.5" />
                      <span>{inst}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Eco Impact */}
            {(selectedItem.carbon_reduction || selectedItem.degradation_time) && (
              <div className="p-4 rounded-2xl bg-eco-500/10 border border-eco-500/20 text-xs text-slate-700 dark:text-slate-300 space-y-2">
                {selectedItem.carbon_reduction && (
                  <div>
                    <strong className="text-eco-700 dark:text-eco-400">Carbon Reduction: </strong>
                    {selectedItem.carbon_reduction}
                  </div>
                )}
                {selectedItem.degradation_time && (
                  <div>
                    <strong className="text-blue-700 dark:text-blue-400">Degradation Timeline: </strong>
                    {selectedItem.degradation_time}
                  </div>
                )}
              </div>
            )}

            {/* Modal Footer */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <button
                onClick={(e) => handleDeleteItem(selectedItem.id, e)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-500/10 transition-colors"
              >
                Delete This Record
              </button>

              <button
                onClick={() => setSelectedItem(null)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold transition-opacity hover:opacity-90"
              >
                Close Details
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
