import logoImg from '../assets/logo.png';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-black/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <img src={logoImg} alt="Bareja Logo" className="h-10 w-auto" />
              <div className="flex flex-col">
                <span className="text-xl font-luxury font-bold tracking-tighter text-[#1d1d1f]">BAREJA</span>
                <span className="text-[10px] tracking-[0.3em] text-[#4a90e2] uppercase -mt-1 font-bold">Elevators</span>
              </div>
            </div>
            <p className="text-[#1d1d1f]/60 text-sm leading-relaxed max-w-xs">
              Defining the future of luxury vertical mobility through German engineering and timeless design.
            </p>
            <div className="flex space-x-4">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-[#1d1d1f]/60 hover:border-[#4a90e2] hover:text-[#4a90e2] transition-all"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-luxury text-xl mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['About Us', 'Products', 'Projects', 'Gallery', 'Services'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 hover:text-luxury-gold text-sm transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-luxury text-xl mb-8">Products</h4>
            <ul className="space-y-4">
              {['Home Elevators', 'Glass Elevators', 'Passenger Lifts', 'Commercial Solutions', 'Hydraulic Systems'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 hover:text-luxury-gold text-sm transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-luxury text-xl mb-8">Newsletter</h4>
            <p className="text-white/40 text-sm mb-6">Subscribe to receive updates on luxury architecture and engineering.</p>
            <div className="relative">
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white text-sm focus:outline-none focus:border-luxury-gold transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-luxury-gold text-luxury-black px-6 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-luxury-gold-light transition-all">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/20 text-xs tracking-widest uppercase">
            © 2024 Bareja Elevators. All Rights Reserved.
          </p>
          <div className="flex space-x-8 text-[10px] text-white/20 uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-luxury-gold">Privacy Policy</a>
            <a href="#" className="hover:text-luxury-gold">Terms of Service</a>
            <a href="#" className="hover:text-luxury-gold">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
