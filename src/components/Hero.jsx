import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';

// Import local images
import hero1 from '../assets/images/glass-capsule-elevator-lift-luxury-hotel-buildingmodern-glass-elevator-upper-floors-hig_85672-6876.jpg';
import hero2 from '../assets/images/modern-metal-elevator-design-idea-3d-rendering_926199-3484547.jpg';
import hero3 from '../assets/images/realistic-empty-elevator-hall-interior-with-waiting-lift-marble-floor-ceiling-window-grey-walls-3d-render_268321-2091.jpg';

const heroSlides = [
  { image: hero1 },
  { image: hero2 },
  { image: hero3 },
];

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        className="h-full w-full"
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full w-full">
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-luxury-black z-10" />
              
              {/* Image */}
              <img
                src={slide.image}
                alt="Luxury Elevator"
                className="h-full w-full object-cover scale-110 animate-ken-burns"
              />

              {/* Content Removed as requested */}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-luxury-gold to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
