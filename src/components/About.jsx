import React from 'react';
import { motion } from 'framer-motion';
import aboutImg from '../assets/images/modern-metal-elevator-design-idea-3d-rendering_926199-3484547.jpg';

const stats = [
  { label: 'Years Experience', value: '25+' },
  { label: 'Global Projects', value: '500+' },
  { label: 'Happy Clients', value: '1000+' },
  { label: 'Cities Served', value: '50+' },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-[#4a90e2]/5 blur-[120px] rounded-full" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="text-[#4a90e2] tracking-[0.3em] uppercase text-xs font-bold mb-4">Our Legacy</h4>
            <h2 className="text-4xl md:text-6xl font-luxury text-[#1d1d1f] mb-8 leading-tight">
              Crafting Elevations <br />
              <span className="text-[#1d1d1f]/40 italic">That Elevate Status</span>
            </h2>
            <p className="text-[#1d1d1f]/70 text-lg mb-12 leading-relaxed max-w-xl font-medium">
              Since our inception, Bareja Elevators has been at the forefront of luxury vertical mobility. 
              We blend German engineering precision with cinematic aesthetics to create more than just 
              lifts—we create experiences.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-3xl md:text-4xl font-luxury text-[#4a90e2] mb-2">{stat.value}</div>
                  <div className="text-[#1d1d1f]/40 text-xs uppercase tracking-widest font-bold">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Image with Floating Effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border border-black/5 aspect-[4/5]">
              <img
                src={aboutImg}
                alt="Luxury Elevator Interior"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border-t-2 border-r-2 border-[#4a90e2]/30 rounded-tr-3xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-2 border-l-2 border-[#4a90e2]/30 rounded-bl-3xl" />
            
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-10 right-10 z-20 glass-card p-6 border-[#4a90e2]/30 bg-white"
            >
              <p className="text-[#4a90e2] text-sm font-bold">Certified Excellence</p>
              <p className="text-[#1d1d1f]/40 text-[10px] uppercase font-bold tracking-widest">German Standards ISO 9001</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
