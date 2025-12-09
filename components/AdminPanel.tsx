
import React, { useState, useEffect } from 'react';
import { ProductService } from '../services/productService';
import { OrderService } from '../services/orderService';
import { DBService, STORES } from '../services/dbService';
import { BroadcastService } from '../services/broadcastService';
import { Product, Category, Order, User } from '../types';
import { 
  Plus, Edit2, Trash2, X, Save, Image as ImageIcon,
  LayoutDashboard, ShoppingBag, Users, Package, ChevronRight, Printer, Store, Loader2, Upload
} from 'lucide-react';

// --- Types ---
type View = 'dashboard' | 'products' | 'orders' | 'customers';

export default function AdminPanel() {
  const [activeView, setActiveView] = useState<View>('dashboard');
  
  // Real-time listener
  useEffect(() => {
    const unsub = BroadcastService.subscribe((store) => {
      // Trigger re-renders if needed by forcing state update
    });
    return () => unsub();
  }, []);

  const handleBackToShop = () => {
    window.location.hash = '/';
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar - Desktop */}
      <aside className="w-64 bg-slate-900 text-white flex-shrink-0 hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-800">
           <h1 className="text-xl font-bold text-gold-400 font-serif tracking-wide">Al Badhusha</h1>
           <p className="text-xs text-slate-400 mt-1">Admin Dashboard</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <SidebarItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={activeView === 'dashboard'} 
            onClick={() => setActiveView('dashboard')} 
          />
          <SidebarItem 
            icon={<ShoppingBag size={20} />} 
            label="Products" 
            active={activeView === 'products'} 
            onClick={() => setActiveView('products')} 
          />
          <SidebarItem 
            icon={<Package size={20} />} 
            label="Orders" 
            active={activeView === 'orders'} 
            onClick={() => setActiveView('orders')} 
          />
          <SidebarItem 
            icon={<Users size={20} />} 
            label="Customers" 
            active={activeView === 'customers'} 
            onClick={() => setActiveView('customers')} 
          />
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2">
          <button 
            onClick={handleBackToShop}
            className="flex items-center gap-3 w-full px-4 py-2 text-emerald-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors text-left"
          >
            <Store size={20} />
            <span>Back to Shop</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-slate-900 text-white z-50 p-4 flex justify-between items-center shadow-md">
         <div className="flex items-center gap-2">
           <span className="font-bold text-gold-400 font-serif">Al Badhusha</span>
           <span className="text-xs px-2 py-0.5 bg-slate-800 rounded text-slate-300">Admin</span>
         </div>
         <button onClick={handleBackToShop} className="p-1 hover:bg-slate-800 rounded text-emerald-400"><Store size={20} /></button>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 pt-20 md:pt-8 pb-24 md:pb-8">
        {activeView === 'dashboard' && <DashboardView onViewChange={setActiveView} onBack={handleBackToShop} />}
        {activeView === 'products' && <ProductsView />}
        {activeView === 'orders' && <OrdersView />}
        {activeView === 'customers' && <CustomersView />}
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 text-white border-t border-slate-800 z-50 px-2 py-2 pb-safe flex justify-around items-center">
         <MobileNavItem icon={<LayoutDashboard size={20} />} label="Dash" active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
         <MobileNavItem icon={<ShoppingBag size={20} />} label="Products" active={activeView === 'products'} onClick={() => setActiveView('products')} />
         <MobileNavItem icon={<Package size={20} />} label="Orders" active={activeView === 'orders'} onClick={() => setActiveView('orders')} />
         <MobileNavItem icon={<Users size={20} />} label="Users" active={activeView === 'customers'} onClick={() => setActiveView('customers')} />
      </div>
    </div>
  );
}

// --- Navigation Components ---

