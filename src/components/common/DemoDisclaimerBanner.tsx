import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Shield, X, Eye } from "lucide-react";

export const DemoDisclaimerBanner: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-[#2A221E] text-[#FAF7F2] text-xs py-1.5 px-3 border-b border-[#C5A059]/40 relative z-30">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 bg-[#C5A059] text-[#2A221E] font-bold px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            Client Preview
          </span>
          <span className="text-[#FAF7F2]/90">
            Interactive Frontend Prototype for Client Approval. Demonstration data only.
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin"
            className="hidden sm:inline-flex items-center gap-1 text-[#C5A059] hover:underline font-semibold text-[11px]"
          >
            <Shield className="w-3 h-3" />
            <span>Admin Interface &rarr;</span>
          </Link>
          <button
            onClick={() => setDismissed(true)}
            className="text-[#FAF7F2]/60 hover:text-white p-0.5"
            aria-label="Dismiss banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
