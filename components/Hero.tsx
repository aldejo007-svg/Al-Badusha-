import React from 'react';
import { ShoppingCart, Moon, Star } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-r from-gray-50 via-gray-100 to-gray-200 overflow-hidden border-b border-gray-200">
      {/* Background Pattern Effect */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#065f46 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      
      <div className="container mx-auto px-4 py-8 md:py-16 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 relative z-10">
        
        {/* Brand Logo - 8 Pointed Star Geometry */}
        <div className="relative w-32 h-32 md:w-40 md:h-40 flex-shrink-0 flex items-center justify-center group cursor-default transition-transform hover:scale-105 duration-500">
          {/* Outer Star */}
          <div className="absolute inset-0 bg-white border-[3px] border-gold-400 rotate-0 shadow-sm rounded-sm"></div>
          <div className="absolute inset-0 bg-white border-[3px] border-gold-400 rotate-45 shadow-sm rounded-sm"></div>
          
          {/* Inner Content */}
          <div className="relative z-10 flex flex-col items-center justify-center pb-1">
             <div className="text-emerald-700 mb-1 drop-shadow-sm">
               <Moon className="w-10 h-10 md:w-14 md:h-14 fill-current" />
             </div>
             <div className="h-0.5 w-10 bg-gold-400 mb-1 rounded-full"></div>
             <div className="flex gap-1">
                <Star className="w-2.5 h-2.5 text-gold-500 fill-current" />
                <Star className="w-3.5 h-3.5 text-gold-500 fill-current" />
                <Star className="w-2.5 h-2.5 text-gold-500 fill-current" />
             </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h1 className="text-2xl md:text-5xl font-serif font-bold text-emerald-900 tracking-wide mb-3 md:mb-4 drop-shadow-sm leading-tight">
            AL-BADHUSHA ISLAMIC SHOP
          </h1>
          
          <h2 className="text-lg md:text-3xl text-gray-900 font-sans font-light tracking-[0.15em] md:tracking-[0.25em] uppercase mb-4 md:mb-6">
            Online Shopping
          </h2>
          
          <div className="inline-flex items-center gap-3 text-emerald-800 font-semibold text-base md:text-xl bg-white/60 backdrop-blur-sm px-6 py-2 rounded-full border border-emerald-100 shadow-sm">
            <span>Delivery Available</span>
            <ShoppingCart className="w-5 h-5 md:w-6 md:h-6 text-emerald-600" />
          </div>
        </div>
        
      </div>
      
      {/* Decorative Sparkle */}
      <div className="absolute bottom-6 right-6 opacity-40">
         <Star className="w-8 h-8 text-gold-400 animate-pulse" />
      </div>
      <div className="absolute top-6 left-6 opacity-30 hidden md:block">
         <Star className="w-6 h-6 text-gold-400" />
      </div>
    </div>
  );
};

export default Hero;