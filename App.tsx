
import React, { useState, useEffect, useRef } from 'react';
import { CAREER_WINS, COMPETENCIES, WHITE_PAPERS, EXPERIENCES, AARON_HEADSHOT } from './constants';
import CareerMetric from './components/CareerMetric';
import PaperCard from './components/PaperCard';
import DigitalTwin from './components/DigitalTwin';
import PaperModal from './components/PaperModal';
import { WhitePaper } from './types';

const App: React.FC = () => {
  const [selectedPaper, setSelectedPaper] = useState<WhitePaper | null>(null);
  const [aiPrompt, setAiPrompt] = useState<string | null>(null);
  const [headshot, setHeadshot] = useState<string>(AARON_HEADSHOT);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load custom headshot from localStorage on mount
  useEffect(() => {
    const savedHeadshot = localStorage.getItem('aaron_headshot_custom');
    if (savedHeadshot) {
      setHeadshot(savedHeadshot);
    }
  }, []);

  const handleAskAI = (paper: WhitePaper) => {
    setAiPrompt(`Can you tell me more about Aaron's white paper titled "${paper.title}"? I'm specifically interested in the methodology and the outcomes he achieved.`);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setHeadshot(base64String);
        localStorage.setItem('aaron_headshot_custom', base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen relative selection:bg-blue-500/30">
      {/* Hidden file input for photo upload */}
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handleFileChange}
      />

      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2 opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-900/10 blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2 opacity-50"></div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => scrollToSection('about')}>
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-slate-950 text-xl italic shadow-lg transition-all group-hover:scale-110 active:scale-90">
              AW
            </div>
          </div>
          
          <div className="flex items-center gap-6 md:gap-10 text-sm font-medium">
            <button onClick={() => scrollToSection('about')} className="text-slate-400 hover:text-white transition-colors">About</button>
            <button onClick={() => scrollToSection('case-studies')} className="text-slate-400 hover:text-white transition-colors">Research</button>
            <button onClick={() => scrollToSection('experience')} className="text-slate-400 hover:text-white transition-colors">Experience</button>
            <button onClick={() => scrollToSection('contact')} className="hidden sm:block px-6 py-2.5 bg-blue-600 text-white rounded-full font-bold text-xs uppercase tracking-wider hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/20 active:scale-95">Get in Touch</button>
          </div>
        </div>
      </nav>

      <div className="relative">
        {/* Sticky Header Name Section */}
        <div className="sticky top-[80px] z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-900 shadow-sm overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 py-8 md:py-12">
            <h1 className="text-5xl md:text-9xl font-black text-white tracking-tighter select-none leading-none">
              Aaron Wood
            </h1>
          </div>
        </div>

        <header id="about" className="max-w-7xl mx-auto px-6 pb-24 md:pb-32 scroll-mt-48">
          <div className="flex flex-col lg:flex-row gap-12 md:gap-20 items-center lg:items-start pt-12">
            
            {/* Executive Circular Headshot */}
            <div className="relative group shrink-0 mx-auto lg:mx-0">
              {/* Complex Glow Ring */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600 via-transparent to-emerald-400 rounded-full blur-2xl opacity-10 group-hover:opacity-30 transition duration-1000"></div>
              
              {/* Photo Frame */}
              <button 
                onClick={handlePhotoClick}
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 bg-slate-800 border border-slate-700 shadow-2xl shadow-blue-900/20 overflow-hidden cursor-pointer group/photo"
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 relative">
                  <img 
                    src={headshot} 
                    alt="Aaron Wood" 
                    className="w-full h-full object-cover scale-110 group-hover:scale-105 transition-transform duration-1000 ease-in-out"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `https://ui-avatars.com/api/?name=Aaron+Wood&background=020617&color=3b82f6&size=512&bold=true`;
                    }}
                  />
                  {/* Subtle glass overlay on bottom of photo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-60"></div>
                  
                  {/* Upload Overlay */}
                  <div className="absolute inset-0 bg-blue-600/40 opacity-0 group-hover/photo:opacity-100 flex flex-col items-center justify-center transition-opacity backdrop-blur-[2px]">
                    <svg className="w-10 h-10 text-white mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-white text-xs font-bold uppercase tracking-wider">Update Photo</span>
                  </div>
                </div>
              </button>

              {/* Status Indicator */}
              <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 w-7 h-7 bg-emerald-500 rounded-full border-4 border-slate-950 shadow-xl flex items-center justify-center pointer-events-none">
                <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-8 uppercase tracking-[0.2em] mx-auto lg:mx-0">
                <span className="flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Strategic Growth Executive
              </div>
              
              <h2 className="text-4xl md:text-7xl font-bold text-white mb-10 tracking-tighter leading-[1.05]">
                Architecting <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 italic">High-Performance</span> Marketing Engines.
              </h2>
              
              <p className="text-xl md:text-3xl text-slate-400 leading-relaxed mb-12 max-w-3xl font-light">
                Leveraging predictive analytics and lifecycle automation to transform fragmented operations into unified revenue-generating systems.
              </p>
              
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                {COMPETENCIES.map((skill, i) => (
                  <span key={i} className="px-5 py-2.5 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 text-xs md:text-sm font-semibold hover:border-blue-500/40 hover:text-white hover:bg-slate-800 transition-all duration-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </header>
      </div>

      {/* Career Wins Section */}
      <section className="bg-slate-900/30 py-40 border-y border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-20">
            <h3 className="text-sm font-mono text-blue-500 uppercase tracking-[0.3em] mb-4">The Impact</h3>
            <p className="text-4xl md:text-5xl font-bold text-white tracking-tight">Quantifiable Results at Scale.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CAREER_WINS.map((win, i) => (
              <CareerMetric key={i} win={win} />
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="case-studies" className="max-w-7xl mx-auto px-6 py-40 scroll-mt-48">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h3 className="text-sm font-mono text-emerald-500 uppercase tracking-[0.3em] mb-4">Intellectual Capital</h3>
            <p className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">Technical Research & Strategic Methodologies</p>
          </div>
          <p className="text-slate-400 max-w-sm text-base leading-relaxed font-light">
            Evidence-based frameworks developed to solve complex operational bottlenecks through AI and automation.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {WHITE_PAPERS.map((paper, i) => (
            <PaperCard 
              key={i} 
              paper={paper} 
              onExplore={(p) => setSelectedPaper(p)}
              onAskAI={handleAskAI}
            />
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section id="experience" className="bg-white text-slate-950 py-40 scroll-mt-48 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-24 text-center">
            <h3 className="text-xs font-mono text-blue-600 uppercase tracking-[0.4em] mb-4">Trajectory</h3>
            <p className="text-5xl font-black tracking-tighter">Professional Journey</p>
          </div>
          
          <div className="max-w-5xl mx-auto space-y-24">
            {EXPERIENCES.map((exp, i) => (
              <div key={i} className="group relative pl-10 md:pl-0">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-100 md:hidden"></div>
                <div className="absolute left-[-5px] top-3 w-2.5 h-2.5 rounded-full bg-blue-600 md:hidden"></div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  <div className="md:col-span-4 md:text-right pt-2">
                    <p className="text-sm font-mono text-slate-400 mb-1">{exp.period}</p>
                    <p className="text-xs font-black uppercase tracking-widest text-blue-600">{exp.location}</p>
                  </div>
                  <div className="md:col-span-8 border-l border-slate-100 md:pl-12 pb-4">
                    <h4 className="text-3xl font-black mb-2 group-hover:text-blue-600 transition-colors tracking-tight">{exp.role}</h4>
                    <p className="text-xl font-bold text-slate-500 mb-8">{exp.company}</p>
                    <ul className="space-y-6">
                      {exp.bullets.map((bullet, j) => (
                        <li key={j} className="flex gap-6 group/item">
                          <span className="text-blue-600 mt-1.5 font-black text-lg group-hover/item:translate-x-1 transition-transform">→</span>
                          <span className="text-slate-700 leading-relaxed text-lg">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Toolchain */}
      <section className="max-w-7xl mx-auto px-6 py-32 border-t border-slate-900">
        <p className="text-center text-slate-500 font-mono text-xs uppercase tracking-[0.5em] mb-16">Enterprise Stack Mastery</p>
        <div className="flex flex-wrap justify-center gap-x-16 gap-y-12 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-1000">
          {['Braze', 'Customer.io', 'HubSpot', 'Looker', 'Tableau', 'Meta Ads', 'SQL', 'Snowflake', 'Amplitude'].map(tool => (
            <span key={tool} className="text-3xl md:text-4xl font-black italic tracking-tighter hover:text-blue-500 cursor-default transition-colors">{tool}</span>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-950 border-t border-slate-900 py-24 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 items-center">
          <div className="text-center md:text-left">
            <h5 className="font-black text-3xl text-white mb-4 italic tracking-tighter">Aaron Wood</h5>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">Growth Executive specializing in lifecycle automation & AI-driven marketing strategy.</p>
          </div>
          
          <div className="flex justify-center gap-12 text-sm font-bold uppercase tracking-widest">
            <a href="https://linkedin.com/in/aaronjoelwood" target="_blank" className="text-slate-400 hover:text-white transition-all hover:scale-110">LinkedIn</a>
            <a href="mailto:aaronjoelwood@me.com" className="text-slate-400 hover:text-white transition-all hover:scale-110">Email</a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-slate-600 text-[10px] font-mono uppercase tracking-[0.2em] mb-2">Location</p>
            <p className="text-slate-300 text-sm font-medium">Fort Wayne, IN • Global / Remote</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-slate-900 text-center">
          <p className="text-slate-700 text-[10px] font-mono">&copy; 2025 AI-POWERED EXECUTIVE PORTFOLIO • BUILT FOR STRATEGIC IMPACT</p>
        </div>
      </footer>

      <DigitalTwin externalPrompt={aiPrompt} onPromptConsumed={() => setAiPrompt(null)} />

      {selectedPaper && (
        <PaperModal paper={selectedPaper} onClose={() => setSelectedPaper(null)} />
      )}
    </div>
  );
};

export default App;
