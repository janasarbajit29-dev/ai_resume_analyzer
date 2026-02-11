import React, { useState, useRef } from "react";
import { BarChart2, Brain, Sparkles, FileText, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AnalysisResult from "./AnalysisResult"; 

export default function MainSection() {
  const [activeTab, setActiveTab] = useState("resume");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null); // এই রেফ-টি ফাইল ইনপুটের সাথে কানেক্টেড
  const navigate = useNavigate();

  // এই ফাংশনটি কল হলে হিডেন ইনপুটটি ক্লিক হবে এবং ফাইল ম্যানেজার খুলবে
  const handleUploadClick = (e) => {
    e.preventDefault(); // যেকোনো ডিফল্ট বিহেভিয়ার বন্ধ করার জন্য
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobDescription", "Resume Quality Analysis");

    try {
      const response = await axios.post("http://localhost:5000/api/analyze", formData);
      setResult(response.data); 
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      alert("Analysis failed. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return <AnalysisResult result={result} onReset={() => setResult(null)} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 relative">
      {loading && (
        <div className="fixed inset-0 bg-white/70 z-50 flex flex-col items-center justify-center">
           <Loader2 className="animate-spin text-blue-600" size={48} />
           <p className="mt-4 font-bold text-blue-600">AI is Analyzing...</p>
        </div>
      )}

      {/* এই ইনপুটটি অবশ্যই এখানে থাকতে হবে */}
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept=".pdf,.doc,.docx" 
        onChange={handleFileChange} 
      />

      {/* TABS */}
      <div className="flex gap-4 mb-14">
        <button
          onClick={() => setActiveTab("resume")}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl shadow-md transition font-semibold
            ${activeTab === "resume" ? "bg-blue-600 text-white" : "bg-white text-gray-700"}`}
        >
          <BarChart2 size={18} /> Resume Analysis
        </button>

        <button
          onClick={() => navigate("/career")}
          className="flex items-center gap-2 px-6 py-3 rounded-xl shadow-md transition bg-white text-gray-700 font-semibold"
        >
          💬 AI Career Assistant
        </button>
      </div>

      {/* ক্লিক লজিক এখানে যুক্ত করা হয়েছে */}
      <div className="text-center mb-20">
        <div className="cursor-pointer inline-block" onClick={handleUploadClick}>
          <span className="bg-purple-100 text-purple-600 px-4 py-1 rounded-full text-sm font-semibold">
            ✨ Advanced AI-Powered Analysis
          </span>

          <h2 className="text-5xl font-bold mt-6 text-blue-700 hover:text-blue-800 transition-colors">
            Optimize Your Resume
          </h2>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto italic">
            Click here to upload your resume and get detailed insights.
          </p>
        </div>
      </div>

      {/* প্রতিটি কার্ডে onClick={handleUploadClick} দেওয়া হয়েছে */}
      <div className="grid md:grid-cols-3 gap-8">
        <Card
          icon={<FileText className="text-blue-500" size={28} />}
          title="Instant Analysis"
          desc="Get resume feedback within seconds with AI-powered scoring."
          offClick={handleUploadClick}
        />

        <Card
          icon={<Brain className="text-purple-500" size={28} />}
          title="AI-Powered Insights"
          desc="Understand strengths, gaps, and ATS compatibility."
          offClick={handleUploadClick}
        />

        <Card
          icon={<Sparkles className="text-pink-500" size={28} />}
          title="Actionable Tips"
          desc="Receive clear steps to improve your resume quality."
          offClick={handleUploadClick}
        />
      </div>
    </div>
  );
}

function Card({ icon, title, desc, onClick }) {
  return (
    <div onClick={onClick} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition cursor-pointer group">
      <div className="bg-gray-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-50 transition-colors">
        {icon}
      </div>
      <h3 className="font-bold text-lg mb-2 text-gray-800">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}