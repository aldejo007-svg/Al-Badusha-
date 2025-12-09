
import React, { useState, useMemo, useEffect } from 'react';
import Header from './Header';
import Hero from './Hero';
import ProductCard from './ProductCard';
import CartSidebar from './CartSidebar';
import ChatWidget from './ChatWidget';
import BottomNav from './BottomNav';
import AuthModal from './AuthModal';
import CheckoutModal from './CheckoutModal';
import { Toast } from './Toast'; 
import { ProductService } from '../services/productService';
import { AuthService } from '../services/authService';
import { OrderService } from '../services/orderService';
import { BroadcastService } from '../services/broadcastService';
import { STORES } from '../services/dbService';
import { Category, Product, CartItem, User, Address } from '../types';
import { Filter, MessageCircle, Loader2, X } from 'lucide-react';

const CustomerApp: React.FC = () => {
  // App State
  const [products, setProducts] = useState<Product[]>([]);
  const [isAppLoading, setIsAppLoading] = useState(true);
  
  // Auth State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Notification State
  const [toast, setToast] = useState<{ show: boolean, message: string, type: 'success' | 'error' | 'info' }>({
    show: false,
    message: '',
    type: 'success'
  });

  // Shop State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.ALL);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Navigation State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const loadData = async () => {
    try {
      const loadedProducts = await ProductService.getAll();
      setProducts(loadedProducts);
    } catch (e) {
      console.error("Failed to load products", e);
    }
  };

  // Initial Load
  useEffect(() => {
    const initApp = async () => {
      setIsAppLoading(true);
      await loadData();
      const user = AuthService.getCurrentUser();
      if (user) setCurrentUser(user);
      setIsAppLoading(false);
    };
    initApp();

    // Subscribe to Real-Time Updates from Admin Panel
    const unsub = BroadcastService.subscribe((store) => {
      if (store === STORES.PRODUCTS) {
        loadData();
        showNotification("Product catalog updated", "info");
      }
    });

    return () => {
      unsub();
    };
  }, []);

  const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ show: true, message, type });
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    showNotification(`Welcome back, ${user.name}!`, 'success');
  };

  const handleLogout = () => {
    AuthService.logout();
    setCurrentUser(null);
    setCartItems([]); 
    showNotification('Logged out successfully', 'success');
  };

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      const shopSection = document.getElementById('shop');
      if (shopSection) {
        const rect = shopSection.getBoundingClientRect();
        if (rect.top <= 100) {
          setActiveTab('shop');
        } else {
          setActiveTab('home');
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cart Logic
  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleUpdateQuantity = (id: number, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const handleCheckoutClick = () => {
    if (!currentUser) {
      showNotification("Please login to complete your purchase", "info");
      setIsAuthModalOpen(true);
    } else {
      setIsCartOpen(false);
      setIsCheckoutOpen(true);
    }
  };

  const handlePlaceOrder = async (address: Address, paymentMethod: 'cod' | 'card') => {
    if (currentUser) {
      await OrderService.createOrder(currentUser, cartItems, address, paymentMethod);
      setCartItems([]);
      // Order success logic is handled in the modal
    }
  };

  const cartItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setIsChatOpen(false);
    if (tab === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'shop') {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleChatToggle = () => {
    setIsChatOpen(prev => !prev);
  };

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === Category.ALL || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  // Safe Navigation Handler
  const handleAdminClick = () => {
    window.location.hash = '/admin';
  };

  if (isAppLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 text-[#562B90] animate-spin mb-4" />
        <p className="text-gray-500 font-serif">Loading Al Badhusha Shop...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-16 md:pb-0">
      <Header 
        cartCount={cartItemCount} 
        onCartClick={() => setIsCartOpen(true)}
        searchTerm={searchQuery}
        onSearchChange={setSearchQuery}
        onAdminClick={handleAdminClick}
        currentUser={currentUser}
        onLoginClick={() => setIsAuthModalOpen(true)}
        onLogoutClick={handleLogout}
      />
      
      <main className="flex-grow">
        <Hero />
        
        {/* Shop Section */}
        <section className="container mx-auto px-4 py-8 md:py-12" id="shop">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-10 gap-4">
            <div>
               <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Our Collections</h2>
               <p className="text-sm md:text-base text-gray-500 mt-1">Browse our handpicked Islamic essentials</p>
            </div>
            
            {/* Category Filter */}
            <div className="w-full md:w-auto overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 hide-scrollbar scroll-smooth">
              <div className="flex gap-3">
                {Object.values(Category).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 flex-shrink-0 border ${
                      selectedCategory === cat
                        ? 'bg-[#562B90] text-white border-[#562B90] shadow-md'
                        : 'bg-white text-[#562B90] border-[#562B90] hover:bg-purple-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-8">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-lg border border-dashed border-gray-300 mx-4">
               <Filter className="w-12 h-12 text-gray-300 mx-auto mb-3" />
               <h3 className="text-lg font-medium text-gray-900">No products found</h3>
               <p className="text-gray-500 text-sm mt-1">Try adjusting your search or category filter.</p>
               <button 
                 onClick={() => { setSelectedCategory(Category.ALL); setSearchQuery(''); }}
                 className="mt-4 text-[#562B90] hover:text-purple-800 font-semibold text-sm"
               >
                 Clear all filters
               </button>
            </div>
          )}
        </section>
      </main>

      {/* Desktop Floating Chat Button */}
      <button
        onClick={handleChatToggle}
        className={`hidden md:flex fixed bottom-6 right-6 z-40 p-4 rounded-full shadow-xl transition-all duration-300 items-center justify-center ${
          isChatOpen ? 'bg-gray-200 text-gray-600 rotate-90' : 'bg-[#562B90] text-white hover:bg-purple-800 hover:scale-110'
        }`}
      >
        {isChatOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {/* Desktop Footer */}
      <footer className="hidden md:block bg-emerald-950 text-emerald-100 py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-xl font-serif font-bold mb-4">Al Badhusha</h3>
            <p className="text-sm leading-relaxed max-w-xs opacity-80">
              Your trusted source for authentic Islamic lifestyle products. Quality, tradition, and service you can rely on.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#" className="hover:text-gold-400 transition">About Us</a></li>
              <li><a href="#" className="hover:text-gold-400 transition">Shipping Policy</a></li>
              <li>
                <button onClick={handleAdminClick} className="hover:text-gold-400 transition flex items-center gap-1 font-semibold text-white">
                   Admin Panel Login
                </button>
              </li>
            </ul>
          </div>
          <div>
             <h4 className="text-white font-bold mb-4">Newsletter</h4>
             <p className="text-sm mb-3 opacity-80">Subscribe to receive updates on new arrivals and special offers.</p>
             <div className="flex gap-2">
                <input type="email" placeholder="Your email" className="bg-emerald-900 border-emerald-800 rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-gold-400 text-white placeholder-emerald-500" />
                <button className="bg-gold-500 hover:bg-gold-600 text-white px-4 py-2 rounded text-sm font-bold">Join</button>
             </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-8 pt-8 border-t border-emerald-900 text-center text-xs opacity-60">
           © {new Date().getFullYear()} Al Badhusha Online Islamic Shop. All rights reserved.
        </div>
      </footer>
      
      {/* Mobile Footer */}
      <footer className="md:hidden bg-gray-100 text-gray-500 py-6 text-center text-xs pb-24">
        <p>© 2024 Al Badhusha Shop</p>
      </footer>

      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckoutClick}
      />
      
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        total={cartTotal}
        onPlaceOrder={handlePlaceOrder}
      />
      
      <ChatWidget 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
      />

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <BottomNav 
        activeTab={activeTab}
        onTabChange={handleTabChange}
        cartCount={cartItemCount}
        onCartClick={() => setIsCartOpen(true)}
        onChatClick={handleChatToggle}
        isChatOpen={isChatOpen}
      />

      <Toast 
        message={toast.message}
        type={toast.type}
        isVisible={toast.show}
        onClose={() => setToast(prev => ({ ...prev, show: false }))}
      />
    </div>
  );
};

export default CustomerApp;
