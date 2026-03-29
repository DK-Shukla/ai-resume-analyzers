import React, { useEffect, useState } from 'react';
import { Sparkles, BrainCircuit, ArrowRightCircle } from 'lucide-react';
import { getAIInsights } from '../utils/api';
import gsap from 'gsap';

const InsightsCard = ({ userSkills, topMatch }) => {
  const [insight, setInsight] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      if (!topMatch) return;
      try {
        const payload = {
          userSkills,
          missingSkills: topMatch.missingSkills,
          targetRole: `${topMatch.company} - ${topMatch.role}`
        };
        const data = await getAIInsights(payload);
        setInsight(data);
      } catch (e) {
        console.error("Failed to fetch AI insights", e);
        setInsight({
          careerAnalysis: "Failed to generate AI analysis. Please ensure API key and backend are active.",
          suggestions: ["Review standard improvement paths independently.", "Retake the test later."]
        });
      } finally {
        setLoading(false);
      }
    };
    
    fetchInsights();
  }, [userSkills, topMatch]);

  useEffect(() => {
    if (!loading && insight) {
      gsap.fromTo('.insight-text', 
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power2.out' }
      );
    }
  }, [loading, insight]);

  return (
    <div className="glass-card p-6 md:p-8 flex flex-col gap-6 relative overflow-hidden dashboard-card opacity-0 translate-y-4">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
      
      <div className="z-10 flex items-center gap-3 border-b border-white/5 pb-4">
        <div className="p-3 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-xl border border-primary/20">
          <BrainCircuit className="w-8 h-8 text-purple-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            AI Gemini Insights <Sparkles className="text-yellow-400 w-5 h-5" />
          </h2>
          <p className="text-gray-400 text-sm">Personalized career analysis tailored for {topMatch?.role}</p>
        </div>
      </div>

      <div className="z-10 flex-1 flex flex-col gap-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center p-8 gap-4">
            <div className="w-12 h-12 rounded-full border-4 border-white/10 border-t-purple-500 animate-spin" />
            <p className="text-gray-400 animate-pulse text-sm">Gemini is analyzing your unique skill gap...</p>
          </div>
        ) : (
          <>
            <div className="insight-text bg-white/5 p-6 rounded-xl border border-white/5 shadow-inner">
              <h3 className="text-lg font-semibold mb-2 text-white/90">Career Analysis</h3>
              <p className="text-gray-300 leading-relaxed text-sm">{insight?.careerAnalysis}</p>
            </div>

            <div className="insight-text flex-1">
              <h3 className="text-lg font-semibold mb-4 text-white/90">Actionable Suggestions</h3>
              <ul className="space-y-3">
                {insight?.suggestions?.map((suggestion, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-surface/50 border border-transparent hover:border-primary/20 transition-colors">
                    <ArrowRightCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300">{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default InsightsCard;
