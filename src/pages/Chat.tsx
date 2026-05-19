import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Send, Image, Phone, MoreVertical } from 'lucide-react';
import { getChatMessages, getVendorById } from '../data';
import type { ChatMessage } from '../data';

export default function Chat() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const initialMessages = getChatMessages(orderId || '');
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Find vendor info for the header
  const order = messages[0];
  const vendor = order ? getVendorById(order.senderRole === 'vendor' ? order.senderId : 'vendor-1') : null;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    const newMessage: ChatMessage = {
      id: `cm-${Date.now()}`,
      orderId: orderId || '',
      senderId: 'client-1',
      senderName: 'Chinedu Okonkwo',
      senderRole: 'client',
      content: inputValue.trim(),
      timestamp: new Date().toISOString(),
      isRead: false,
    };
    
    setMessages([...messages, newMessage]);
    setInputValue('');
    
    // Simulate vendor typing
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const vendorReply: ChatMessage = {
        id: `cm-${Date.now() + 1}`,
        orderId: orderId || '',
        senderId: 'vendor-1',
        senderName: 'Adebayo Johnson',
        senderRole: 'vendor',
        content: 'Thank you for the message! I will get back to you shortly with an update on your order.',
        timestamp: new Date().toISOString(),
        isRead: false,
      };
      setMessages(prev => [...prev, vendorReply]);
    }, 2000);
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-[#1a1a1a]/5">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <img
            src={vendor?.avatar || '/vendor-1.jpg'}
            alt=""
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-[#1a1a1a] truncate">{vendor?.shopName || 'Chat'}</h3>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
              Online
            </p>
          </div>
          <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
            <Phone className="w-5 h-5 text-[#5c5c5c]" />
          </button>
          <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
            <MoreVertical className="w-5 h-5 text-[#5c5c5c]" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Date separator */}
        <div className="flex items-center justify-center">
          <span className="text-xs text-[#5c5c5c] bg-white px-3 py-1 rounded-full">Today</span>
        </div>

        {messages.map((msg, i) => {
          const isMe = msg.senderRole === 'client';
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i < initialMessages.length ? 0 : 0.1 }}
              className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[75%] ${isMe ? 'order-1' : 'order-1'}`}>
                {!isMe && (
                  <p className="text-xs text-[#5c5c5c] mb-1 ml-1">{msg.senderName}</p>
                )}
                <div
                  className={`px-4 py-2.5 rounded-2xl ${
                    isMe
                      ? 'bg-[#ff4a1c] text-white rounded-br-sm'
                      : 'bg-white text-[#1a1a1a] rounded-bl-sm shadow-sm'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                </div>
                <p className={`text-[10px] text-[#5c5c5c] mt-1 ${isMe ? 'text-right mr-1' : 'ml-1'}`}>
                  {formatTime(msg.timestamp)}
                </p>
              </div>
            </motion.div>
          );
        })}

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <img src={vendor?.avatar} alt="" className="w-6 h-6 rounded-full object-cover" />
            <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
              <div className="flex gap-1">
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                  className="w-2 h-2 bg-[#5c5c5c] rounded-full"
                />
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: 0.15 }}
                  className="w-2 h-2 bg-[#5c5c5c] rounded-full"
                />
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: 0.3 }}
                  className="w-2 h-2 bg-[#5c5c5c] rounded-full"
                />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="sticky bottom-0 bg-white border-t border-[#1a1a1a]/5 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center gap-2">
          <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
            <Image className="w-5 h-5 text-[#5c5c5c]" />
          </button>
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Type a message..."
              className="w-full bg-[#f5f5f5] rounded-full px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#ff4a1c]/20"
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className={`p-2.5 rounded-full transition-all ${
              inputValue.trim()
                ? 'bg-[#ff4a1c] text-white hover:bg-[#ff4a1c]/90'
                : 'bg-[#f5f5f5] text-[#5c5c5c]'
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
