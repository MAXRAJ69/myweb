"use client";

import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      title: "Hybrid Embedded System Intern",
      company: "Agriverse Innovations Private Limited (Akola)",
      period: "Recent",
      description: "Developed IoT prototypes for agricultural applications using microcontrollers like Raspberry Pi, ESP32, and Arduino.",
    },
    {
      title: "Cybersecurity & Networking Virtual Intern",
      company: "NIIT Foundation & Cisco",
      period: "120-hour program",
      description: "Focused on network topologies, threat mitigation, and secure enterprise architectures in a remote capacity.",
    },
    {
      title: "B.E. Industrial Internet of Things",
      company: "Prof. Ram Meghe Institute of Technology and Research (Amravati)",
      period: "NOV 2022 - JULY 2026",
      description: "Pursuing Bachelor's degree with a strong foundation in IIoT, sensor integration, and embedded systems.",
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
          Experience <span className="text-banana">&</span> Education
        </h2>
      </motion.div>

      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ scale: 1.01, x: 10 }}
            className="group relative rounded-2xl overflow-hidden p-[1px] bg-gradient-to-r from-white/10 to-transparent transition-all duration-500 hover:from-banana/50"
          >
            <div className="relative h-full w-full bg-black/40 backdrop-blur-xl rounded-2xl p-8 md:p-10 flex flex-col md:flex-row md:items-start justify-between shadow-2xl border border-white/10 group-hover:border-banana/20 transition-colors">
              <div className="md:w-3/4">
                <h3 className="text-2xl font-bold tracking-tight text-gray-50 mb-2 group-hover:text-banana transition-colors duration-300">
                  {exp.title}
                </h3>
                <p className="text-lg text-banana/80 font-medium mb-4">
                  {exp.company}
                </p>
                <p className="text-gray-200 leading-relaxed">
                  {exp.description}
                </p>
              </div>
              <div className="mt-6 md:mt-0 md:w-1/4 md:text-right">
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-200 shadow-inner group-hover:border-banana/30 group-hover:text-white transition-all">
                  {exp.period}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
