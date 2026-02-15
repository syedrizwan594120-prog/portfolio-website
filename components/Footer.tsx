
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-sm bg-cyan-600 flex items-center justify-center text-[10px] font-bold">SK</div>
          <span className="text-sm font-bold tracking-tighter">SYED RIZWAAN</span>
        </div>
        
        <div className="text-xs text-slate-500 font-mono">
          &copy; {new Date().getFullYear()} ALL RIGHTS RESERVED. DESIGNED FOR INTELLIGENCE.
        </div>

        <div className="flex items-center gap-8">
           <span className="text-[10px] uppercase tracking-[0.2em] text-slate-600 font-bold">AI STRATEGY</span>
           <span className="text-[10px] uppercase tracking-[0.2em] text-slate-600 font-bold">DATA OPERATIONS</span>
        </div>
      </div>
    </footer>
  );
};
