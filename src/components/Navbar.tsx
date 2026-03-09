import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const { cartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-black tracking-tighter text-black italic">SNEAKS.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/products" className="text-sm font-medium text-black/60 hover:text-black transition-colors">SHOP ALL</Link>
            <Link to="/products?category=Running" className="text-sm font-medium text-black/60 hover:text-black transition-colors">RUNNING</Link>
            <Link to="/products?category=Basketball" className="text-sm font-medium text-black/60 hover:text-black transition-colors">BASKETBALL</Link>
            <Link to="/products?category=Lifestyle" className="text-sm font-medium text-black/60 hover:text-black transition-colors">LIFESTYLE</Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-black/60 hover:text-black transition-colors">
              <Search size={20} />
            </button>
            <Link to="/cart" className="p-2 text-black/60 hover:text-black transition-colors relative">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-[#FF6321] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button 
              className="md:hidden p-2 text-black/60 hover:text-black transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-black/5 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <Link to="/products" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold text-black">SHOP ALL</Link>
              <Link to="/products?category=Running" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold text-black">RUNNING</Link>
              <Link to="/products?category=Basketball" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold text-black">BASKETBALL</Link>
              <Link to="/products?category=Lifestyle" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold text-black">LIFESTYLE</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
