import React, { useEffect, useRef } from 'react';
import SkillCharts from './SkillCharts';
import CompanyMatchCards from './CompanyMatchCards';
import InsightsCard from './InsightsCard';
import { ArrowLeftCircle, BarChart3, Briefcase, Zap } from 'lucide-react';
import gsap from 'gsap';

const Dashboard = ({ data, onReset }) => {
  const dashboardRef = useRef(null);

  useEffect(() => {
    // Staggered entrance animation for all dashboard cards
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo('.dashboard-card',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15 }
    );
  }, []);

  const totalSkills = data.userSkills.length;
  // Compute overall match score based on top match
  const bestMatchPercentage = data.topMatches[0]?.matchPercentage || 0;

  return (
    <div ref={dashboardRef} className="container mx-auto px-4 py-8 min-h-screen">
      <header className="flex justify-between items-center mb-10 dashboard-card opacity-0 translate-y-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <BarChart3 className="text-primary" />
            Skill Gap <span className="text-gradient">Optimizer</span>
          </h1>
          <p className="text-gray-400 mt-2">Data-driven insights to level up your tech career.</p>
        </div>
        <button 
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-colors"
        >
          <ArrowLeftCircle className="w-5 h-5 text-gray-300" />
          <span className="text-sm font-medium">New Scan</span>
        </button>
      </header>
      
      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="glass-card p-6 flex items-center gap-6 dashboard-card opacity-0 translate-y-4">
          <div className="p-4 bg-primary/20 rounded-2xl">
            <Zap className="w-10 h-10 text-primary" />
          </div>
          <div>
            <p className="text-gray-400 text-sm font-semibold tracking-wider uppercase">Detected Skills</p>
            <p className="text-4xl font-bold mt-1 text-white">{totalSkills}</p>
          </div>
        </div>
        
        <div className="glass-card p-6 flex items-center gap-6 dashboard-card opacity-0 translate-y-4">
          <div className="relative">
            {/* Circular Progress (CSS based) */}
            <svg className="w-20 h-20 transform -rotate-90">
              <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/10" />
              <circle 
                cx="40" cy="40" r="36" 
                stroke="currentColor" 
                strokeWidth="8" 
                fill="transparent" 
                strokeDasharray="226" 
                strokeDashoffset={226 - (226 * bestMatchPercentage) / 100}
                className="text-secondary transition-all duration-1000 ease-out" 
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl font-bold">{bestMatchPercentage}%</span>
            </div>
          </div>
          <div>
            <p className="text-gray-400 text-sm font-semibold tracking-wider uppercase">Max Potential Score</p>
            <p className="text-lg font-medium text-white/90 mt-1">Based on Top Match</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 space-y-8">
          <SkillCharts pieChartData={data.pieChartData} strengthsData={data.strengthsData} />
          
          <div className="dashboard-card opacity-0 translate-y-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Briefcase className="text-primary w-6 h-6" /> Matches
            </h2>
            <CompanyMatchCards matches={data.topMatches} />
          </div>
        </div>

        <div className="lg:col-span-1">
          <InsightsCard 
            userSkills={data.userSkills} 
            topMatch={data.topMatches[0]} 
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
