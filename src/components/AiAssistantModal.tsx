import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, Sparkles, ShieldCheck, Car } from 'lucide-react';
import { triggerHapticFeedback } from '../utils/haptics';
import { sendChatMessage } from '../services/chatService';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: 'Hello! I am ScrapBot, your AI Vehicle Scrapping Expert at Parivahan Scrappers. Ask me about scrap valuations, NGT diesel/petrol ban rules, RTO paperwork, or Certificate of Deposit (COD) tax savings!'
    }
  ]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    triggerHapticFeedback();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const reply = await sendChatMessage(userText);
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: reply || 'Thank you for reaching out! You can also call our helpline at +91 77995 79531.' }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: 'Parivahan Scrappers provides 100% government-approved vehicle scrapping with free doorstep towing & instant payment across Delhi NCR. Call +91 77995 79531 for support!'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    'What documents are needed to scrap my car?',
    'What is the scrap value of a 2010 Swift petrol?',
    'How do I claim 25% road tax discount with COD?',
    'Is doorstep pickup free in Noida / Gurgaon?'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
      <div className="bg-white rounded-xl max-w-lg w-full h-[600px] shadow-2xl border border-slate-200 flex flex-col overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-amber-500 flex items-center justify-center text-slate-900">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-white flex items-center gap-1.5">
                <span>SCRAPBOT AI ASSISTANT</span>
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              </h3>
              <p className="text-[10px] text-slate-400 font-mono">PARIVAHAN SCRAPPERS EXPERT</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 min-h-[44px] min-w-[44px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center justify-center"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50 text-xs">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-2.5 ${
                m.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-6 h-6 rounded flex items-center justify-center text-xs flex-shrink-0 ${
                  m.sender === 'user'
                    ? 'bg-slate-900 text-white'
                    : 'bg-amber-500 text-slate-900 font-bold'
                }`}
              >
                {m.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>

              <div
                className={`p-3 rounded-lg max-w-[82%] leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-800 shadow-sm border border-slate-200'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-slate-500 text-xs font-mono italic p-2">
              <span className="w-3 h-3 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></span>
              <span>ScrapBot is typing response...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        {messages.length <= 2 && (
          <div className="px-4 py-2 bg-white border-t border-slate-100 flex flex-wrap gap-1.5">
            {quickPrompts.map((qp) => (
              <button
                key={qp}
                onClick={() => {
                  triggerHapticFeedback();
                  setInput(qp);
                }}
                className="text-[10px] uppercase tracking-wide font-mono px-3 py-2 min-h-[44px] rounded-lg bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-amber-400 border border-slate-200 transition-colors cursor-pointer flex items-center"
              >
                {qp}
              </button>
            ))}
          </div>
        )}

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex gap-2">
          <input
            type="text"
            placeholder="Ask ScrapBot about vehicle scrapping, NGT ban, RC documents..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-3 py-2.5 min-h-[44px] text-xs rounded-xl border border-slate-300 focus:border-slate-900 focus:outline-none font-medium"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-4 py-2.5 min-h-[44px] min-w-[44px] rounded-xl text-slate-900 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 disabled:opacity-50 transition-colors cursor-pointer flex items-center justify-center font-bold active:scale-98"
            aria-label="Send message"
          >
            <Send className="w-4 h-4 text-slate-900" />
          </button>
        </form>

      </div>
    </div>
  );
};
