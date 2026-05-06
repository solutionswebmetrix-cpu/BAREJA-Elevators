import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineShieldCheck, HiOutlineSpeakerphone, HiOutlineLightningBolt, HiOutlineClock } from 'react-icons/hi';
import { features } from '../data/content';

const iconMap = {
  Shield: HiOutlineShieldCheck,
  VolumeX: HiOutlineSpeakerphone,
  Leaf: HiOutlineLightningBolt,
  Clock: HiOutlineClock,
};

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-[#f5f5f7] relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="text-[#4a90e2] tracking-[0.3em] uppercase text-xs font-bold mb-4">Why Bareja?</h4>
            <h2 className="text-4xl md:text-6xl font-luxury text-[#1d1d1f] mb-8 leading-tight">
              Futuristic Tech <br />
              <span className="text-[#1d1d1f]/40 italic">Meets Luxury Design</span>
            </h2>
            <p className="text-[#1d1d1f]/60 text-lg mb-10 leading-relaxed font-medium">
              We don't just build elevators; we engineer the future of luxury movement. 
              Our systems are integrated with smart technology and high-end materials.
            </p>
            <button className="bg-[#4a90e2] text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-[#357abd] transition-all">
              Download Brochure
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = iconMap[feature.icon] || HiOutlineShieldCheck;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card p-8 border-black/5 hover:border-[#4a90e2]/30 transition-all group"
                >
                  <div className="w-14 h-14 rounded-full bg-[#4a90e2]/10 flex items-center justify-center mb-6 group-hover:bg-[#4a90e2]/20 transition-colors">
                    <Icon className="text-3xl text-[#4a90e2]" />
                  </div>
                  <h3 className="text-xl font-luxury text-[#1d1d1f] mb-3">{feature.title}</h3>
                  <p className="text-[#1d1d1f]/40 text-sm leading-relaxed font-bold">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
