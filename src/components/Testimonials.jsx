import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { testimonials } from '../data/content';
import { HiOutlineChatAlt2 } from 'react-icons/hi';
import 'swiper/css';
import 'swiper/css/pagination';

const Testimonials = () => {
  return (
    <section className="py-24 bg-[#f5f5f7] relative overflow-hidden">
      {/* Decorative quotes background */}
      <div className="absolute top-10 left-10 text-[20rem] font-serif text-black/5 pointer-events-none select-none leading-none">
        “
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h4 className="text-[#4a90e2] tracking-[0.3em] uppercase text-xs font-bold mb-4">Voices of Trust</h4>
          <h2 className="text-4xl md:text-6xl font-luxury text-[#1d1d1f] mb-6">Client Experiences</h2>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="testimonial-swiper pb-16"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-10 h-full flex flex-col justify-between border-black/5 hover:border-[#4a90e2]/20 transition-all duration-500 bg-white"
              >
                <div>
                  <div className="text-[#4a90e2] text-4xl mb-6">
                    <HiOutlineChatAlt2 />
                  </div>
                  <p className="text-[#1d1d1f]/70 text-lg italic leading-relaxed mb-8 font-medium">
                    "{testimonial.content}"
                  </p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4a90e2] to-[#6eb0f5] flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-[#1d1d1f] font-luxury text-lg">{testimonial.name}</h4>
                    <p className="text-[#1d1d1f]/40 text-xs uppercase tracking-widest font-bold">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
