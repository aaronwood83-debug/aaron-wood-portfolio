
import React from 'react';
import { WhitePaper } from '../types';

interface Props {
  paper: WhitePaper;
  onExplore: (paper: WhitePaper) => void;
  onAskAI: (paper: WhitePaper) => void;
}

const PaperCard: React.FC<Props> = ({ paper, onExplore, onAskAI }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-blue-900/10 transition-all group flex flex-col h-full">
      <div className="p-8 flex-1">
        <div className="flex items-start justify-between mb-6">
          <div className="p-3 bg-blue-600/10 rounded-2xl text-blue-400">
            <span className="text-2xl">{paper.impactIcon}</span>
          </div>
          <span className="text-xs font-mono text-slate-500 group-hover:text-blue-400 transition-colors uppercase tracking-widest">Case Study</span>
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
          {paper.title}
        </h3>
        <p className="text-blue-400 font-medium mb-6 text-sm">
          {paper.subtitle}
        </p>

        <div className="space-y-4 mb-8">
          <ul className="space-y-3">
            {paper.summary.slice(0, 2).map((s, i) => (
              <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                <span className="text-blue-500 mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"></span>
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-6 border-t border-slate-800">
          <div className="flex flex-wrap gap-2">
            {paper.keyOutcomes.map((outcome, i) => (
              <div key={i} className="text-[10px] text-white font-medium bg-slate-800/50 px-2 py-1 rounded border border-slate-700/50 uppercase tracking-tighter">
                {outcome}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="p-6 pt-0 flex gap-3">
        <button 
          onClick={() => onExplore(paper)}
          className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all active:scale-95"
        >
          Explore Methodology
        </button>
        <button 
          onClick={() => onAskAI(paper)}
          className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-all active:scale-95 border border-slate-700"
          title="Ask Aaron's AI about this paper"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        </button>
      </div>
    </div>
  );
};

export default PaperCard;
