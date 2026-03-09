import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const Hero = () => {
  return (
    <section className="relative h-[90vh] flex items-center overflow-hidden bg-[#E4E3E0]">
      {/* Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-[40vw] font-black italic tracking-tighter text-black leading-none"
        >
          SNEAKS
        </motion.h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block text-[#FF6321] font-bold tracking-widest text-sm mb-4 uppercase">New Arrival 2026</span>
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-black leading-[0.9] mb-6 uppercase italic">
            Step Into <br />
            <span className="text-[#FF6321]">The Future.</span>
          </h2>
          <p className="text-lg text-black/60 max-w-md mb-8 font-medium">
            Engineered for performance, designed for the street. Experience the ultimate fusion of style and technology.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              to="/products" 
              className="bg-black text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-[#FF6321] transition-all group"
            >
              SHOP NOW <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/products?category=Lifestyle" 
              className="bg-transparent border-2 border-black text-black px-8 py-4 rounded-full font-bold hover:bg-black hover:text-white transition-all"
            >
              VIEW LIFESTYLE
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative"
        >
          <div className="relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000" 
              alt="Hero Sneaker" 
              className="w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)] hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#FF6321]/10 rounded-full blur-3xl -z-10"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
