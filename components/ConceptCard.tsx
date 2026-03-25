import React from 'react';
import { VideoConcept } from '../types';
import { MapPin, Clock, Zap, Film } from 'lucide-react';

interface ConceptCardProps {
  concept: VideoConcept;
  onRemix: (concept: VideoConcept) => void;
}

const ConceptCard: React.FC<ConceptCardProps> = ({ concept, onRemix }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-yellow-500/50 transition-all duration-300 group shadow-lg shadow-black/50">
      <div className="p-6 space-y-4">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-slate-100 group-hover:text-yellow-400 transition-colors">
            {concept.title}
          </h3>
          <span className="text-xs font-mono bg-slate-800 text-slate-400 px-2 py-1 rounded border border-slate-700">
            {concept.id}
          </span>
        </div>

        <div className="space-y-2 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-cyan-400" />
            <span>{concept.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-purple-400" />
            <span>{concept.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="truncate">{concept.featureFocus}</span>
          </div>
        </div>

        <div className="mt-4 p-4 bg-slate-950 rounded-lg border border-slate-800/50">
          <div className="flex items-center gap-2 mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <Film className="w-3 h-3" />
            <span>Video Prompt Script</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap font-mono opacity-80 line-clamp-4 group-hover:line-clamp-none transition-all">
            {concept.prompt}
          </p>
        </div>
        
        <button 
          onClick={() => onRemix(concept)}
          className="w-full mt-2 py-2 bg-slate-800 hover:bg-yellow-600 hover:text-black text-slate-300 rounded font-medium text-sm transition-colors border border-slate-700 hover:border-yellow-500"
        >
          Remix this Vibe 🔧
        </button>
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-cyan-500 via-yellow-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
};

export default ConceptCard;
