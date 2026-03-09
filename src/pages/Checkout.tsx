import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';
import { ChevronLeft, CreditCard, Truck, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    phone: ''
  });

  const total = cartTotal + (cartTotal > 150 ? 0 : 15) + (cartTotal * 0.08);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="pt-32 pb-24 min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="p-8 bg-emerald-100 text-emerald-600 rounded-full mb-8"
        >
          <CheckCircle2 size={64} />
        </motion.div>
        <h2 className="text-4xl font-black italic uppercase tracking-tighter mb-4">Order Confirmed!</h2>
        <p className="text-black/40 font-bold mb-8 max-w-xs">Your sneaks are being prepared for shipment. Check your email for tracking details.</p>
        <Link 
          to="/" 
          className="bg-black text-white px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-[#FF6321] transition-all"
        >
          BACK TO HOME
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-black/40 font-bold hover:text-black transition-colors mb-8"
        >
          <ChevronLeft size={20} /> BACK TO BAG
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Checkout Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-black italic uppercase tracking-tight mb-12">Checkout</h1>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <section>
                <h2 className="text-lg font-black uppercase tracking-widest mb-6 flex items-center gap-2">
                  <span className="w-6 h-6 bg-black text-white text-[10px] flex items-center justify-center rounded-full">1</span>
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <input 
                    required
                    type="email" 
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-[#F5F5F5] border-2 border-transparent px-6 py-4 rounded-2xl font-bold focus:outline-none focus:border-black transition-all"
                  />
                  <input 
                    required
                    type="tel" 
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-[#F5F5F5] border-2 border-transparent px-6 py-4 rounded-2xl font-bold focus:outline-none focus:border-black transition-all"
                  />
                </div>
              </section>

              <section>
                <h2 className="text-lg font-black uppercase tracking-widest mb-6 flex items-center gap-2">
                  <span className="w-6 h-6 bg-black text-white text-[10px] flex items-center justify-center rounded-full">2</span>
                  Shipping Address
                </h2>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input 
                    required
                    type="text" 
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    className="w-full bg-[#F5F5F5] border-2 border-transparent px-6 py-4 rounded-2xl font-bold focus:outline-none focus:border-black transition-all"
                  />
                  <input 
                    required
                    type="text" 
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    className="w-full bg-[#F5F5F5] border-2 border-transparent px-6 py-4 rounded-2xl font-bold focus:outline-none focus:border-black transition-all"
                  />
                </div>
                <div className="space-y-4">
                  <input 
                    required
                    type="text" 
                    placeholder="Street Address"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="w-full bg-[#F5F5F5] border-2 border-transparent px-6 py-4 rounded-2xl font-bold focus:outline-none focus:border-black transition-all"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      required
                      type="text" 
                      placeholder="City"
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      className="w-full bg-[#F5F5F5] border-2 border-transparent px-6 py-4 rounded-2xl font-bold focus:outline-none focus:border-black transition-all"
                    />
                    <input 
                      required
                      type="text" 
                      placeholder="Zip Code"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({...formData, zipCode: e.target.value})}
                      className="w-full bg-[#F5F5F5] border-2 border-transparent px-6 py-4 rounded-2xl font-bold focus:outline-none focus:border-black transition-all"
                    />
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-lg font-black uppercase tracking-widest mb-6 flex items-center gap-2">
                  <span className="w-6 h-6 bg-black text-white text-[10px] flex items-center justify-center rounded-full">3</span>
                  Payment
                </h2>
                <div className="p-6 border-2 border-black rounded-3xl bg-[#F5F5F5]/50">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <CreditCard size={24} />
                      <span className="font-bold">Sneaks Pay</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-8 h-5 bg-blue-600 rounded"></div>
                      <div className="w-8 h-5 bg-orange-500 rounded"></div>
                    </div>
                  </div>
                  <p className="text-sm text-black/40 font-bold mb-6">
                    You will be redirected to our secure external payment partner to complete your transaction.
                  </p>
                  <a 
                    href="https://stripe.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[#FF6321] font-black uppercase tracking-widest text-xs flex items-center gap-1 hover:underline"
                  >
                    EXTERNAL PAYMENT LINK <ArrowRight size={14} />
                  </a>
                </div>
              </section>

              <button 
                type="submit"
                disabled={isProcessing}
                className={`w-full h-16 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all ${
                  isProcessing ? 'bg-black/20 cursor-not-allowed' : 'bg-black text-white hover:bg-[#FF6321]'
                }`}
              >
                {isProcessing ? 'PROCESSING...' : `PLACE ORDER • $${total.toFixed(2)}`}
              </button>
            </form>
          </motion.div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#F5F5F5] p-8 rounded-3xl sticky top-24">
              <h2 className="text-2xl font-black italic uppercase mb-8">Order Summary</h2>
              
              <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-white flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-black uppercase italic text-sm">{item.name}</h4>
                      <p className="text-xs font-bold text-black/40">Size: {item.selectedSize} | Qty: {item.quantity}</p>
                      <p className="font-bold text-sm mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-black/5">
                <div className="flex justify-between text-sm font-bold text-black/40">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-black/40">
                  <span>Shipping</span>
                  <span>{cartTotal > 150 ? 'FREE' : '$15.00'}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-black/40">
                  <span>Tax</span>
                  <span>${(cartTotal * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-black italic pt-4">
                  <span>Total</span>
                  <span className="text-[#FF6321]">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-12 space-y-4">
                <div className="flex items-center gap-3 text-black/40">
                  <Truck size={18} />
                  <span className="text-xs font-bold uppercase">Fast & Secure Delivery</span>
                </div>
                <div className="flex items-center gap-3 text-black/40">
                  <ShieldCheck size={18} />
                  <span className="text-xs font-bold uppercase">SSL Encrypted Checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
