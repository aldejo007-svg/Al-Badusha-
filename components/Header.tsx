
import React, { useState } from 'react';
import { ShoppingCart, Search, Moon, Lock, User as UserIcon, LogOut } from 'lucide-react';
import { SHOP_NAME } from '../constants';
import { User } from '../types';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onAdminClick: () => void;
  currentUser: User | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  cartCount, 
  onCartClick, 
  searchTerm, 
  onSearchChange,
  onAdminClick,
  currentUser,
  onLoginClick,
  onLogoutClick
}) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-emerald-900 text-white shadow-lg transition-all duration-300">
      <div className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between gap-4">
        {/* Logo Section */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="bg-white/10 p-1.5 rounded-full">
            <Moon className="h-5 w-5 md:h-6 md:w-6 text-gold-400 fill-current" />
          </div>
          <h1 className="text-lg md:text-2xl font-serif font-bold tracking-wide leading-none hidden md:block">
            {SHOP_NAME}
          </h1>
          <h1 className="text-lg font-serif font-bold tracking-wide leading-none md:hidden">
            Al Badhusha
          </h1>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl mx-2 md:mx-8">
          <div className="relative w-full text-gray-800 group">
            <input
              type="text"
              placeholder="Search..."
              className="w-full py-2 pl-9 pr-4 text-sm rounded-full bg-emerald-800/50 text-white placeholder-emerald-300/70 border border-transparent focus:bg-white focus:text-gray-900 focus:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-400 transition-all duration-300"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-emerald-300 group-focus-within:text-gray-400" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          
          {/* User Auth Section */}
          {currentUser ? (
            <div className="relative">
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-emerald-800 transition-colors"
              >
                <div className="w-7 h-7 bg-gold-500 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-sm">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium hidden md:block max-w-[100px] truncate">
                  {currentUser.name}
                </span>
              </button>
              
              {/* Dropdown Menu */}
              {isProfileOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-xl py-2 z-20 text-gray-800 animate-in fade-in zoom-in-95 duration-200">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-xs text-gray-500">Signed in as</p>
                      <p className="font-bold truncate">{currentUser.email}</p>
                    </div>
                    <button 
                      onClick={() => { onLogoutClick(); setIsProfileOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-red-50 text-red-600 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button 
              onClick={onLoginClick}
              className="px-3 py-1.5 md:px-4 md:py-2 bg-white/10 hover:bg-white/20 rounded-full text-xs md:text-sm font-semibold transition-colors flex items-center gap-1.5"
            >
              <UserIcon className="w-4 h-4" />
              <span className="hidden md:inline">Login</span>
            </button>
          )}

          {/* Admin Button - Uses programmatic navigation to avoid blocked frames */}
          <button 
            onClick={onAdminClick}
            className="p-2 hover:bg-emerald-800 rounded-full transition-colors text-emerald-300 hover:text-white"
            title="Switch to Admin Panel"
          >
            <Lock className="h-5 w-5" />
          </button>

          {/* Desktop Cart Action */}
          <div className="hidden md:flex items-center">
            <button 
              className="relative p-2 hover:bg-emerald-800 rounded-full transition-colors group"
              onClick={onCartClick}
              aria-label="Open cart"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-500 text-white text-xs font-bold h-5 w-5 flex items-center justify-center rounded-full animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
