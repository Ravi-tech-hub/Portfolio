import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-transparent">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-accent/20 rounded-full blur-3xl -z-10 opacity-50 pointer-events-none"></div>

          <h2 className="text-accent font-medium text-lg mb-4 tracking-wide uppercase">Hello, I'm</h2>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              {resumeData.personalInfo.name}
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
            {resumeData.personalInfo.role}
          </p>
          <p className="text-gray-400 mb-10 max-w-lg mx-auto leading-relaxed">
            {resumeData.personalInfo.about}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="px-8 py-3 bg-accent text-primary font-bold rounded-full hover:bg-accent/90 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg shadow-accent/20"
            >
              View Projects <ArrowRight size={20} />
            </a>
            <a
              href="https://drive.google.com/file/d/1eoz_Hvj3X-S6BSHzzDZ5-Pi19TkMuiV3/view?usp=sharing"
              className="px-8 py-3 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 backdrop-blur-sm"
            >
              Download CV <FileText size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
