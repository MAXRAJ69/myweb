"use client";

import { motion } from "framer-motion";

export default function Skills() {
  const skillCategories = [
    {
      title: "Core Technologies",
      skills: ["Industrial IoT (IIoT)", "Embedded Systems", "Sensor Integration", "Cloud Computing"],
    },
    {
      title: "Programming",
      skills: ["Python", "C", "C++", "JavaScript", "HTML", "CSS", "MATLAB"],
    },
    {
      title: "Hardware & Tools",
      skills: ["Raspberry Pi", "Arduino", "NodeMCU", "ESP32", "Firebase", "MySQL", "Linux"],
    },
    {
      title: "Certifications",
      skills: ["C & C++ Programming", "Advanced Python", "Data Analysis", "AI Engineering"],
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 sm:px-6 lg:px-8 text-white relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Skills <span className="text-banana">&</span> Toolkit
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-banana/50 transition-all duration-300 shadow-2xl hover:shadow-[0_0_30px_-10px_rgba(250,204,21,0.2)]"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-50 tracking-tight flex items-center gap-3">
              <span className="w-8 h-px bg-banana"></span>
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, sIndex) => (
                <motion.a 
                  key={sIndex}
                  href={`https://www.google.com/search?q=${encodeURIComponent(skill + (category.title === 'Programming' ? ' programming' : ' technology'))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (index * 0.1) + (sIndex * 0.05), duration: 0.3 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-white/5 text-gray-200 border border-white/10 hover:border-banana hover:text-banana hover:bg-banana/10 transition-colors cursor-pointer shadow-sm"
                >
                  {skill}
                </motion.a>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
