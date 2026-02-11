import React from "react";
import { Brain } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-[#1e3a8a] via-[#5b21b6] to-[#7c2d12] py-8">
      <div className="max-w-7xl mx-auto text-center text-white">

        <div className="flex justify-center items-center gap-2 mb-2">
          <div className="bg-white/20 p-2 rounded-lg">
            <Brain size={20} />
          </div>
          <h3 className="font-semibold text-lg">
            AI Resume Analyzer
          </h3>
        </div>

        <p className="text-sm text-white/80">
          Built with cutting-edge AI technology to help you succeed
        </p>

        <p className="text-xs text-white/60 mt-1">
          © 2026 AI Resume Analyzer. All rights reserved.
        </p>

      </div>
    </footer>
  );
}
