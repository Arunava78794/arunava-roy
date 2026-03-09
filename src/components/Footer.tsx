import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="text-3xl font-black tracking-tighter italic">SNEAKS.</Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Pushing the boundaries of footwear design since 2026. We believe in the power of movement and the art of the street.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-[#FF6321] transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-[#FF6321] transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-[#FF6321] transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-[#FF6321] transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest">Shop</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><Link to="/products" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link to="/products?category=Running" className="hover:text-white transition-colors">Running</Link></li>
              <li><Link to="/products?category=Basketball" className="hover:text-white transition-colors">Basketball</Link></li>
              <li><Link to="/products?category=Lifestyle" className="hover:text-white transition-colors">Lifestyle</Link></li>
              <li><Link to="/products?category=Skateboarding" className="hover:text-white transition-colors">Skateboarding</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest">Support</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Order Status</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Delivery</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Payment Options</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest">Newsletter</h4>
            <p className="text-white/50 text-sm mb-4">Join the Sneaks club for exclusive drops and news.</p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/10 border border-white/20 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-[#FF6321] transition-colors"
              />
              <button className="bg-[#FF6321] text-white py-3 rounded-lg font-bold hover:bg-white hover:text-black transition-all">
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">© 2026 SNEAKS INC. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6 text-white/30 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">CA Supply Chains Act</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
