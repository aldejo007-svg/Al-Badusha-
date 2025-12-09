import React, { useEffect } from 'react';
import { CheckCircle, XCircle, X, Info } from 'lucide-react';

export interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  isVisible: boolean;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000); // Auto hide after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const getIcon = () => {
    switch (type) {
      case 'success': return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case 'error': return <XCircle className="w-5 h-5 text-red-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getStyles = () => {
    switch (type) {
      case 'success': return 'bg-white border-emerald-100 text-emerald-800';
      case 'error': return 'bg-white border-red-100 text-red-800';
      default: return 'bg-white border-blue-100 text-blue-800';
    }
  };

  return (
    <div className={`fixed top-20 right-4 md:top-24 md:right-8 z-[100] flex items-center gap-3 px-4 py-3 rounded-lg shadow-xl border animate-in slide-in-from-right duration-300 ${getStyles()}`}>
      {getIcon()}
      <p className="text-sm font-medium pr-2">{message}</p>
      <button 
        onClick={onClose} 
        className="ml-auto text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded-full transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
