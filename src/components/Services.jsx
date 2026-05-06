import React from 'react';
import { motion } from 'framer-motion';
import { services } from '../data/content';
import { HiOutlineCog, HiOutlineAdjustments, HiOutlineRefresh, HiOutlineLightningBolt } from 'react-icons/hi';

const iconMap = {
  Settings: HiOutlineCog,
  Wrench: HiOutlineAdjustments,
  RefreshCw: HiOutlineRefresh,
  Zap: HiOutlineLightningBolt,
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 border border-[#4a90e2] rounded-full -translate-y-1/2 translate-x-1/2" />
      </div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h4 className="text-[#4a90e2] tracking-[0.3em] uppercase text-xs font-bold mb-4">Our Expertise</h4>
          <h2 className="text-4xl md:text-6xl font-luxury text-[#1d1d1f] mb-6">Comprehensive Solutions</h2>
          <p className="text-[#1d1d1f]/40 max-w-2xl mx-auto uppercase tracking-widest text-xs font-bold">
            End-to-end services tailored for the most demanding architectural requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || HiOutlineCog;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative p-1 rounded-3xl bg-gradient-to-b from-black/5 to-transparent hover:from-[#4a90e2]/50 transition-all duration-500"
              >
                <div className="bg-white rounded-[22px] p-10 h-full transition-colors group-hover:bg-[#f5f5f7]">
                  <div className="text-4xl text-[#4a90e2] mb-8 group-hover:scale-110 transition-transform duration-500">
                    <Icon />
                  </div>
                  <h3 className="text-2xl font-luxury text-[#1d1d1f] mb-4 group-hover:text-[#4a90e2] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[#1d1d1f]/40 text-sm leading-relaxed mb-8 font-bold">
                    {service.description}
                  </p>
                  <div className="w-12 h-[1px] bg-[#4a90e2]/30 group-hover:w-full transition-all duration-500" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
