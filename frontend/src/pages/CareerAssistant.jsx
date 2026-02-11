import React from "react";
import { MessageCircle, Mic, Send } from "lucide-react";

export default function CareerAssistant() {
  return (
    <div className="w-full bg-white">
      {/* ================= CHAT HERO ================= */}
      <div className="max-w-7xl mx-auto px-6 py-10 text-center">
        <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
          <MessageCircle size={16} /> Chat with AI Career Expert
        </span>

        <h1 className="text-5xl font-bold text-blue-700 mb-4">
          Get Personalized Career Guidance
        </h1>

        <p className="text-gray-600 max-w-3xl mx-auto mb-12">
          Ask me anything about CV writing, job applications, interview
          preparation, or career advice. I'm here to help you succeed!
        </p>

        {/* 🔥 UPDATED CHAT BOX WITH SCROLLBAR */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col h-[550px]">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 via-purple-700 to-pink-800 p-5 flex items-center space-x-4 text-left">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <div className="w-8 h-8 border-2 border-white/50 rounded-lg flex items-center justify-center text-xl">
                🤖
              </div>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg leading-none">AI Career Assistant</h3>
              <div className="flex items-center mt-1">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-2 shadow-[0_0_8px_rgba(74,222,128,0.8)]"></span>
                <p className="text-blue-100 text-xs">Always online to help</p>
              </div>
            </div>
          </div>

          {/* 🔥 Scrollable Content Area */}
          <div className="flex-1 bg-white p-6 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
             {/* নিচের এই কন্টেন্টগুলো ডামি হিসেবে রাখা হয়েছে 
                যাতে আপনি স্ক্রল অপশনটা বুঝতে পারেন। 
             */}
             <div className="space-y-6 text-left">
                <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center text-xs">🤖</div>
                    <div className="bg-gray-100 p-4 rounded-2xl max-w-md text-sm text-gray-700">
                        Hi! How can I help you today?
                    </div>
                </div>
                
                {/* অনেকগুলো ফাঁকা জায়গা রাখা হলো যাতে স্ক্রলবার দেখা যায় */}
                <div className="h-[400px]"></div> 
                
                <p className="text-center text-xs text-gray-400 italic">End of chat history</p>
             </div>
          </div>

          {/* Input Section */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Ask me anything about CV writing..."
                className="w-full p-4 pr-24 bg-gray-50 rounded-2xl border border-gray-200 focus:bg-white focus:ring-2 focus:ring-purple-500 outline-none transition-all"
              />
              
              <div className="absolute right-3 flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-purple-600 hover:bg-gray-200 rounded-full transition-all">
                  <Mic size={22} />
                </button>
                <button className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-md transition-all active:scale-95">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= HELP + QUESTIONS ================= */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-8">
        <div className="bg-blue-50 rounded-2xl p-8 shadow-sm border border-blue-100">
          <h3 className="text-xl font-bold text-blue-700 mb-4">✨ What I Can Help With</h3>
          <ul className="space-y-3 text-gray-700">
            <li>• CV structure and formatting tips</li>
            <li>• Job-specific resume guidance</li>
          </ul>
        </div>

        <div className="bg-pink-50 rounded-2xl p-8 shadow-sm border border-pink-100">
          <h3 className="text-xl font-bold text-pink-600 mb-4">🔥 Popular Questions</h3>
          <ul className="space-y-3 text-gray-700">
            <li>• How to write a CV for software engineers?</li>
            <li>• What should freshers include in CV?</li>
          </ul>
        </div>
      </div>
    </div>
  );
}