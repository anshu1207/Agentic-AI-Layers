import React from 'react';
import { LayerDefinition } from '../types';

interface Props {
  layer: LayerDefinition;
  isActive: boolean;
}

const LayerDetail: React.FC<Props> = ({ layer, isActive }) => {
  return (
    <div className={`p-6 rounded-xl border transition-all duration-500 ${
      isActive 
        ? `${layer.color} shadow-lg scale-[1.02]` 
        : 'bg-slate-800/50 border-slate-700 text-slate-400 opacity-80 hover:opacity-100'
    }`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-lg ${isActive ? 'bg-white/10' : 'bg-slate-700'}`}>
          {layer.icon}
        </div>
        <h3 className="text-xl font-bold">{layer.title} Layer</h3>
      </div>
      
      <p className="mb-4 text-sm leading-relaxed">
        {layer.description}
      </p>

      <div className="mb-4">
        <h4 className="text-xs font-semibold uppercase tracking-wider mb-2 opacity-70">Core Responsibilities</h4>
        <ul className="list-disc list-inside space-y-1 text-sm">
          {layer.responsibilities.map((resp, idx) => (
            <li key={idx}>{resp}</li>
          ))}
        </ul>
      </div>

      <div className={`p-3 rounded-lg text-xs font-mono border-l-2 ${isActive ? 'bg-black/20 border-white/30' : 'bg-black/10 border-slate-600'}`}>
        <span className="font-bold block mb-1">Example:</span>
        "{layer.example}"
      </div>
    </div>
  );
};

export default LayerDetail;
