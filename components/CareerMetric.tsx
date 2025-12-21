
import React from 'react';
import { CareerWin } from '../types';

interface Props {
  win: CareerWin;
}

const CareerMetric: React.FC<Props> = ({ win }) => {
  return (
    <div className="group relative p-8 bg-slate-900/50 border border-slate-800 rounded-3xl hover:border-blue-500/50 transition-all duration-300">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
        <svg className="w-12 h-12 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2z" />
        </svg>
      </div>
      <div className="text-4xl md:text-5xl font-bold text-white mb-2 mono">
        {win.metric}
      </div>
      <div className="text-blue-400 font-semibold mb-3 uppercase tracking-wider text-sm">
        {win.description}
      </div>
      <p className="text-slate-400 text-sm leading-relaxed">
        {win.context}
      </p>
    </div>
  );
};

export default CareerMetric;
