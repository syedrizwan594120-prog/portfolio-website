
import React from 'react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] neural-gradient rounded-full blur-[160px] opacity-10 -z-10"></div>
      
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="glass p-12 rounded-3xl text-center border-cyan-500/20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Initiate Collaboration</h2>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
              Ready to optimize your data operations or build an AI-driven strategy? Let's connect and discuss how my expertise can drive your growth.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <a 
                href="mailto:syedrizwan594120@gmail.com" 
                className="group p-8 rounded-2xl glass border-white/5 hover:border-cyan-500/50 transition-all duration-300 flex flex-col items-center"
              >
                <div className="mb-4 text-cyan-400 group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-1 text-white">Direct Email</h3>
                <p className="text-slate-400 text-sm">syedrizwan594120@gmail.com</p>
              </a>

              <a 
                href="tel:+15615289555" 
                className="group p-8 rounded-2xl glass border-white/5 hover:border-purple-500/50 transition-all duration-300 flex flex-col items-center"
              >
                <div className="mb-4 text-purple-400 group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-1 text-white">Encrypted Call</h3>
                <p className="text-slate-400 text-sm">+1 561-528-9555</p>
              </a>
            </div>

            <div className="flex justify-center gap-6">
              {['LinkedIn', 'Twitter', 'GitHub', 'ResearchGate'].map((platform) => (
                <a key={platform} href="#" className="text-sm font-mono text-slate-500 hover:text-cyan-400 transition-colors uppercase tracking-widest">
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
