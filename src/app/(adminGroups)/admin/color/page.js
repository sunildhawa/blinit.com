"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Palette, Sparkles } from 'lucide-react';

const colorGroups = [
  {
    title: "Brand Colors",
    colors: [
      { name: "Swoo Teal", code: "#00A5A4" },
      { name: "Swoo Red", code: "#EF4444" },
      { name: "Royal Blue", code: "#2563eb" },
      { name: "Indigo", code: "#6366f1" },
    ]
  },
  {
    title: "Vibrant Accents",
    colors: [
      { name: "Sunset Orange", code: "#ff7b00" },
      { name: "Emerald", code: "#10b981" },
      { name: "Violet", code: "#7c3aed" },
      { name: "Hot Pink", code: "#f472b6" },
      { name: "Amber", code: "#f59e0b" },
      { name: "Cyan", code: "#06b6d4" },
    ]
  },
  {
    title: "Neutral & Dark",
    colors: [
      { name: "Slate Dark", code: "#1e293b" },
      { name: "Cool Gray", code: "#64748b" },
      { name: "Soft White", code: "#f8fafc" },
      { name: "Coal", code: "#0f172a" },
    ]
  }
];

export default function ColorsPage() {
  const [copiedColor, setCopiedColor] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedColor(code);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] p-6 lg:p-12 font-['Quicksand']">
      {/* Header Animation */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <div className="flex items-center gap-3 mb-2">
          <Palette className="text-[#00A5A4] w-8 h-8" />
          <h1 className="text-4xl font-black text-slate-800">Color Palette</h1>
          <Sparkles className="text-amber-400 w-6 h-6 animate-pulse" />
        </div>
        <p className="text-slate-500 font-medium">Click any card to copy the HEX code for your project.</p>
      </motion.div>

      {colorGroups.map((group, groupIndex) => (
        <div key={groupIndex} className="mb-12">
          <h2 className="text-xl font-bold text-slate-700 mb-6 flex items-center gap-2">
            <span className="w-8 h-[2px] bg-slate-300"></span> {group.title}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {group.colors.map((color, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleCopy(color.code)}
                className="group relative cursor-pointer bg-white rounded-3xl p-4 shadow-xl shadow-slate-200/50 border border-white"
              >
                {/* Color Preview */}
                <div
                  className="w-full h-32 rounded-2xl mb-4 relative overflow-hidden transition-transform duration-500"
                  style={{ backgroundColor: color.code }}
                >
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    {copiedColor === color.code ? (
                      <Check className="text-white w-8 h-8" />
                    ) : (
                      <Copy className="text-white opacity-0 group-hover:opacity-100 w-8 h-8 transition-opacity" />
                    )}
                  </div>
                </div>

                {/* Info */}
                <div className="px-1">
                  <p className="font-bold text-slate-800 text-lg">{color.name}</p>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-sm font-mono text-slate-400 uppercase tracking-tighter">
                      {color.code}
                    </p>
                    {copiedColor === color.code && (
                      <span className="text-[10px] font-bold text-[#00A5A4] uppercase animate-bounce">
                        Copied!
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}