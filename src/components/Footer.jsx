import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const Footer = () => {
  return (
    <footer className="bg-secondary py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
        <div className="text-gray-400 text-sm mb-4 md:mb-0">
          © {new Date().getFullYear()} {resumeData.personalInfo.name}. All rights reserved.
        </div>
        
        <div className="flex space-x-6">
          <a href={resumeData.personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors">
            <Github size={20} />
          </a>
          <a href={resumeData.personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors">
            <Linkedin size={20} />
          </a>
          <a href={`mailto:${resumeData.personalInfo.email}`} className="text-gray-400 hover:text-accent transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
