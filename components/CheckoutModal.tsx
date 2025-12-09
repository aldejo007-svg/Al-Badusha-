
import React, { useState } from 'react';
import { X, MapPin, CreditCard, Truck, CheckCircle2, Loader2 } from 'lucide-react';
import { CartItem, Address } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  total: number;
  onPlaceOrder: (address: Address, paymentMethod: 'cod' | 'card') => Promise<void>;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ 
  isOpen, 
  onClose, 
  cartItems, 
  total,
  onPlaceOrder
}) => {
  const [step, setStep] = useState<'address' | 'payment' | 'processing' | 'success'>('address');
  const [address, setAddress] = useState<Address>({
    street: '',
    city: '',
    state: '',
    zip: '',
    phone: ''
  });
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');

  if (!isOpen) return null;

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handleFinalSubmit = async () => {
    setStep('processing');
    await onPlaceOrder(address, paymentMethod);
    setStep('success');
  };

  if (step === 'success') {
    return (
      <div className="fixed inset-0 bg-black/60 z-[70] flex items-center justify-center p-4 backdrop-blur-sm">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center animate-in zoom-in-95 duration-300">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2">Order Placed!</h2>
          <p className="text-gray-500 mb-6">Thank you for shopping with Al Badhusha. Your order has been received.</p>
          <button 
            onClick={onClose}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/60 z-[70] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-emerald-900 p-4 flex items-center justify-between text-white shrink-0">
          <h2 className="text-lg font-bold flex items-center gap-2">
            Secure Checkout
          </h2>
          <button onClick={onClose} className="hover:bg-white/10 p-1 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Steps Indicator */}
        <div className="bg-gray-50 border-b border-gray-200 p-4 flex justify-center gap-8 shrink-0">
          <div className={`flex items-center gap-2 ${step === 'address' ? 'text-emerald-700 font-bold' : 'text-gray-400'}`}>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step === 'address' || step === 'payment' ? 'bg-emerald-600 text-white' : 'bg-gray-200'}`}>1</div>
            <span>Shipping</span>
          </div>
          <div className="w-12 h-px bg-gray-300 self-center"></div>
          <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-emerald-700 font-bold' : 'text-gray-400'}`}>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step === 'payment' ? 'bg-emerald-600 text-white' : 'bg-gray-200'}`}>2</div>
            <span>Payment</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'address' ? (
            <form id="address-form" onSubmit={handleAddressSubmit} className="space-y-4">
              <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-emerald-600" /> Shipping Address
              </h3>
              
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Phone Number</label>
                <input 
                  required
                  type="tel"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-emerald-500 outline-none"
                  placeholder="+91 98765 43210"
                  value={address.phone}
                  onChange={e => setAddress({...address, phone: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Street Address</label>
                <textarea 
                  required
                  rows={2}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
                  placeholder="Flat No, Building, Street"
                  value={address.street}
                  onChange={e => setAddress({...address, street: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">City</label>
                  <input 
                    required
                    type="text"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-emerald-500 outline-none"
                    value={address.city}
                    onChange={e => setAddress({...address, city: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Pincode</label>
                  <input 
                    required
                    type="text"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-emerald-500 outline-none"
                    value={address.zip}
                    onChange={e => setAddress({...address, zip: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">State</label>
                <input 
                  required
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={address.state}
                  onChange={e => setAddress({...address, state: e.target.value})}
                />
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-600" /> Payment Method
              </h3>

              <div className="space-y-3">
                <label className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    checked={paymentMethod === 'cod'} 
                    onChange={() => setPaymentMethod('cod')}
                    className="w-5 h-5 text-emerald-600 focus:ring-emerald-500"
                  />
                  <div className="flex-1">
                    <div className="font-bold text-gray-800 flex items-center gap-2">
                      <Truck className="w-5 h-5 text-gray-600" /> Cash on Delivery
                    </div>
                    <p className="text-xs text-gray-500">Pay when your order arrives</p>
                  </div>
                </label>

                <label className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    checked={paymentMethod === 'card'} 
                    onChange={() => setPaymentMethod('card')}
                    className="w-5 h-5 text-emerald-600 focus:ring-emerald-500"
                  />
                  <div className="flex-1">
                    <div className="font-bold text-gray-800 flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-gray-600" /> Online Payment
                    </div>
                    <p className="text-xs text-gray-500">Credit/Debit Card, UPI</p>
                  </div>
                </label>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                 <h4 className="font-bold text-gray-700 text-sm mb-2">Order Summary</h4>
                 <div className="space-y-1 text-sm">
                    <div className="flex justify-between text-gray-500">
                       <span>Items ({cartItems.reduce((a,c) => a + c.quantity, 0)})</span>
                       <span>₹{total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                       <span>Shipping</span>
                       <span className="text-emerald-600 font-medium">FREE</span>
                    </div>
                    <div className="flex justify-between font-bold text-gray-900 pt-2 border-t border-gray-200 mt-2">
                       <span>Total</span>
                       <span>₹{total.toFixed(2)}</span>
                    </div>
                 </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 shrink-0">
          {step === 'address' ? (
            <button 
              form="address-form"
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg shadow-sm transition-colors"
            >
              Proceed to Payment
            </button>
          ) : step === 'payment' ? (
             <div className="flex gap-3">
               <button 
                 onClick={() => setStep('address')}
                 className="px-4 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100"
               >
                 Back
               </button>
               <button 
                 onClick={handleFinalSubmit}
                 className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg shadow-sm transition-colors"
               >
                 Place Order (₹{total.toFixed(2)})
               </button>
             </div>
          ) : (
            <button disabled className="w-full bg-emerald-600 opacity-80 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin" /> Processing...
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
