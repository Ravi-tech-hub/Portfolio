import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-2">
            <Mail className="text-accent" />
            Get In Touch
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <p className="text-gray-300 text-lg">
                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-gray-300">
                  <div className="p-3 bg-secondary/50 rounded-lg text-accent">
                    <Mail size={20} />
                  </div>
                  <a href={`mailto:${resumeData.personalInfo.email}`} className="hover:text-accent transition-colors">
                    {resumeData.personalInfo.email}
                  </a>
                </div>
                
                <div className="flex items-center gap-4 text-gray-300">
                  <div className="p-3 bg-secondary/50 rounded-lg text-accent">
                    <Phone size={20} />
                  </div>
                  <span>{resumeData.personalInfo.phone}</span>
                </div>
                
                <div className="flex items-center gap-4 text-gray-300">
                  <div className="p-3 bg-secondary/50 rounded-lg text-accent">
                    <MapPin size={20} />
                  </div>
                  <span>{resumeData.personalInfo.location}</span>
                </div>
              </div>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="bg-secondary/50 border border-white/5 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all placeholder:text-gray-500"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="bg-secondary/50 border border-white/5 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all placeholder:text-gray-500"
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full bg-secondary/50 border border-white/5 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all placeholder:text-gray-500"
              />
              <textarea
                rows="4"
                placeholder="Message"
                className="w-full bg-secondary/50 border border-white/5 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all placeholder:text-gray-500 resize-none"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-accent text-primary font-semibold py-3 rounded-lg hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
