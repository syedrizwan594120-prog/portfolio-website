
import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden glass p-2">
              <img 
                src="https://picsum.photos/seed/tech/800/800" 
                alt="Syed Khaja Zakiuddin Rizwaan" 
                className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 neural-gradient rounded-2xl -z-10 blur-2xl opacity-40"></div>
          </div>
          
          <div>
            <h2 className="text-4xl font-bold mb-8 flex items-center gap-4">
              <span className="text-cyan-500">01.</span> THE VISION
            </h2>
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              My journey began in the dynamic world of traditional marketing and operations, where I learned the critical value of human psychology and process efficiency. However, as the digital landscape evolved, I recognized a pattern: the most successful organizations weren't just moving faster—they were moving smarter by leveraging data.
            </p>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Today, I specialize in bridging the gap between traditional business operations and the frontier of Artificial Intelligence. I focus on <span className="text-cyan-400 font-semibold">Workflow Optimization for AI Readiness</span>, ensuring that data isn't just stored, but structured and analyzed to drive intelligent decision-making.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 rounded-xl glass">
                <h4 className="text-cyan-400 font-bold text-xl mb-1">Human-Centric</h4>
                <p className="text-sm text-slate-400 uppercase tracking-widest">Strategy</p>
              </div>
              <div className="p-4 rounded-xl glass">
                <h4 className="text-purple-400 font-bold text-xl mb-1">Algorithmic</h4>
                <p className="text-sm text-slate-400 uppercase tracking-widest">Efficiency</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
