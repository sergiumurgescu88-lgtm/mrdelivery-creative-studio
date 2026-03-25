import React, { useState } from 'react';
import { LayoutGrid, Bot, Database, Camera, Image as ImageIcon } from 'lucide-react';
import ConceptCard from './components/ConceptCard';
import VibeGenerator from './components/VibeGenerator';
import FeatureReference from './components/FeatureReference';
import PrototypeLab from './components/PrototypeLab';
import { INITIAL_CONCEPTS } from './data';
import { VideoConcept, ViewState } from './types';

function App() {
  const [view, setView] = useState<ViewState>(ViewState.PROTOTYPE);
  const [remixTarget, setRemixTarget] = useState<string | undefined>(undefined);

  const handleRemix = (concept: VideoConcept) => {
    setRemixTarget(concept.prompt);
    setView(ViewState.GENERATOR);
  };

  const handleClearRemix = () => {
    setRemixTarget(undefined);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-yellow-500/30 selection:text-yellow-200">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setView(ViewState.PROTOTYPE)}>
            <div className="relative">
              <Camera className="w-8 h-8 text-yellow-500" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-slate-950 animate-pulse" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight tracking-tight text-slate-100 group-hover:text-yellow-400 transition-colors">
                MrDelivery
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">Creative Studio</p>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 overflow-x-auto">
             <button
              onClick={() => setView(ViewState.PROTOTYPE)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                view === ViewState.PROTOTYPE
                  ? 'bg-slate-800 text-pink-400 shadow-lg' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span className="hidden md:inline">Studio</span>
            </button>
            <button
              onClick={() => setView(ViewState.LIBRARY)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                view === ViewState.LIBRARY 
                  ? 'bg-slate-800 text-yellow-400 shadow-lg' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="hidden md:inline">Library</span>
            </button>
            <button
              onClick={() => setView(ViewState.GENERATOR)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                view === ViewState.GENERATOR 
                  ? 'bg-slate-800 text-cyan-400 shadow-lg' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Bot className="w-4 h-4" />
              <span className="hidden md:inline">Vibe Coder</span>
            </button>
            <button
              onClick={() => setView(ViewState.FEATURES)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                view === ViewState.FEATURES 
                  ? 'bg-slate-800 text-purple-400 shadow-lg' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Database className="w-4 h-4" />
              <span className="hidden md:inline">Specs</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
        {view === ViewState.LIBRARY && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-800 pb-6">
              <div>
                <h2 className="text-3xl font-bold text-slate-100 mb-2">Viral Concepts Database</h2>
                <p className="text-slate-400 max-w-2xl">
                  Curated selection of high-performance marketing prompts. 
                  Optimized for the Nano Banana Pro aesthetic (8-16s).
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-slate-500 bg-slate-900 px-3 py-1.5 rounded border border-slate-800">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                DATABASE ONLINE • {INITIAL_CONCEPTS.length} RECORDS
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {INITIAL_CONCEPTS.map((concept) => (
                <ConceptCard key={concept.id} concept={concept} onRemix={handleRemix} />
              ))}
            </div>
            
            <div className="mt-12 p-8 bg-slate-900/50 rounded-2xl border border-dashed border-slate-800 text-center">
              <p className="text-slate-400 mb-4">Want more concepts?</p>
              <button 
                onClick={() => setView(ViewState.GENERATOR)}
                className="px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(234,179,8,0.2)] hover:shadow-[0_0_30px_rgba(234,179,8,0.4)]"
              >
                Ask the Vibe Coder
              </button>
            </div>
          </div>
        )}

        {view === ViewState.GENERATOR && (
          <div className="max-w-4xl mx-auto animate-in fade-in zoom-in-95 duration-300">
            <VibeGenerator initialPrompt={remixTarget} onClearInitial={handleClearRemix} />
          </div>
        )}

        {view === ViewState.PROTOTYPE && (
          <PrototypeLab />
        )}

        {view === ViewState.FEATURES && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <header className="border-b border-slate-800 pb-6 mb-6">
              <h2 className="text-3xl font-bold text-slate-100 mb-2">Technical Specifications</h2>
              <p className="text-slate-400">
                MrDelivery.AIStudio feature matrix and protocol reference.
              </p>
            </header>
            <FeatureReference />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;