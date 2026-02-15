
import React from 'react';

const projects = [
  {
    title: 'Environmental Data Impact Analysis',
    original: 'Environment Awareness',
    description: 'Developed an impact monitoring framework utilizing data-driven decision making to analyze ecological trends and community engagement metrics.',
    tags: ['Impact Monitoring', 'Data-Driven Design'],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: 'Market Intelligence & Production Insights',
    original: 'Rubber Industry Economic Growth',
    description: 'Led a deep-dive analysis into production data insights and market trend patterns within the commodities sector to forecast regional economic shifts.',
    tags: ['Trend Analysis', 'Market Forecasting'],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
      </svg>
    )
  },
  {
    title: 'Consumer Behavior Logic Optimization',
    original: 'Plastic Industry Disadvantages',
    description: 'Conducted systematic outreach strategy optimization based on consumer behavior analysis and market intelligence to identify operational risks in plastic manufacturing.',
    tags: ['Risk Analysis', 'Behavioral Logic'],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    )
  }
];

export const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-4xl font-bold mb-4">Strategic Intelligence</h2>
            <p className="text-slate-400 text-lg max-w-xl">
              Applying data pattern recognition to solve complex industrial and social challenges.
            </p>
          </div>
          <div className="h-px bg-white/10 flex-grow mx-8 hidden md:block"></div>
          <div className="text-sm font-mono text-cyan-500 uppercase tracking-widest">Selected Works / 03</div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="group glass p-8 rounded-2xl hover:border-cyan-500/50 transition-all duration-500 flex flex-col h-full transform hover:-translate-y-2"
            >
              <div className="mb-6 text-cyan-400 p-3 w-fit rounded-lg bg-cyan-500/10 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300">
                {project.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
              <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-slate-500 py-1 px-3 border border-slate-700 rounded-full group-hover:border-cyan-500/30 group-hover:text-cyan-400 transition-all">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
