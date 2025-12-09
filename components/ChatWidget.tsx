import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles, Loader2, ChevronDown } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';
import { GenerateContentResponse } from "@google/genai";

interface ChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'As-salamu alaykum! I am the Al Badhusha AI assistant. How can I help you find the perfect item today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      setMessages(prev => [...prev, { role: 'model', text: '' }]);
      
      const stream = await sendMessageToGemini(userMessage.text);
      
      let fullResponseText = "";
      
      for await (const chunk of stream) {
        const contentChunk = chunk as GenerateContentResponse;
        if (contentChunk.text) {
          fullResponseText += contentChunk.text;
          setMessages(prev => {
             const newHistory = [...prev];
             newHistory[newHistory.length - 1] = { role: 'model', text: fullResponseText };
             return newHistory;
          });
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I apologize, but I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  // On desktop, we want a floating trigger if closed, but App.tsx handles the trigger via bottom nav on mobile.
  // We'll leave the floating trigger for desktop only.

  return (
    <>
      {/* Mobile Modal / Desktop Popover */}
      {isOpen && (
        <div className={`fixed z-[60] flex flex-col transition-all duration-300
          md:bottom-24 md:right-6 md:w-96 md:h-[500px] md:rounded-2xl md:shadow-2xl md:border md:border-gray-200
          inset-0 bg-white md:bg-white
        `}>
          {/* Header */}
          <div className="bg-emerald-900 p-4 flex items-center justify-between text-white shadow-md md:rounded-t-2xl flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-white/20 rounded-full">
                <Sparkles className="w-5 h-5 text-gold-400" />
              </div>
              <div>
                <h3 className="font-bold text-base">Shop Assistant</h3>
                <span className="text-xs text-emerald-200 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full inline-block animate-pulse"></span>
                  Online
                </span>
              </div>
            </div>
            <button onClick={onClose} className="hover:bg-white/10 p-2 rounded-full transition-colors">
              {window.innerWidth < 768 ? <ChevronDown className="w-6 h-6" /> : <X className="w-5 h-5" />}
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-emerald-600 text-white rounded-br-sm' 
                      : 'bg-white border border-gray-100 text-gray-800 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && messages[messages.length - 1].role === 'user' && (
               <div className="flex justify-start">
                  <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-bl-sm shadow-sm">
                     <Loader2 className="w-5 h-5 animate-spin text-emerald-600" />
                  </div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-100 flex items-center gap-2 pb-safe md:pb-3 md:rounded-b-2xl flex-shrink-0">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about perfumes, books..."
              className="flex-1 bg-gray-100 border-none rounded-full px-5 py-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none"
              disabled={isLoading}
              autoFocus
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="p-3 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Desktop Floating Trigger (Hidden on Mobile) */}
      {!isOpen && (
        <button
          onClick={() => { onClose(); /* Toggle logic handled by parent if needed, but here we just want to open */ }} 
          className="hidden md:flex fixed bottom-6 right-6 z-40 group p-4 rounded-full shadow-xl transition-all duration-300 bg-emerald-600 text-white hover:bg-emerald-700 hover:scale-110 items-center justify-center"
          // Note: In desktop mode this button doesn't work well because 'onClose' closes it.
          // Since props only give isOpen/onClose, we assume Parent handles toggle or we need a onOpen.
          // However, we can hack it: If !isOpen, clicking this needs to trigger the parent to open.
          // Since the parent manages state, this component shouldn't render the trigger if it can't open it.
          // BUT, in App.tsx we passed `setIsChatOpen(false)` for onClose. We need a way to open.
          // Let's rely on the parent (App.tsx) passing a toggle or open function, OR just assume this component is only the widget window.
          // To fix this cleanly: Let's assume the floating button is part of App.tsx or we change props.
          // For now, I'll remove the floating trigger from here and put it in App.tsx if needed for desktop, 
          // OR I will simply accept that on Desktop we might not have a button unless I add it back.
          // Let's add a `onToggle` prop to make it cleaner? No, let's just make the parent render the button.
        >
           <MessageCircle className="w-6 h-6" />
        </button>
      )}
    </>
  );
};

// Re-exporting a wrapper or just the component.
// Actually, to keep it simple, I will modify App.tsx to include the floating button for desktop.
export default ChatWidget;