import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

const LogoLoop = () => {
  const logos = [
    { id: 1, name: "Website Development", icon: "💻", color: "#2563EB" },
    { id: 2, name: "Graphic Designing", icon: "🎨", color: "#7C3AED" },
    { id: 3, name: "CIT", icon: "⚙️", color: "#059669" },
    { id: 4, name: "3D Modeling", icon: "🔷", color: "#DC2626" },
    { id: 5, name: "Website Development", icon: "🌐", color: "#2563EB" },
    { id: 6, name: "Graphic Designing", icon: "✏️", color: "#7C3AED" },
    { id: 7, name: "CIT", icon: "📊", color: "#059669" },
    { id: 8, name: "3D Modeling", icon: "🎮", color: "#DC2626" },
  ];

  return (
    <div className="w-full overflow-hidden bg-gray-50 py-12">
      {/* First Row - Left to Right */}
      <div className="relative flex overflow-x-hidden mb-8">
        <div className="animate-marquee flex gap-8 whitespace-nowrap py-4">
          {logos.map((logo) => (
            <div
              key={logo.id}
              className="flex items-center gap-3 bg-white rounded-2xl px-6 py-3 shadow-md border border-gray-200"
            >
              <span className="text-3xl">{logo.icon}</span>
              <span className="text-gray-800 font-semibold text-lg">{logo.name}</span>
            </div>
          ))}
        </div>
        <div className="animate-marquee2 flex gap-8 whitespace-nowrap py-4 absolute top-0">
          {logos.map((logo) => (
            <div
              key={logo.id + 100}
              className="flex items-center gap-3 bg-white rounded-2xl px-6 py-3 shadow-md border border-gray-200"
            >
              <span className="text-3xl">{logo.icon}</span>
              <span className="text-gray-800 font-semibold text-lg">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Second Row - Right to Left (Reverse) */}
      <div className="relative flex overflow-x-hidden">
        <div className="animate-marquee-reverse flex gap-8 whitespace-nowrap py-4">
          {[...logos].reverse().map((logo) => (
            <div
              key={logo.id + 200}
              className="flex items-center gap-3 bg-gradient-to-r from-gray-50 to-white rounded-2xl px-6 py-3 shadow-md border border-gray-200"
            >
              <span className="text-3xl">{logo.icon}</span>
              <span className="text-gray-800 font-semibold text-lg">{logo.name}</span>
            </div>
          ))}
        </div>
        <div className="animate-marquee-reverse2 flex gap-8 whitespace-nowrap py-4 absolute top-0">
          {[...logos].reverse().map((logo) => (
            <div
              key={logo.id + 300}
              className="flex items-center gap-3 bg-gradient-to-r from-gray-50 to-white rounded-2xl px-6 py-3 shadow-md border border-gray-200"
            >
              <span className="text-3xl">{logo.icon}</span>
              <span className="text-gray-800 font-semibold text-lg">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogoLoop;