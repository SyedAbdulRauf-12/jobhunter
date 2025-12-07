"use client";

import { Search, MapPin, ArrowRight, Eye } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative w-full py-12 md:py-24 lg:py-32 flex flex-col items-center text-center px-4 overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-800 via-neutral-950 to-neutral-950 opacity-40 pointer-events-none" />
      
      <div className="mb-10  animate-in fade-in zoom-in duration-700">
           <span className="font-noir text-6xl md:text-8xl tracking-tighter text-white flex items-center justify-center drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            J<Eye className="w-12 h-12 md:w-20 md:h-20 mx-1 text-white -translate-y-3 translate-x-1" />B HUNTER
          </span>
        </div>

      <div className="z-10 max-w-4xl space-y-8">
        <div className="inline-block px-3 py-1 border border-neutral-700 rounded-full bg-neutral-900/50 backdrop-blur-sm">
          <span className="text-xs font-mono text-neutral-400 tracking-widest uppercase">Case File #2024-OPEN</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-noir text-white leading-tight">
          The Case of Your <br/> 
          <span className="text-neutral-500">Next Career Move.</span>
        </h1>
        
        <p className="mx-auto max-w-2xl text-neutral-400 text-lg md:text-xl font-light leading-relaxed font-body">
          Stop chasing cold leads. We interrogate the top 5 job databases to bring you the evidence you need. One search. All the files.
        </p>

        {/* Search Bar */}
        <div className="w-full max-w-2xl mx-auto pt-8">
          <div className="bg-neutral-900/80 p-2 rounded-lg border border-neutral-800 flex flex-col sm:flex-row gap-2 shadow-2xl shadow-black">
            
            {/* Input 1: Job Title */}
            <div className="relative flex-1 group">
              <Search className="absolute left-3 top-3.5 h-4 w-4 text-neutral-500 group-focus-within:text-white transition-colors" />
              <input 
                type="text"
                placeholder="Job Title, Keywords..."
                className="w-full h-11 pl-10 bg-transparent text-white placeholder:text-neutral-600 focus:outline-none rounded-md border border-transparent focus:bg-neutral-800/50 focus:border-neutral-700 transition-all font-body"
              />
            </div>

            {/* Divider (Desktop) */}
            <div className="hidden sm:block w-[1px] bg-neutral-800 my-2"></div>

            {/* Input 2: Location */}
            <div className="relative flex-1 group">
              <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-neutral-500 group-focus-within:text-white transition-colors" />
              <input 
                type="text"
                placeholder="City, State, or Remote"
                className="w-full h-11 pl-10 bg-transparent text-white placeholder:text-neutral-600 focus:outline-none rounded-md border border-transparent focus:bg-neutral-800/50 focus:border-neutral-700 transition-all font-body"
              />
            </div>

            {/* Action Button */}
            <button className="h-11 px-8 bg-white hover:bg-neutral-200 text-black font-bold tracking-wide rounded-md transition-all flex items-center justify-center gap-2 group font-body">
              INVESTIGATE
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <p className="text-xs text-neutral-600 mt-3 font-mono">
            * Searching across LinkedIn, Indeed, Glassdoor & more simultaneously.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;