import React from "react";
import { Brain } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LEFT LOGO */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-xl text-white shadow-md">
            <Brain size={22} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-blue-700">
              AI Resume Analyzer
            </h1>
            <p className="text-xs text-gray-500">
              Get instant AI-powered feedback & career guidance
            </p>
          </div>
        </div>

        {/* RIGHT BUTTON */}
        <button className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-200 transition">
          ⚡ Powered by Advanced AI
        </button>

      </div>
    </nav>
  );
}
