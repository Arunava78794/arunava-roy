import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';
import { ShoppingBag, ChevronLeft, Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = PRODUCTS.find(p => p.id === id);

  const [selectedSize, setSelectedSize] = useState('10');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [isAdding, setIsAdding] = useState(false);

  if (!product) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/products" className="text-[#FF6321] font-bold">Back to Shop</Link>
      </div>
    );
  }

  const sizes = ['7', '8', '9', '10', '11', '12'];

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product, selectedSize);
    setTimeout(() => {
      setIsAdding(false);
      // Optional: navigate to cart or show toast
    }, 1000);
  };

  return (
    <div className="pt-24 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-black/40 font-bold hover:text-black transition-colors mb-8"
        >
          <ChevronLeft size={20} /> BACK
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="aspect-square rounded-3xl overflow-hidden bg-[#F5F5F5] border border-black/5">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-[#F5F5F5] border border-black/5 cursor-pointer hover:border-black transition-all">
                  <img src={product.image} alt="" className="w-full h-full object-cover opacity-50 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-black text-white text-[10px] font-black tracking-widest uppercase px-2 py-1 rounded">
                  {product.category}
                </span>
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <span className="text-black/40 text-xs font-bold ml-1">(128 Reviews)</span>
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-black uppercase italic leading-none mb-4">
                {product.name}
              </h1>
              <p className="text-3xl font-bold text-black">${product.price}</p>
            </div>

            <p className="text-lg text-black/60 mb-10 font-medium leading-relaxed">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mb-8">
              <h3 className="text-sm font-black uppercase tracking-widest mb-4">Select Color</h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-full border-2 font-bold text-sm transition-all ${
                      selectedColor === color 
                        ? 'border-black bg-black text-white' 
                        : 'border-black/10 text-black/60 hover:border-black/30'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-black uppercase tracking-widest">Select Size (US)</h3>
                <button className="text-xs font-bold text-black/40 underline hover:text-black">Size Guide</button>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-12 rounded-xl border-2 font-bold transition-all ${
                      selectedSize === size 
                        ? 'border-black bg-black text-white' 
                        : 'border-black/10 text-black/60 hover:border-black/30'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button 
                onClick={handleAddToCart}
                disabled={isAdding}
                className={`flex-1 h-16 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all active:scale-95 ${
                  isAdding ? 'bg-emerald-500 text-white' : 'bg-[#FF6321] text-white hover:bg-black'
                }`}
              >
                {isAdding ? (
                  <>ADDED TO CART</>
                ) : (
                  <>
                    <ShoppingBag size={20} /> ADD TO CART
                  </>
                )}
              </button>
              <button className="h-16 px-8 rounded-2xl border-2 border-black font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                WISHLIST
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-black/5">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#F5F5F5] rounded-lg text-black">
                  <Truck size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase">Free Shipping</h4>
                  <p className="text-[10px] text-black/40 font-bold">On orders over $150</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#F5F5F5] rounded-lg text-black">
                  <RotateCcw size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase">30 Day Returns</h4>
                  <p className="text-[10px] text-black/40 font-bold">Hassle-free exchange</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#F5F5F5] rounded-lg text-black">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase">Authentic</h4>
                  <p className="text-[10px] text-black/40 font-bold">100% Genuine Sneaks</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Details Tabs / Content */}
        <div className="mt-24">
          <div className="border-b border-black/5 mb-12">
            <button className="px-8 py-4 border-b-4 border-[#FF6321] font-black uppercase tracking-widest text-sm italic">Product Details</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-black uppercase italic mb-6">The Breakdown</h3>
              <p className="text-black/60 font-medium leading-relaxed mb-6">
                {product.description} Every element of the {product.name} has been meticulously crafted to provide the ultimate experience. From the high-traction outsole to the breathable upper, no detail has been overlooked.
              </p>
              <ul className="space-y-3">
                {product.details.map((detail, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-bold text-black/80">
                    <div className="w-1.5 h-1.5 bg-[#FF6321] rounded-full"></div>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#F5F5F5] p-8 rounded-3xl">
              <h3 className="text-xl font-black uppercase italic mb-6">Shipping & Returns</h3>
              <p className="text-sm text-black/60 font-medium leading-relaxed">
                Standard shipping takes 3-5 business days. Express shipping available at checkout. Returns are accepted within 30 days of purchase in original, unworn condition with tags attached.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
