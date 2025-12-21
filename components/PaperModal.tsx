
import React from 'react';
import { WhitePaper } from '../types';

interface Props {
  paper: WhitePaper;
  onClose: () => void;
}

const PaperModal: React.FC<Props> = ({ paper, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Body */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-700 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 fade-in duration-300">
        {/* Header */}
        <div className="p-8 md:p-12 border-b border-slate-800 flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{paper.impactIcon}</span>
              <span className="text-xs font-mono text-blue-500 uppercase tracking-[0.2em]">Detailed Methodology</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">{paper.title}</h2>
            <p className="text-blue-400 font-medium mt-2">{paper.subtitle}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-3 bg-slate-800 hover:bg-slate-700 text-white rounded-full transition-all hover:rotate-90"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 space-y-12">
          {/* Executive Summary */}
          <section>
            <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-6 border-b border-slate-800 pb-2 inline-block">Impact Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                {paper.summary.map((s, i) => (
                  <p key={i} className="text-slate-300 leading-relaxed italic border-l-2 border-blue-500/30 pl-4">{s}</p>
                ))}
              </div>
              <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700/50">
                <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  Verified Outcomes
                </h4>
                <div className="space-y-3">
                  {paper.keyOutcomes.map((k, i) => (
                    <div key={i} className="text-sm font-bold text-white flex items-center justify-between p-3 bg-slate-900/50 rounded-xl border border-slate-800">
                      <span>{k.split(' ').slice(1).join(' ')}</span>
                      <span className="text-blue-500">{k.split(' ')[0]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Methodology Steps */}
          <section>
            <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-8 border-b border-slate-800 pb-2 inline-block">The Architecture</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {paper.methodology.map((m, i) => (
                <div key={i} className="group p-6 bg-slate-950 border border-slate-800 rounded-2xl hover:border-blue-500/50 transition-all hover:-translate-y-1">
                  <div className="text-blue-500 font-mono text-xs mb-3">0{i + 1} / 04</div>
                  <h4 className="text-white font-bold mb-3 group-hover:text-blue-400 transition-colors">{m.step}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">{m.details}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer Actions */}
        <div className="p-8 bg-slate-950 border-t border-slate-800 flex justify-center">
           <p className="text-slate-500 text-xs font-mono italic">Aaron Wood • Professional Research Repository 2025</p>
        </div>
      </div>
    </div>
  );
};

export default PaperModal;
