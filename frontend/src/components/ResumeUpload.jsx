import React, { useCallback, useState } from 'react';
import { UploadCloud, FileText } from 'lucide-react';
import { uploadResume } from '../utils/api';
import gsap from 'gsap';

const ResumeUpload = ({ onAnalyze }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);

  const handleDrop = useCallback(async (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const uploadedFile = e.dataTransfer?.files[0] || e.target.files[0];
    
    if (uploadedFile && uploadedFile.type === 'application/pdf') {
      setFile(uploadedFile);
      setLoading(true);
      
      // Pulse animation for loading state
      gsap.to('.upload-card', {
        scale: 1.02,
        yoyo: true,
        repeat: -1,
        duration: 0.8,
        ease: 'power1.inOut'
      });

      try {
        const data = await uploadResume(uploadedFile);
        // End animation
        gsap.killTweensOf('.upload-card');
        onAnalyze(data);
      } catch (err) {
        console.error("Upload failed", err);
        setLoading(false);
        gsap.killTweensOf('.upload-card');
        alert("Failed to process resume. Please ensure it's a valid PDF.");
      }
    } else {
      alert("Please upload a PDF file.");
    }
  }, [onAnalyze]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] w-full px-4">
      <div 
        className="upload-card text-center max-w-xl w-full"
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
      >
        <div className="mb-8">
          <h1 className="text-5xl font-bold mb-4">
            AI <span className="text-gradient">Placement Rec</span>
          </h1>
          <p className="text-lg text-gray-400">
            Upload your resume to discover your skill gaps, match with top tech companies, and receive actionable insight.
          </p>
        </div>

        <label 
          className={`glass-card p-12 w-full flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
            isDragOver ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-primary/50 hover:bg-white/5'
          }`}
        >
          <input 
            type="file" 
            className="hidden" 
            accept="application/pdf"
            onChange={handleDrop}
            disabled={loading}
          />
          {loading ? (
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
              <p className="text-xl font-medium text-gradient">Analyzing Resume...</p>
              <p className="text-sm text-gray-400">Extracting skills and generating matches</p>
            </div>
          ) : (
            <>
              <div className="p-4 bg-primary/10 rounded-full mb-6">
                <UploadCloud className="w-12 h-12 text-primary" />
              </div>
              <p className="text-2xl font-semibold mb-2">Drag & Drop your resume</p>
              <p className="text-gray-400">or click to browse from device (PDF only)</p>
            </>
          )}
        </label>
        
        {file && !loading && (
          <div className="mt-6 flex items-center justify-center gap-3 p-4 bg-surface rounded-lg">
            <FileText className="w-5 h-5 text-secondary" />
            <span className="text-gray-300 font-medium">{file.name}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeUpload;
