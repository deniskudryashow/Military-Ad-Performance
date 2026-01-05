
import React, { useState, useEffect, useMemo } from 'react';
import { 
  BarChart3, 
  Layers, 
  Map, 
  TrendingUp, 
  RefreshCw, 
  AlertCircle,
  ChevronRight,
  Target,
  MousePointer2,
  Eye
} from 'lucide-react';
import { TabType, DashboardState } from './types';
import { fetchAllDashboardData } from './services/sheetService';

// Import Components
import StatCard from './components/StatCard';
import DailyView from './components/DailyView';
import CreativesView from './components/CreativesView';
import SourcesView from './components/SourcesView';

const App: React.FC = () => {
  const [state, setState] = useState<DashboardState>({
    daily: [],
    creatives: [],
    sources: [],
    loading: true,
    error: null
  });
  const [activeTab, setActiveTab] = useState<TabType>(TabType.Daily);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const loadData = async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const data = await fetchAllDashboardData();
      setState({
        ...data,
        loading: false,
        error: null
      });
    } catch (err: any) {
      setState(prev => ({ ...prev, loading: false, error: err.message || 'Failed to load data' }));
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const totals = useMemo(() => {
    if (!state.daily.length) return { imps: 0, clicks: 0, ctr: 0 };
    const imps = state.daily.reduce((acc, d) => acc + (d.TotalImpressions || 0), 0);
    const clicks = state.daily.reduce((acc, d) => acc + (d.TotalClicks || 0), 0);
    return {
      imps,
      clicks,
      ctr: imps > 0 ? (clicks / imps) * 100 : 0
    };
  }, [state.daily]);

  const navigation = [
    { name: TabType.Daily, icon: TrendingUp },
    { name: TabType.Creatives, icon: Layers },
    { name: TabType.Sources, icon: Map },
  ];

  if (state.loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium tracking-tight">Syncing Campaign Data...</p>
        </div>
      </div>
    );
  }

  if (state.error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full border border-rose-100 text-center">
          <div className="bg-rose-100 text-rose-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Connection Failed</h2>
          <p className="text-slate-500 mb-6">{state.error}</p>
          <button onClick={loadData} className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition-colors">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} fixed inset-y-0 left-0 z-50 transition-all duration-300 bg-white border-r border-slate-200 hidden md:flex flex-col`}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center space-x-3 overflow-hidden">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <BarChart3 className="text-white w-5 h-5" />
            </div>
            {sidebarOpen && <span className="font-bold text-slate-900 text-lg tracking-tighter">PerfDash</span>}
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-2 py-4">
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name as TabType)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.name ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50'
              } ${!sidebarOpen && 'justify-center'}`}
            >
              <item.icon className="w-5 h-5" />
              {sidebarOpen && <span className="font-medium">{item.name}</span>}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-100">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="w-full p-3 rounded-xl hover:bg-slate-50 text-slate-400 flex items-center justify-center transition-transform">
            <ChevronRight className={`w-5 h-5 ${sidebarOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </aside>

      <main className={`flex-1 ${sidebarOpen ? 'md:ml-64' : 'md:ml-20'} transition-all duration-300 p-4 md:p-8 lg:p-12`}>
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{activeTab} Performance</h1>
            <p className="text-slate-500 text-sm mt-1">Unified view for all project data.</p>
          </div>
          <button onClick={loadData} className="p-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
            <RefreshCw className="w-5 h-5" />
          </button>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatCard label="Total Impressions" value={totals.imps.toLocaleString()} icon={<Eye className="w-5 h-5" />} />
          <StatCard label="Total Clicks" value={totals.clicks.toLocaleString()} icon={<MousePointer2 className="w-5 h-5" />} />
          <StatCard label="Global CTR" value={`${totals.ctr.toFixed(2)}%`} trend={totals.ctr > 1 ? 'up' : 'neutral'} icon={<Target className="w-5 h-5" />} />
        </section>

        <section className="animate-in fade-in duration-700">
          {activeTab === TabType.Daily && <DailyView data={state.daily} />}
          {activeTab === TabType.Creatives && <CreativesView data={state.creatives} />}
          {activeTab === TabType.Sources && <SourcesView data={state.sources} />}
        </section>
      </main>
    </div>
  );
};

export default App;
