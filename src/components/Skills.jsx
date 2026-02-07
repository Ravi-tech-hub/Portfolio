import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Globe, Cpu, Wrench, Users } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const SkillCategory = ({ title, skills, icon: Icon }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-secondary/50 p-6 rounded-lg border border-white/5 hover:border-accent/30 transition-all"
  >
    <div className="flex items-center gap-3 mb-4">
      <Icon className="text-accent" size={24} />
      <h3 className="text-xl font-semibold text-white">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, idx) => (
        <span 
          key={idx}
          className="px-3 py-1 bg-primary/50 text-gray-300 text-sm rounded-full border border-white/5 hover:border-accent/30 hover:text-accent transition-colors"
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

const Skills = () => {
  const iconMap = {
    programming: Code,
    webDev: Globe,
    databases: Database,
    tools: Wrench,
    core: Cpu,
    soft: Users
  };

  const categoryTitles = {
    programming: "Programming Languages",
    webDev: "Web Development",
    databases: "Databases",
    tools: "Tools & Platforms",
    core: "Core Concepts",
    soft: "Soft Skills"
  };

  return (
    <section id="skills" className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-2">
            <Cpu className="text-accent" />
            Skills
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(resumeData.skills).map(([key, skills]) => (
              <SkillCategory
                key={key}
                title={categoryTitles[key] || key}
                skills={skills}
                icon={iconMap[key] || Code}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
