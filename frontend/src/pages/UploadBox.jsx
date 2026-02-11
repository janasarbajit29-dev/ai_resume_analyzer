import React, { useRef, useState } from "react";
import { Upload, FileText, Sparkles, Loader2 } from "lucide-react";
import axios from "axios";
import AnalysisResult from "./AnalysisResult"; 

export default function UploadBox() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [resumeText, setResumeText] = useState(""); // টেক্সট এরিয়ার জন্য স্টেট
  const fileInputRef = useRef(null);

  // ফাইল ম্যানেজার ওপেন করার ফাংশন
  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // ১. ফাইল আপলোড এপিআই কল
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("resume", file);

    try {
      const response = await axios.post("http://localhost:5000/api/analyze", formData);
      setResult(response.data); 
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      alert("Analysis failed. Please check your backend server.");
    } finally {
      setLoading(false);
    }
  };

  // ২. টেক্সট এনালাইসিস এপিআই কল (নতুন যুক্ত করা হয়েছে)
  const handleTextAnalyze = async () => {
    if (!resumeText.trim()) {
      alert("Please paste your resume text first.");
      return;
    }

    setLoading(true);
    try {
      // টেক্সট ডাটা পাঠানোর জন্য এপিআই কল
      const response = await axios.post("http://localhost:5000/api/analyze-text", {
        text: resumeText
      });
      setResult(response.data);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      alert("Text analysis failed. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return <AnalysisResult result={result} onReset={() => setResult(null)} />;
  }

  return (
    <div className="max-w-5xl mx-auto mt-16 mb-24 px-4 relative text-left">
      
      {loading && (
        <div className="fixed inset-0 bg-white/80 z-50 flex flex-col items-center justify-center">
           <Loader2 className="animate-spin text-blue-600" size={48} />
           <p className="mt-4 font-bold text-blue-600">AI is Analyzing your CV...</p>
        </div>
      )}

      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept=".pdf,.doc,.docx" 
        onChange={handleFileChange} 
      />

      {/* UPLOAD CARD */}
      <div 
        onClick={handleUploadClick}
        className="bg-white/70 backdrop-blur-md border border-dashed border-blue-300 rounded-2xl p-12 text-center shadow-lg relative overflow-hidden cursor-pointer group hover:border-blue-500 transition-all"
      >
        <span className="absolute top-4 right-4 text-blue-400 animate-pulse">✨</span>
        <div className="mx-auto mb-6 w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
          <Upload className="text-white" size={36} />
        </div>
        <h2 className="text-2xl font-bold text-blue-700">Upload Your Resume</h2>
        <p className="text-gray-600 mt-2 font-medium italic">Drag and drop your resume here or click to browse</p>
        <span className="inline-block mt-4 bg-blue-50 text-blue-600 px-4 py-1 rounded-full text-sm font-bold border border-blue-100 uppercase tracking-tighter">
          Supports TXT, PDF, DOC, DOCX
        </span>
      </div>

      <div className="flex items-center my-10">
        <div className="flex-1 h-px bg-gray-300" />
        <span className="px-4 text-gray-400 text-sm font-bold uppercase tracking-widest">OR</span>
        <div className="flex-1 h-px bg-gray-300" />
      </div>

      {/* TEXT AREA CARD */}
      <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-gray-100">
        <div className="flex items-center gap-2 text-gray-700 font-bold mb-4">
          <FileText size={20} className="text-blue-500" />
          Paste your resume text here:
        </div>

        <textarea
          className="w-full h-48 border border-gray-200 rounded-xl p-4 text-gray-700 focus:ring-2 focus:ring-blue-400 outline-none resize-none transition-all placeholder:text-gray-400 font-sans"
          placeholder="Paste your resume content here..."
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)} // স্টেট আপডেট
        />

        <button
          onClick={handleTextAnalyze} // বাটন ক্লিক ফাংশন কানেক্ট করা হয়েছে
          className="mt-8 w-full py-4 rounded-xl font-bold text-white text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-[1.01] transition-all shadow-lg active:scale-[0.98] flex items-center justify-center gap-3"
        >
          <Sparkles size={20} /> Analyze Resume with AI <Sparkles size={20} />
        </button>
      </div>
    </div>
  );
}