import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ExternalLink, Github, Layers } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-2">
            <Briefcase className="text-accent" />
            Projects
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resumeData.projects.map((project, index) => {
              const Icon = project.icon || Layers;
              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-primary/50 rounded-xl overflow-hidden border border-white/5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10 transition-all flex flex-col h-full group"
                >
                  <div className="p-6 flex-grow">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-accent/10 rounded-lg text-accent">
                        <Icon size={24} />
                      </div>
                      <div className="flex gap-2">
                        <a href={resumeData.personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                          <Github size={20} />
                        </a>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-accent text-sm mb-4">{project.tech}</p>
                    <p className="text-gray-300 text-sm mb-6">
                      {project.description}
                    </p>
                    
                    <ul className="space-y-2">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-gray-400">
                          <span className="text-accent mt-0.5">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
