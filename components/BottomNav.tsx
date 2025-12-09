import React from 'react';
import { Home, Grid, ShoppingBag, MessageCircle } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  cartCount: number;
  onCartClick: () => void;
  onChatClick: () => void;
  isChatOpen: boolean;
}

const BottomNav: React.FC<BottomNavProps> = ({ 
  activeTab, 
  onTabChange, 
  cartCount, 
  onCartClick, 
  onChatClick,
  isChatOpen
}) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50 px-6 py-3 pb-safe">
      <div className="flex justify-between items-center">
        <button 
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' && !isChatOpen ? 'text-emerald-700' : 'text-gray-400'}`}
        >
          <Home className={`w-6 h-6 ${activeTab === 'home' && !isChatOpen ? 'fill-current' : ''}`} />
          <span className="text-[10px] font-medium">Home</span>
        </button>
        
        <button 
          onClick={() => onTabChange('shop')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'shop' && !isChatOpen ? 'text-emerald-700' : 'text-gray-400'}`}
        >
          <Grid className={`w-6 h-6 ${activeTab === 'shop' && !isChatOpen ? 'fill-current' : ''}`} />
          <span className="text-[10px] font-medium">Shop</span>
        </button>

        <button 
          onClick={onCartClick}
          className="flex flex-col items-center gap-1 text-gray-400 relative transition-colors active:scale-95"
        >
          <div className="relative">
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-gold-500 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium">Cart</span>
        </button>

        <button 
          onClick={onChatClick}
          className={`flex flex-col items-center gap-1 transition-colors ${isChatOpen ? 'text-emerald-700' : 'text-gray-400'}`}
        >
           <MessageCircle className={`w-6 h-6 ${isChatOpen ? 'fill-current' : ''}`} />
           <span className="text-[10px] font-medium">Ask AI</span>
        </button>
      </div>
    </div>
  );
};

export default BottomNav;