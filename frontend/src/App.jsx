import React, { useState } from 'react';
import ResumeUpload from './components/ResumeUpload';
import Dashboard from './components/Dashboard';

function App() {
  const [analysisData, setAnalysisData] = useState(null);

  const handleAnalysisComplete = (data) => {
    setAnalysisData(data);
  };

  const handleReset = () => {
    setAnalysisData(null);
  };

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary/30 selection:text-primary-light font-sans">
      <main className="w-full flex-1 flex flex-col items-center justify-center p-4">
        {!analysisData ? (
          <ResumeUpload onAnalyze={handleAnalysisComplete} />
        ) : (
          <Dashboard data={analysisData} onReset={handleReset} />
        )}
      </main>
      
      {!analysisData && (
        <footer className="w-full py-8 text-center text-gray-500 text-sm">
          <p>Powered by Google Gemini 1.5 &bull; AI Placement Recommendation</p>
        </footer>
      )}
    </div>
  );
}

export default App;
