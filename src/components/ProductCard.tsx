import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { motion } from 'motion/react';
import { ShoppingCart, ArrowUpRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white border border-black/5 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500"
    >
      {/* Image Container */}
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-[#F5F5F5]">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <span className="bg-white text-black px-4 py-2 rounded-full font-bold text-sm flex items-center gap-1">
            VIEW DETAILS <ArrowUpRight size={16} />
          </span>
        </div>
        <div className="absolute top-4 left-4">
          <span className="bg-black text-white text-[10px] font-black tracking-widest uppercase px-2 py-1 rounded">
            {product.category}
          </span>
        </div>
      </Link>

      {/* Info */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-xl font-black tracking-tight text-black hover:text-[#FF6321] transition-colors uppercase italic">
              {product.name}
            </h3>
          </Link>
          <span className="text-lg font-bold text-black">${product.price}</span>
        </div>
        <p className="text-sm text-black/50 line-clamp-2 mb-6 font-medium">
          {product.description}
        </p>
        
        <button 
          onClick={() => addToCart(product, '10')} // Default size for quick add
          className="w-full bg-black text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#FF6321] transition-all active:scale-95"
        >
          <ShoppingCart size={18} /> ADD TO CART
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
