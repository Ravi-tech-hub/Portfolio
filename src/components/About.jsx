import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const About = () => {
  return (
    <section id="about" className="py-20 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-2">
            <BookOpen className="text-accent" />
            About Me & Education
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-gray-300 leading-relaxed text-lg">
                {resumeData.personalInfo.about}
              </p>
              
              <div className="bg-primary/50 p-6 rounded-lg border border-white/5">
                <h3 className="text-xl font-semibold text-white mb-4">Position of Responsibility</h3>
                <ul className="space-y-3">
                  {resumeData.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <span className="text-accent mt-1">•</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              {resumeData.education.map((edu, index) => (
                <div 
                  key={index}
                  className="bg-primary/50 p-6 rounded-lg border border-white/5 hover:border-accent/30 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-lg text-accent">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white">{edu.institution}</h4>
                      <p className="text-accent">{edu.degree}</p>
                      <div className="flex justify-between items-center mt-2 text-sm text-gray-400">
                        <span>{edu.year}</span>
                        <span>{edu.grade}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{edu.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
