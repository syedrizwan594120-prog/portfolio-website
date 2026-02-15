
import React from 'react';

const experiences = [
  {
    role: 'Passenger Service Assistant',
    company: 'Malaysia Airlines',
    period: '2024 - Present',
    description: 'Engineering operational efficiency through compliance management and service logic. Optimized record-keeping workflows and ensured regulatory adherence in high-pressure operational environments.',
    tags: ['Compliance', 'Operations', 'Record Systems']
  },
  {
    role: 'Assistant Manager',
    company: 'Cafe Elysios',
    period: '2021 - 2022',
    description: 'Architected inventory logic and supply chain management protocols. Streamlined front-to-back operations resulting in significant efficiency gains and reduction in resource waste.',
    tags: ['Supply Chain', 'Efficiency', 'Inventory Logic']
  },
  {
    role: 'Bachelor of Marketing',
    company: 'Roots Degree College',
    period: 'Graduation Year',
    description: 'Studied consumer psychology, market dynamics, and strategic branding with a focus on quantitative research methodologies.',
    tags: ['Marketing', 'Strategy', 'Research']
  }
];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-[#1e293b]/20">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-4xl font-bold mb-16 text-center">Trajectory</h2>
        
        <div className="relative border-l border-white/10 ml-4 md:ml-0 md:left-1/2">
          {experiences.map((exp, index) => (
            <div key={index} className="mb-12 relative">
              <div className="absolute top-0 -left-[5px] md:-left-[5px] w-[10px] h-[10px] rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
              
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right md:ml-auto md:left-0' : 'md:pl-12 md:ml-0'} pl-8`}>
                <div className={`glass p-6 rounded-2xl relative ${index % 2 === 0 ? 'md:mr-[-1px]' : ''}`}>
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2 block">{exp.period}</span>
                  <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                  <h4 className="text-purple-400 font-medium mb-4">{exp.company}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>
                  <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                    {exp.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-bold py-1 px-2 bg-slate-800 rounded text-slate-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