const SidebarItem = ({ icon, label, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
      active 
        ? 'bg-emerald-600 text-white shadow-lg' 
        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
    {active && <ChevronRight size={16} className="ml-auto opacity-50" />}
  </button>
);

const MobileNavItem = ({ icon, label, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors min-w-[60px] ${
       active ? 'text-gold-400' : 'text-slate-500'
    }`}
  >
    {icon}
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

// --- Views ---

const DashboardView = ({ onViewChange, onBack }: { onViewChange: (view: any) => void, onBack: () => void }) => {
  const [stats, setStats] = useState({ orders: 0, products: 0, customers: 0, revenue: 0 });

  useEffect(() => {
    const loadStats = async () => {
      const orders = await OrderService.getAllOrders();
      const products = await ProductService.getAll();
      const customers = await DBService.getAll<User>(STORES.USERS);
      
      const revenue = orders.reduce((sum, o) => sum + o.total, 0);
      
      setStats({
        orders: orders.length,
        products: products.length,
        customers: customers.length,
        revenue
      });
    };
    loadStats();
    
    // Listen for updates
    const unsub = BroadcastService.subscribe(() => loadStats());
    return () => unsub();
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Revenue" value={`₹${stats.revenue.toLocaleString()}`} icon={<Store className="text-green-500" />} />
        <StatCard label="Total Orders" value={stats.orders} icon={<Package className="text-blue-500" />} />
        <StatCard label="Products" value={stats.products} icon={<ShoppingBag className="text-purple-500" />} />
        <StatCard label="Customers" value={stats.customers} icon={<Users className="text-orange-500" />} />
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 className="font-bold text-gray-700 mb-4">Quick Actions</h3>
        <div className="flex gap-4">
          <button onClick={onBack} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            Go to Shop
          </button>
          <button onClick={() => onViewChange('products')} className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors">
            Manage Products
          </button>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon }: any) => (
  <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
    <div className="p-3 bg-gray-50 rounded-full">{icon}</div>
    <div>
      <p className="text-xs text-gray-500 uppercase font-bold">{label}</p>
      <p className="text-xl md:text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

const ProductsView = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({});
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const loadProducts = async () => {
    const data = await ProductService.getAll();
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
    const unsub = BroadcastService.subscribe((store) => {
      if (store === STORES.PRODUCTS) loadProducts();
    });
    return () => unsub();
  }, []);

  const handleEdit = (product: Product) => {
    setCurrentProduct(product);
    setImagePreview(product.image);
    setIsEditing(true);
  };

  const handleAdd = () => {
    setCurrentProduct({
      id: 0,
      name: '',
      price: 0,
      category: Category.OTHERS,
      description: '',
      image: '',
      rating: 5.0,
      stock: 50
    });
    setImagePreview('');
    setIsEditing(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      await ProductService.delete(id);
      loadProducts();
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2000000) { // 2MB limit
        alert("Image too large. Please choose an image under 2MB.");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        
        // Compress image using Canvas
        const img = new Image();
        img.src = base64;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          const maxWidth = 800;
          const scaleSize = maxWidth / img.width;
          canvas.width = maxWidth;
          canvas.height = img.height * scaleSize;

          if (ctx) {
            ctx.fillStyle = "#FFFFFF"; // Fill background white for transparent images
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            
            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.8);
            setImagePreview(compressedBase64);
            setCurrentProduct(prev => ({ ...prev, image: compressedBase64 }));
          }
        };
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (currentProduct.name && currentProduct.price) {
        await ProductService.save(currentProduct as Product);
        setIsEditing(false);
        loadProducts();
      }
    } catch (error) {
      console.error("Failed to save", error);
      alert("Failed to save product. Storage might be full.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Inventory</h2>
        <button 
          onClick={handleAdd}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium"
        >
          <Plus size={18} /> Add Product
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-bold">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                         {product.image ? (
                           <img src={product.image} alt="" className="w-full h-full object-cover" onError={(e) => (e.target as HTMLImageElement).src = ''} />
                         ) : (
                           <ImageIcon className="w-full h-full p-2 text-gray-300" />
                         )}
                      </div>
                      <span className="font-medium text-gray-900 line-clamp-1">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{product.category}</td>
                  <td className="px-6 py-4 font-medium">₹{product.price}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      (product.stock || 0) < 10 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                    }`}>
                      {product.stock} left
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleEdit(product)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDelete(product.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-lg">{currentProduct.id === 0 ? 'Add New Product' : 'Edit Product'}</h3>
              <button onClick={() => setIsEditing(false)} className="p-1 hover:bg-gray-200 rounded-full">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4">
              {/* Image Upload */}
              <div className="flex flex-col items-center gap-4 mb-4">
                <div className="w-32 h-32 bg-gray-100 rounded-xl overflow-hidden border-2 border-dashed border-gray-300 flex items-center justify-center relative group">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-gray-400 flex flex-col items-center">
                      <ImageIcon size={32} />
                      <span className="text-xs mt-1">No Image</span>
                    </div>
                  )}
                  <label className="absolute inset-0 bg-black/0 group-hover:bg-black/30 flex items-center justify-center cursor-pointer transition-colors">
                    <Upload className="text-white opacity-0 group-hover:opacity-100" />
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </label>
                </div>
                <p className="text-xs text-gray-500">Click image to upload (Max 2MB)</p>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Product Name</label>
                <input 
                  required
                  className="w-full border p-2 rounded-lg" 
                  value={currentProduct.name} 
                  onChange={e => setCurrentProduct({...currentProduct, name: e.target.value})} 
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Price (₹)</label>
                  <input 
                    required
                    type="number"
                    className="w-full border p-2 rounded-lg" 
                    value={currentProduct.price} 
                    onChange={e => setCurrentProduct({...currentProduct, price: parseFloat(e.target.value)})} 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Stock</label>
                  <input 
                    type="number"
                    className="w-full border p-2 rounded-lg" 
                    value={currentProduct.stock} 
                    onChange={e => setCurrentProduct({...currentProduct, stock: parseInt(e.target.value)})} 
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Category</label>
                <select 
                  className="w-full border p-2 rounded-lg" 
                  value={currentProduct.category} 
                  onChange={e => setCurrentProduct({...currentProduct, category: e.target.value as Category})}
                >
                  {Object.values(Category).map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Description</label>
                <textarea 
                  className="w-full border p-2 rounded-lg" 
                  rows={3}
                  value={currentProduct.description} 
                  onChange={e => setCurrentProduct({...currentProduct, description: e.target.value})} 
                />
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : <Save size={18} />}
                Save Product
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const OrdersView = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  const loadOrders = async () => {
    const data = await OrderService.getAllOrders();
    setOrders(data);
  };

  useEffect(() => {
    loadOrders();
    const unsub = BroadcastService.subscribe((store) => {
      if (store === STORES.ORDERS) loadOrders();
    });
    return () => unsub();
  }, []);

  const handleStatusChange = async (id: string, status: Order['status']) => {
    await OrderService.updateStatus(id, status);
    loadOrders();
  };

  const handlePrint = (order: Order) => {
    const printWindow = window.open('', '', 'width=800,height=600');
    if (!printWindow) return;

    const html = `
      <html>
        <head>
          <title>Invoice #${order.id}</title>
          <style>
            body { font-family: sans-serif; padding: 40px; color: #333; }
            .header { text-align: center; margin-bottom: 40px; border-bottom: 2px solid #eee; padding-bottom: 20px; }
            .logo { font-size: 24px; font-weight: bold; color: #064e3b; }
            .meta { display: flex; justify-content: space-between; margin-bottom: 30px; }
            table { w-full; border-collapse: collapse; margin-bottom: 30px; width: 100%; }
            th, td { text-align: left; padding: 12px; border-bottom: 1px solid #eee; }
            th { background: #f9f9f9; }
            .total { text-align: right; font-size: 20px; font-weight: bold; }
            .footer { margin-top: 50px; text-align: center; font-size: 12px; color: #999; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">Al Badhusha Islamic Shop</div>
            <p>Invoice / Receipt</p>
          </div>
          
          <div class="meta">
            <div>
              <strong>Bill To:</strong><br>
              ${order.address.street}<br>
              ${order.address.city}, ${order.address.state} - ${order.address.zip}<br>
              Phone: ${order.address.phone}
            </div>
            <div style="text-align: right;">
              <strong>Order ID:</strong> ${order.id}<br>
              <strong>Date:</strong> ${new Date(order.date).toLocaleDateString()}<br>
              <strong>Status:</strong> ${order.status.toUpperCase()}
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${order.items.map(item => `
                <tr>
                  <td>${item.name}</td>
                  <td>${item.quantity}</td>
                  <td>₹${item.price}</td>
                  <td>₹${item.quantity * item.price}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="total">
            Grand Total: ₹${order.total.toFixed(2)}
          </div>

          <div class="footer">
            Thank you for shopping with Al Badhusha!<br>
            Contact us for any support.
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Orders</h2>
      <div className="grid gap-4">
        {orders.length === 0 ? (
          <div className="text-center py-12 text-gray-400 bg-white rounded-xl">
            <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No orders yet</p>
          </div>
        ) : (
          orders.map(order => (
            <div key={order.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <div className="flex justify-between items-start mb-4">
                   <div>
                     <div className="flex items-center gap-2">
                       <h3 className="font-bold text-lg">{order.id}</h3>
                       <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-500">
                         {new Date(order.date).toLocaleDateString()}
                       </span>
                     </div>
                     <p className="text-sm text-gray-500 mt-1">Customer: {order.userName}</p>
                   </div>
                   <div className="flex items-center gap-2">
                     <button onClick={() => handlePrint(order)} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full" title="Print Invoice">
                       <Printer size={20} />
                     </button>
                   </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-gray-600">{item.quantity}x {item.name}</span>
                      <span className="font-medium">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-between items-center border-t pt-4">
                  <span className="font-bold text-gray-800">Total: ₹{order.total}</span>
                  <span className="text-xs text-gray-400 uppercase tracking-wider">{order.paymentMethod}</span>
                </div>
              </div>
              
              <div className="md:w-64 border-t md:border-t-0 md:border-l border-gray-100 md:pl-6 pt-4 md:pt-0 flex flex-col justify-center space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase block mb-1">Status</label>
                  <select 
                    className={`w-full p-2 rounded-lg border font-medium ${
                      order.status === 'delivered' ? 'bg-green-50 text-green-700 border-green-200' :
                      order.status === 'pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                      'bg-white border-gray-200'
                    }`}
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value as Order['status'])}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="text-xs text-gray-500">
                  <p className="font-bold mb-1">Shipping To:</p>
                  <p className="truncate">{order.address.city}, {order.address.state}</p>
                  <p>{order.address.phone}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const CustomersView = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const load = async () => {
      const data = await DBService.getAll<User>(STORES.USERS);
      setUsers(data);
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Customers</h2>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-bold">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Joined</th>
              <th className="px-6 py-4">Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map(user => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{user.name}</td>
                <td className="px-6 py-4 text-gray-500">{user.email}</td>
                <td className="px-6 py-4 text-sm text-gray-400">{new Date(user.joinedDate).toLocaleDateString()}</td>
                <td className="px-6 py-4">
                   <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600 uppercase font-bold">{user.role}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
