import React from 'react';
import { APP_FEATURES, PRODUCTION_STYLES, TOP_LOCATIONS } from '../data';

const FeatureReference: React.FC = () => {
  return (
    <div className="space-y-8 p-4">
      <section>
        <h3 className="text-lg font-bold text-yellow-500 mb-4 font-mono tracking-wider">/// STUDIO PROTOCOLS</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {APP_FEATURES.map((feat, idx) => (
            <div key={idx} className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
              <h4 className="text-sm font-bold text-slate-300 mb-3 uppercase border-b border-slate-800 pb-2">{feat.category}</h4>
              <div className="flex flex-wrap gap-2">
                {feat.items.map((item, i) => (
                  <span key={i} className="text-xs font-mono bg-slate-950 text-slate-400 px-2 py-1 rounded border border-slate-800">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-lg font-bold text-cyan-500 mb-4 font-mono tracking-wider">/// PRODUCTION PRESETS</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {PRODUCTION_STYLES.map((style, idx) => (
            <div key={idx} className="group bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/30 rounded p-3 transition-all cursor-default">
              <div className="text-xs font-bold text-slate-200 group-hover:text-cyan-400">{style.name}</div>
              <div className="text-[10px] text-slate-500 mt-1">{style.description}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-lg font-bold text-purple-500 mb-4 font-mono tracking-wider">/// APPROVED LOCATIONS</h3>
        <div className="flex flex-wrap gap-2">
          {TOP_LOCATIONS.map((loc, idx) => (
            <span key={idx} className="text-xs font-mono text-purple-200/70 bg-purple-900/10 border border-purple-500/20 px-2 py-1 rounded hover:bg-purple-500/20 transition-colors cursor-default">
              {idx + 1}. {loc}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FeatureReference;
