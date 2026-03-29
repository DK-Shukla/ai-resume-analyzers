import React from 'react';
import { BuildingIcon, CheckCircle2, XCircle } from 'lucide-react';

const CompanyMatchCards = ({ matches }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
      {matches.map((companyData, index) => {
        const isBestFit = index === 0;

        return (
          <div 
            key={index} 
            className={`glass-card p-6 relative flex flex-col justify-between dashboard-card opacity-0 translate-y-4 hover:scale-105 hover:border-primary/50 transition-transform duration-300 ${
              isBestFit ? 'border-primary/50 shadow-primary/20 bg-primary/5' : ''
            }`}
          >
            {isBestFit && (
              <span className="absolute -top-3 -right-3 bg-gradient-to-r from-primary to-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10">
                Best Fit
              </span>
            )}
            
            <div className="mb-4 flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="p-3 bg-white/5 rounded-xl">
                <BuildingIcon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold">{companyData.company}</h3>
                <p className="text-sm text-gray-400">{companyData.role}</p>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Match Percentage</span>
                <span className={`font-bold ${
                  companyData.matchPercentage > 75 ? 'text-green-400' : 'text-yellow-400'
                }`}>
                  {companyData.matchPercentage}%
                </span>
              </div>
              <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${
                    companyData.matchPercentage > 75 ? 'bg-green-500' : 'bg-yellow-500'
                  }`}
                  style={{ width: `${companyData.matchPercentage}%` }}
                />
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Matched Skills</p>
                <div className="flex flex-wrap gap-2">
                  {companyData.matchedSkills.map(skill => (
                    <span key={skill} className="text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded border border-green-500/20 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> {skill}
                    </span>
                  ))}
                  {companyData.matchedSkills.length === 0 && <span className="text-sm text-gray-500">None detected</span>}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Missing Skills</p>
                <div className="flex flex-wrap gap-2">
                  {companyData.missingSkills.map(skill => (
                    <span key={skill} className="text-xs bg-red-500/10 text-red-400 px-2 py-1 rounded border border-red-500/20 flex items-center gap-1">
                      <XCircle className="w-3 h-3" /> {skill}
                    </span>
                  ))}
                  {companyData.missingSkills.length === 0 && <span className="text-sm text-gray-500">Perfect Match!</span>}
                </div>
              </div>
            </div>
            
          </div>
        );
      })}
    </div>
  );
};

export default CompanyMatchCards;
