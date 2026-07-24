"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "Smart IoT Fuel Monitoring System",
      category: "IoT",
      year: "20% Waste Reduction",
      link: "https://www.irjet.net/archives/V13/i4/IRJET-V13I04246.pdf"
    },
    {
      title: "Raspberry Pi Sonar System",
      category: "Embedded Systems",
      year: "Distance Measurement",
    },
    {
      title: "Smart Automated Water Plantation",
      category: "AgriTech",
      year: "Arduino & NodeMCU",
    },
    {
      title: "Foxy Industry Login Page",
      category: "Web Development",
      year: "Responsive Layout",
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 md:py-32 sm:px-6 lg:px-8 text-white relative z-10">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="mb-16"
      >
        <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Selected <span className="text-banana">Work</span>
        </motion.h2>
        <motion.p variants={itemVariants} className="text-gray-400 text-lg max-w-xl">
          A collection of digital experiences blending motion, interaction, and creative engineering.
        </motion.p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {projects.map((project, index) => {
          const isLink = !!project.link;
          const CardElement = isLink ? motion.a : motion.div;
          return (
            <CardElement 
              key={index}
              href={project.link}
              target={isLink ? "_blank" : undefined}
              rel={isLink ? "noopener noreferrer" : undefined}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`group relative rounded-3xl overflow-hidden p-[1px] bg-gradient-to-b from-white/10 to-transparent transition-all duration-500 hover:from-banana/50 hover:shadow-[0_0_40px_-10px_rgba(250,204,21,0.3)] ${isLink ? 'cursor-pointer' : ''}`}
            >
              {/* Inner content wrapper for glassmorphism */}
              <div className="relative h-full w-full bg-black/40 backdrop-blur-xl rounded-[23px] p-8 flex flex-col justify-between overflow-hidden">
                {/* Subtle hover glow inside */}
                <div className="absolute inset-0 bg-gradient-to-tr from-banana/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex justify-between items-start mb-24">
                  <span className="text-xs font-semibold tracking-widest text-gray-200 uppercase bg-white/5 px-3 py-1 rounded-full border border-white/10 group-hover:border-banana/30 transition-colors">
                    {project.category}
                  </span>
                  <span className="text-xs font-medium text-banana/80">
                    {project.year}
                  </span>
                </div>
                
                <div className="relative z-10 flex justify-between items-end">
                  <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-gray-50 group-hover:text-banana transition-colors duration-300">
                    {project.title}
                  </h3>
                  <motion.div 
                    whileHover={{ rotate: 45, scale: 1.1 }}
                    className="p-3 rounded-full bg-banana text-black transform opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg"
                  >
                    <ArrowUpRight className="w-6 h-6" />
                  </motion.div>
                </div>
              </div>
            </CardElement>
          );
        })}
      </motion.div>
    </div>
  );
}
