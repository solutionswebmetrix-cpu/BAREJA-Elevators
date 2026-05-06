import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlinePhone, HiOutlineMail, HiOutlineLocationMarker } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#4a90e2]/5 blur-[150px] rounded-full" />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="text-[#4a90e2] tracking-[0.3em] uppercase text-xs font-bold mb-4">Contact Us</h4>
            <h2 className="text-4xl md:text-6xl font-luxury text-[#1d1d1f] mb-8 leading-tight">
              Begin Your <br />
              <span className="text-[#1d1d1f]/40 italic">Luxury Journey</span>
            </h2>
            <p className="text-[#1d1d1f]/60 text-lg mb-12 max-w-md font-medium">
              Whether you're looking for a bespoke home lift or a large-scale commercial installation, our experts are here to help.
            </p>

            <div className="space-y-8">
              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center text-[#4a90e2] group-hover:bg-[#4a90e2] group-hover:text-white transition-all">
                  <HiOutlinePhone className="text-2xl" />
                </div>
                <div>
                  <p className="text-[#1d1d1f]/40 text-xs uppercase tracking-widest mb-1 font-bold">Call Us</p>
                  <p className="text-[#1d1d1f] text-xl font-luxury">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center text-[#4a90e2] group-hover:bg-[#4a90e2] group-hover:text-white transition-all">
                  <HiOutlineMail className="text-2xl" />
                </div>
                <div>
                  <p className="text-[#1d1d1f]/40 text-xs uppercase tracking-widest mb-1 font-bold">Email Us</p>
                  <p className="text-[#1d1d1f] text-xl font-luxury">luxury@barejaelevators.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center text-[#4a90e2] group-hover:bg-[#4a90e2] group-hover:text-white transition-all">
                  <HiOutlineLocationMarker className="text-2xl" />
                </div>
                <div>
                  <p className="text-[#1d1d1f]/40 text-xs uppercase tracking-widest mb-1 font-bold">Visit Us</p>
                  <p className="text-[#1d1d1f] text-xl font-luxury">Sky Tower, Level 42, New Delhi</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex space-x-4">
              <button className="flex items-center space-x-2 bg-[#25D366] text-white px-6 py-3 rounded-full hover:scale-105 transition-transform">
                <FaWhatsapp className="text-xl" />
                <span>WhatsApp Now</span>
              </button>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card p-10 border-black/5 bg-white shadow-xl"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[#1d1d1f]/40 text-[10px] uppercase tracking-widest ml-4 font-bold">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-[#f5f5f7] border border-black/5 rounded-full px-6 py-4 text-[#1d1d1f] focus:outline-none focus:border-[#4a90e2] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[#1d1d1f]/40 text-[10px] uppercase tracking-widest ml-4 font-bold">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 00000 00000"
                    className="w-full bg-[#f5f5f7] border border-black/5 rounded-full px-6 py-4 text-[#1d1d1f] focus:outline-none focus:border-[#4a90e2] transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[#1d1d1f]/40 text-[10px] uppercase tracking-widest ml-4 font-bold">Email Address</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="w-full bg-[#f5f5f7] border border-black/5 rounded-full px-6 py-4 text-[#1d1d1f] focus:outline-none focus:border-[#4a90e2] transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[#1d1d1f]/40 text-[10px] uppercase tracking-widest ml-4 font-bold">Elevator Type</label>
                <select className="w-full bg-[#f5f5f7] border border-black/5 rounded-full px-6 py-4 text-[#1d1d1f]/60 focus:outline-none focus:border-[#4a90e2] transition-all appearance-none">
                  <option>Select Type</option>
                  <option>Home Elevator</option>
                  <option>Passenger Elevator</option>
                  <option>Glass/Capsule Elevator</option>
                  <option>Commercial Lift</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[#1d1d1f]/40 text-[10px] uppercase tracking-widest ml-4 font-bold">Your Message</label>
                <textarea
                  rows="4"
                  placeholder="Tell us about your project..."
                  className="w-full bg-[#f5f5f7] border border-black/5 rounded-3xl px-6 py-4 text-[#1d1d1f] focus:outline-none focus:border-[#4a90e2] transition-all"
                ></textarea>
              </div>

              <button type="submit" className="bg-[#4a90e2] text-white w-full py-5 rounded-full text-sm uppercase tracking-[0.3em] font-bold hover:bg-[#357abd] transition-all">
                Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
