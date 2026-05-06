import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const projectData = [
  {
    title: "The Golden Villa",
    location: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
    category: "Residential"
  },
  {
    title: "Grand Plaza Hotel",
    location: "London, UK",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000&auto=format&fit=crop",
    category: "Commercial"
  },
  {
    title: "Modern Tech Hospital",
    location: "Singapore",
    image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=1000&auto=format&fit=crop",
    category: "Healthcare"
  },
  {
    title: "Corporate Tower X",
    location: "New York, USA",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
    category: "Corporate"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end">
          <div>
            <h4 className="text-[#4a90e2] tracking-[0.3em] uppercase text-xs font-bold mb-4">Portfolio</h4>
            <h2 className="text-4xl md:text-6xl font-luxury text-[#1d1d1f]">Global Landmarks</h2>
          </div>
          <div className="flex space-x-4 mt-8 md:mt-0">
            <div className="swiper-button-prev-custom cursor-pointer w-12 h-12 rounded-full border border-black/10 flex items-center justify-center text-[#1d1d1f] hover:border-[#4a90e2] hover:text-[#4a90e2] transition-all">
              ←
            </div>
            <div className="swiper-button-next-custom cursor-pointer w-12 h-12 rounded-full border border-black/10 flex items-center justify-center text-[#1d1d1f] hover:border-[#4a90e2] hover:text-[#4a90e2] transition-all">
              →
            </div>
          </div>
        </div>
      </div>

      <div className="pl-6 md:pl-24">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={1.2}
          navigation={{
            prevEl: '.swiper-button-prev-custom',
            nextEl: '.swiper-button-next-custom',
          }}
          breakpoints={{
            768: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.2 },
          }}
          className="project-swiper"
        >
          {projectData.map((project, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative aspect-[16/10] group overflow-hidden rounded-2xl"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1f]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 p-8 translate-y-8 group-hover:translate-y-0 transition-all duration-500 opacity-0 group-hover:opacity-100">
                  <span className="text-[#4a90e2] text-xs uppercase tracking-widest mb-2 block font-bold">{project.category}</span>
                  <h3 className="text-2xl font-luxury text-white mb-1">{project.title}</h3>
                  <p className="text-white/60 text-sm font-medium">{project.location}</p>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Projects;
