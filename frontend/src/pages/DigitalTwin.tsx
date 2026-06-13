import React, { useState } from 'react';
import { Activity, Brain, Maximize2, Play, SlidersHorizontal, Layers, MapPin } from 'lucide-react';

const DigitalTwin = () => {
  const [activeTab, setActiveTab] = useState<'structural' | 'functional'>('structural');
  
  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col h-[calc(100vh-4rem)] animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Brain Digital Twin</h1>
          <p className="text-slate-500">Interactive 3D representation and longitudinal atrophy tracking.</p>
        </div>
        <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
          <button 
            onClick={() => setActiveTab('structural')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'structural' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Structural MRI
          </button>
          <button 
            onClick={() => setActiveTab('functional')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'functional' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Functional Connectivity
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0">
        {/* Main 3D Viewer Area */}
        <div className="lg:col-span-3 bg-slate-900 rounded-xl flex flex-col overflow-hidden shadow-lg border border-slate-800 relative">
          {/* Controls Overlay */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
            <button className="p-2 bg-slate-800/80 hover:bg-slate-700 text-slate-300 rounded-lg backdrop-blur transition-colors">
              <Layers className="w-5 h-5" />
            </button>
            <button className="p-2 bg-slate-800/80 hover:bg-slate-700 text-slate-300 rounded-lg backdrop-blur transition-colors">
              <MapPin className="w-5 h-5" />
            </button>
            <button className="p-2 bg-slate-800/80 hover:bg-slate-700 text-slate-300 rounded-lg backdrop-blur transition-colors">
              <Maximize2 className="w-5 h-5" />
            </button>
          </div>

          <div className="absolute top-4 left-4 z-10">
             <div className="bg-slate-800/80 backdrop-blur border border-slate-700 text-slate-200 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
               Twin Sync: Real-time
             </div>
          </div>

          {/* Placeholder for actual 3D Canvas (Three.js/VTK) */}
          <div className="flex-1 relative flex items-center justify-center bg-gradient-to-b from-slate-900 to-slate-950">
             {/* Abstract representation of a brain scan */}
             <div className="w-64 h-80 border border-indigo-500/30 rounded-[100px] flex items-center justify-center relative overflow-hidden shadow-[0_0_50px_rgba(99,102,241,0.1)]">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="w-48 h-64 border border-indigo-500/50 rounded-[80px] shadow-[0_0_30px_rgba(99,102,241,0.2)] flex items-center justify-center relative">
                   <div className="absolute w-3 h-3 bg-rose-500 rounded-full shadow-[0_0_10px_rgba(244,63,94,0.8)] top-20 right-10 animate-pulse"></div>
                   <div className="absolute w-2 h-2 bg-rose-400 rounded-full shadow-[0_0_10px_rgba(244,63,94,0.8)] bottom-24 left-16"></div>
                   <Brain className="w-24 h-24 text-indigo-400/50" />
                </div>
             </div>
          </div>

          {/* Timeline slider */}
          <div className="bg-slate-900 border-t border-slate-800 p-4">
            <div className="flex items-center gap-4 text-slate-400 text-sm">
              <button className="p-2 hover:bg-slate-800 rounded-full text-indigo-400 transition-colors">
                <Play className="w-5 h-5 fill-current" />
              </button>
              <span className="font-mono">Baseline</span>
              <div className="flex-1 relative">
                <div className="h-1 bg-slate-700 rounded-full w-full"></div>
                <div className="absolute h-1 bg-indigo-500 rounded-full w-1/3 top-0 left-0"></div>
                <div className="absolute w-3 h-3 bg-white rounded-full top-1/2 -translate-y-1/2 shadow flex items-center justify-center" style={{ left: '33%' }}>
                  <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                </div>
              </div>
              <span className="font-mono">Year 5 Forecast</span>
            </div>
          </div>
        </div>

        {/* Sidebar Analytics */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-slate-800">Regional Analysis</h3>
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
          </div>

          <div className="space-y-6">
            {[
              { region: "Hippocampus", atrophy: 12, status: "Critical", color: "bg-rose-500" },
              { region: "Entorhinal Cortex", atrophy: 8, status: "Warning", color: "bg-amber-500" },
              { region: "Temporal Lobe", atrophy: 4, status: "Normal", color: "bg-emerald-500" },
              { region: "Parietal Cortex", atrophy: 2, status: "Normal", color: "bg-emerald-500" },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <div className="text-sm font-medium text-slate-700">{item.region}</div>
                    <div className="text-xs text-slate-500">{item.status} Atrophy</div>
                  </div>
                  <div className="text-sm font-bold text-slate-800">-{item.atrophy}%</div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                  <div className={`${item.color} h-full rounded-full`} style={{ width: `${item.atrophy * 5}%` }}></div>
                </div>
              </div>
            ))}
          </div>

          <hr className="my-6 border-slate-100" />

          <div>
            <h3 className="font-semibold text-slate-800 mb-4">Network Connectivity</h3>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-100 text-center">
              <Activity className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-slate-800 mb-1">-18%</div>
              <div className="text-xs text-slate-500">Default Mode Network (DMN) integrity compared to baseline age-matched cohort.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalTwin;
