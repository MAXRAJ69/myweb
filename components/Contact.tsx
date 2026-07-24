"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Contact() {
  const [mailLink, setMailLink] = useState("https://mail.google.com/mail/?view=cm&fs=1&to=rajkumar97436@gmail.com");

  useEffect(() => {
    // If it's a mobile device, use mailto: to trigger the native mail app (like Gmail)
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      setMailLink("mailto:rajkumar97436@gmail.com");
    }
  }, []);

  return (
    <footer className="w-full bg-transparent py-16 md:py-32 border-t border-white/10 relative overflow-hidden z-10">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        <div className="w-[500px] h-[500px] bg-banana/30 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
            Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-banana to-yellow-600">innovate?</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-12 font-light text-balance">
            Available for remote work immediately. Let's build robust IoT systems and responsive applications together.
          </p>

          <div className="flex flex-col md:flex-row justify-center items-center gap-6">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={mailLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 rounded-full bg-banana text-black font-bold text-lg hover:bg-banana-400 transition-colors duration-300 flex items-center gap-2 shadow-[0_0_30px_-5px_rgba(250,204,21,0.5)]"
            >
              Email Me
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, backgroundColor: "rgba(250,204,21,0.1)" }}
              whileTap={{ scale: 0.95 }}
              href="tel:+917083681050"
              className="px-10 py-5 rounded-full bg-white/5 backdrop-blur-md text-white font-semibold text-lg border border-black/20 hover:border-banana hover:text-yellow-600 transition-all duration-300 flex items-center gap-2 shadow-xl"
            >
              +91 7083681050
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-32 pt-8 border-t border-white/10 text-gray-400 text-sm flex flex-col md:flex-row justify-between items-center"
        >
          <p>&copy; {new Date().getFullYear()} Raj Wankhade. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
