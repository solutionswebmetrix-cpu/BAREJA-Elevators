import React from 'react';
import { motion } from 'framer-motion';

// Import local images for gallery
import img1 from '../assets/images/elevator-building_1150-10723.jpg';
import img2 from '../assets/images/glass-capsule-elevator-lift-luxury-hotel-buildingmodern-glass-elevator-upper-floors-hig_85672-6876.jpg';
import img3 from '../assets/images/elevator-engineering-vertical-transport-solutions_1247965-105550.jpg';
import img4 from '../assets/images/empty-glass-elevator-cabin-with-transparent-walls_107791-1319.jpg';
import img5 from '../assets/images/cargo-elevators-with-closed-open-doors-hallway_107791-5408.jpg';
import img6 from '../assets/images/lift-platform-with-hydraulic-system-elevated-industry-work-high-boom-lift_73110-9458.jpg';

const images = [img1, img2, img3, img4, img5, img6];

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h4 className="text-[#4a90e2] tracking-[0.3em] uppercase text-xs font-bold mb-4">Visual Excellence</h4>
          <h2 className="text-4xl md:text-6xl font-luxury text-[#1d1d1f] mb-6">Interactive Gallery</h2>
          <div className="w-24 h-[1px] bg-[#4a90e2] mx-auto" />
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden rounded-2xl cursor-pointer"
            >
              <img
                src={src}
                alt={`Gallery ${index}`}
                className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-luxury-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white text-xs uppercase tracking-[0.3em] font-bold border border-white/40 px-6 py-2 backdrop-blur-sm">
                  View Detail
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
