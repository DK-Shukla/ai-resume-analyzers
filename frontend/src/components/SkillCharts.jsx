import React, { useEffect, useRef } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import gsap from 'gsap';

const COLORS = ['#6366F1', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899'];

const SkillCharts = ({ pieChartData, strengthsData }) => {
  const barsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      barsRef.current,
      { width: '0%' },
      {
        width: (i) => `${(strengthsData[i].count / 5) * 100}%`, // Rough normalization for visuals
        duration: 1.5,
        ease: 'power3.out',
        stagger: 0.1
      }
    );
  }, [strengthsData]);

  // Filter out empty data for cleaner pie chart
  const activePieData = pieChartData.filter(d => d.value > 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      {/* Skill Distribution Pie Chart */}
      <div className="glass-card p-6 flex flex-col dashboard-card opacity-0 translate-y-4">
        <h3 className="text-xl font-bold mb-4">Skill Distribution</h3>
        <div className="flex-1 w-full h-64 min-h-[250px]">
          {activePieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={activePieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  animationBegin={200}
                  animationDuration={1500}
                >
                  {activePieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1A1C29', border: '1px solid #ffffff1a', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
             <div className="h-full flex items-center justify-center text-gray-500">No skills detected</div>
          )}
        </div>
        <div className="flex flex-wrap gap-3 mt-4 justify-center">
          {activePieData.map((entry, index) => (
            <div key={entry.name} className="flex items-center gap-2 text-sm text-gray-300">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
              {entry.name}
            </div>
          ))}
        </div>
      </div>

      {/* Skill Strength Bars */}
      <div className="glass-card p-6 flex flex-col dashboard-card opacity-0 translate-y-4">
        <h3 className="text-xl font-bold mb-6">Category Strengths</h3>
        <div className="flex-1 flex flex-col justify-between overflow-y-auto space-y-4">
          {strengthsData.map((skill, i) => (
            <div key={skill.category} className="w-full">
              <div className="flex justify-between text-sm mb-2 text-gray-300">
                <span>{skill.category}</span>
                <span className="font-semibold">{skill.count} skills</span>
              </div>
              <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                <div 
                  ref={el => barsRef.current[i] = el}
                  className="h-full rounded-full"
                  style={{ 
                    backgroundColor: COLORS[i % COLORS.length],
                    width: '0%' // Initial state
                  }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillCharts;
