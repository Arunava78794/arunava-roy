import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, CATEGORIES } from '../constants';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="pt-16">
      <Hero />

      {/* Categories Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-[#FF6321] font-bold tracking-widest text-sm uppercase">Curated</span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-black uppercase italic">Categories</h2>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((category, index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link 
                  to={`/products?category=${category}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-black"
                >
                  <img 
                    src={`https://images.unsplash.com/photo-${index === 0 ? '1542291026-7eec264c27ff' : index === 1 ? '1549298916-b41d501d3772' : index === 2 ? '1525966222134-fcfa99b8ae77' : '1606107557195-0e29a4b5b4aa'}?auto=format&fit=crop&q=80&w=600`}
                    alt={category}
                    className="w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-40 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <h3 className="text-2xl font-black text-white uppercase italic tracking-tight mb-2">{category}</h3>
                    <span className="text-white/60 text-sm font-bold flex items-center gap-2 group-hover:text-white transition-colors">
                      EXPLORE <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-[#FF6321] font-bold tracking-widest text-sm uppercase">Selected</span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-black uppercase italic">Featured Drops</h2>
            </div>
            <Link to="/products" className="text-black font-bold flex items-center gap-2 hover:text-[#FF6321] transition-colors">
              VIEW ALL <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story / Promo */}
      <section className="py-24 bg-black overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#FF6321]/20 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase italic leading-none mb-8">
              More Than Just <br />
              <span className="text-[#FF6321]">A Sneaker.</span>
            </h2>
            <p className="text-xl text-white/60 mb-10 leading-relaxed">
              Sneaks is a movement. We blend high-performance engineering with the raw energy of street culture. Every pair is a statement of intent.
            </p>
            <Link 
              to="/products" 
              className="inline-block bg-white text-black px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-[#FF6321] hover:text-white transition-all"
            >
              Join The Movement
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
