import React from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/content';

const ProductCard = ({ product, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-3xl bg-white border border-black/5 hover:border-[#4a90e2]/30 transition-all duration-500 shadow-lg hover:shadow-2xl"
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60" />
      </div>

      <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <h3 className="text-2xl font-luxury text-[#1d1d1f] mb-2 group-hover:text-[#4a90e2] transition-colors">
          {product.title}
        </h3>
        <p className="text-[#1d1d1f]/60 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2 font-medium">
          {product.description}
        </p>
        <button className="text-[#4a90e2] text-xs uppercase tracking-[0.2em] font-bold flex items-center group/btn">
          Explore Features
          <span className="ml-2 transform group-hover/btn:translate-x-2 transition-transform duration-300">→</span>
        </button>
      </div>

      {/* Shine Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-[#4a90e2]/5 to-transparent skew-x-[-25deg] group-hover:left-[150%] transition-all duration-1000" />
      </div>
    </motion.div>
  );
};

const Products = () => {
  return (
    <section id="products" className="py-24 bg-[#f5f5f7]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4 md:space-y-0">
          <div>
            <h4 className="text-[#4a90e2] tracking-[0.3em] uppercase text-xs font-bold mb-4">Our Collection</h4>
            <h2 className="text-4xl md:text-6xl font-luxury text-[#1d1d1f] leading-tight">
              Masterpieces of <br />
              Vertical Engineering
            </h2>
          </div>
          <p className="text-[#1d1d1f]/40 max-w-sm text-xs uppercase tracking-widest leading-relaxed font-bold">
            From residential luxury to commercial power, our elevators are designed for those who demand the best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
