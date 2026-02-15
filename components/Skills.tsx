
import React from 'react';

const skills = [
  { name: 'Search Algorithms & Intent Analysis (SEO)', level: 90, color: 'bg-cyan-500' },
  { name: 'Data Structuring & Analysis (Excel/Sheets)', level: 95, color: 'bg-cyan-400' },
  { name: 'Market Intelligence & Data Pattern Recognition', level: 85, color: 'bg-purple-500' },
  { name: 'Workflow Optimization for AI Readiness', level: 80, color: 'bg-purple-600' },
  { name: 'Social Interaction Mining (Social Media)', level: 75, color: 'bg-blue-500' },
  { name: 'Direct Response Data Logic (Email Marketing)', level: 85, color: 'bg-blue-400' },
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-[#1e293b]/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-6">Expertise Matrix</h2>
          <p className="text-slate-400 text-lg">
            Synthesizing complex operational workflows with analytical rigor to prepare organizations for the AI transition.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-x-16 gap-y-10 max-w-5xl mx-auto">
          {skills.map((skill, index) => (
            <div key={index} className="space-y-3">
              <div className="flex justify-between items-end">
                <span className="text-sm font-semibold tracking-wide uppercase text-slate-300">{skill.name}</span>
                <span className="text-xs font-mono text-cyan-400">{skill.level}%</span>
              </div>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${skill.color} transition-all duration-1000 ease-out`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-wrap justify-center gap-4">
          {['Problem-Solving', 'Team Leadership', 'Time Management', 'Operational Logic', 'Strategic Planning'].map((tag) => (
            <span key={tag} className="px-6 py-2 rounded-full glass border-white/5 text-slate-300 text-sm font-medium hover:border-cyan-500/30 transition-colors">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
