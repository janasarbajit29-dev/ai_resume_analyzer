import React from "react";
import { CheckCircle, AlertCircle, Award, Briefcase, BookOpen, Cpu, RotateCcw, Download, Sparkles, Zap } from "lucide-react";

export default function AnalysisResult({ result, onReset }) {
  if (!result) return null;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8 bg-gray-50 min-h-screen animate-in fade-in duration-700 text-left">
      
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-700 to-pink-500 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden text-center">
        <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold italic opacity-90 flex items-center gap-2">
                <Sparkles size={24} /> Analysis Complete!
            </h2>
            <div className="flex gap-3">
                <button onClick={onReset} className="bg-white/20 hover:bg-white/30 p-2 rounded-lg flex items-center gap-2 text-sm transition-all">
                    <RotateCcw size={16} /> New Analysis
                </button>
                <button className="bg-white text-blue-700 font-bold p-2 px-4 rounded-lg flex items-center gap-2 text-sm shadow-md">
                    <Download size={16} /> Export Report
                </button>
            </div>
        </div>
        
        <div className="flex flex-col items-center">
          <span className="text-[120px] font-black leading-none">{result.overallScore}%</span>
          <div className="mt-2 text-xl opacity-90 flex items-center gap-2">
             <div className="w-5 h-5 rounded-full border-2 border-white flex items-center justify-center text-[10px]">🎯</div>
             Overall Resume Score
          </div>
          <p className="text-sm mt-4 italic opacity-80 font-medium">
            Your resume is performing well! Check the insights below for improvements.
          </p>
        </div>
      </div>

      {/* Sub Scores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <ScoreCard label="Content Quality" score={result.contentQualityScore} color="blue" icon={<Award />} />
        <ScoreCard label="Experience" score={result.experienceScore} color="purple" icon={<Briefcase />} />
        <ScoreCard label="Skills Match" score={result.skillsMatchScore} color="green" icon={<Cpu />} />
        <ScoreCard label="Education" score={result.educationScore} color="orange" icon={<BookOpen />} />
      </div>

      {/* Strengths & Suggestions */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-green-100">
           <h3 className="flex items-center gap-2 text-xl font-bold text-green-700 mb-6">
             <div className="bg-green-600 text-white p-1 rounded-md"><CheckCircle size={20} /></div> Strengths
           </h3>
           <div className="space-y-4">
             {result.strengths && result.strengths.map((s, i) => (
               <div key={i} className="flex items-start gap-3 bg-green-50/50 p-4 rounded-xl border border-green-100">
                  <CheckCircle className="text-green-600 shrink-0 mt-0.5" size={18} />
                  <p className="text-gray-700 text-sm leading-relaxed">{s}</p>
               </div>
             ))}
           </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-lg border border-red-100">
           <h3 className="flex items-center gap-2 text-xl font-bold text-red-700 mb-6">
             <div className="bg-red-600 text-white p-1 rounded-md"><AlertCircle size={20} /></div> Suggestions
           </h3>
           <div className="space-y-4">
             {result.suggestions && result.suggestions.map((s, i) => (
               <div key={i} className="flex items-start gap-3 bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                  <AlertCircle className="text-orange-600 shrink-0 mt-0.5" size={18} />
                  <p className="text-gray-700 text-sm font-medium italic">{s}</p>
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* Detected Skills */}
      <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
             <Zap className="text-yellow-500 fill-yellow-500" /> Key Skills Detected
          </h3>
          <div className="flex flex-wrap gap-3">
            {result.detectedSkills && result.detectedSkills.map((skill, i) => (
              <span key={i} className="px-5 py-2.5 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold border border-blue-100 shadow-sm">
                {skill}
              </span>
            ))}
          </div>
      </div>
    </div>
  );
}

function ScoreCard({ label, score, color, icon }) {
  const colorMap = {
    blue: "text-blue-600 bg-blue-50 border-blue-200",
    purple: "text-purple-600 bg-purple-50 border-purple-200",
    green: "text-green-600 bg-green-50 border-green-200",
    orange: "text-orange-600 bg-orange-50 border-orange-200"
  };
  
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
      <div className="flex justify-between w-full items-start mb-4">
         <div className={`p-2 rounded-lg ${colorMap[color].split(' ')[1]}`}>{icon}</div>
         <span className="text-2xl font-black text-gray-800">{score}%</span>
      </div>
      <p className="text-gray-500 text-sm font-medium w-full">{label}</p>
      <div className="w-full bg-gray-100 h-2 rounded-full mt-4">
         <div className={`h-2 rounded-full ${colorMap[color].split(' ')[0].replace('text', 'bg')}`} style={{width: `${score}%`}}></div>
      </div>
    </div>
  );
}