import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, Loader2, Sparkles, MessageCircle } from 'lucide-react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message } from '../types';

const AIConsultant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Здравствуйте! Я виртуальный инженер MetalPro. Помогу подобрать станок, инструмент или отвечу на технические вопросы.' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are a helpful technical sales engineer for "MetalPro" (Russian company). 
          Tone: Professional, friendly, helpful.
          Goal: Help select CNC machines and tooling.
          Language: Russian.
          Keep answers concise and well-formatted.`,
        },
      });

      const responseStream = await chat.sendMessageStream({ message: userMessage.text });
      let fullResponse = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of responseStream) {
        const c = chunk as GenerateContentResponse;
        fullResponse += c.text || '';
        setMessages(prev => {
           const newMessages = [...prev];
           newMessages[newMessages.length - 1] = { role: 'model', text: fullResponse };
           return newMessages;
        });
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'Извините, произошла ошибка соединения. Попробуйте еще раз.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 z-50 group flex items-center"
        >
            <span className="mr-4 bg-white px-4 py-2 rounded-xl shadow-lg font-bold text-text-main text-sm opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 duration-300">
                Есть вопрос?
            </span>
            <div className="bg-primary hover:bg-primary-dark text-white p-4 rounded-full shadow-lg shadow-primary/40 transition-all transform group-hover:scale-110 relative">
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-action rounded-full border-2 border-white"></span>
                <MessageCircle className="h-7 w-7" />
            </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-8 right-8 w-full max-w-[380px] h-[600px] bg-white rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden border border-border animate-fade-in-up font-body">
          
          {/* Header */}
          <div className="bg-primary p-5 flex justify-between items-center text-white shadow-md z-10">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-xl">
                  <Bot className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-base leading-none mb-1">MetalPro AI</h3>
                <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    <p className="text-xs text-blue-100 font-medium">Онлайн</p>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-4 text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-primary text-white rounded-2xl rounded-tr-sm'
                      : 'bg-white text-text-main border border-border rounded-2xl rounded-tl-sm'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}
             {isLoading && messages.length % 2 === 0 && (
                 <div className="flex justify-start">
                     <div className="bg-white border border-border rounded-2xl rounded-tl-sm p-4 shadow-sm flex items-center gap-2 text-text-muted text-xs font-bold">
                         <Loader2 className="h-4 w-4 animate-spin text-primary" />
                         Печатает...
                     </div>
                 </div>
             )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-border">
            <div className="relative flex items-center">
                <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Введите сообщение..."
                className="w-full pl-5 pr-12 py-4 bg-gray-50 border-none rounded-2xl text-text-main placeholder-text-light focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-sm font-medium"
                disabled={isLoading}
                autoFocus
                />
                <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="absolute right-2 p-2 bg-primary text-white rounded-xl hover:bg-primary-dark disabled:opacity-50 transition-colors shadow-sm"
                >
                <Send className="h-5 w-5" />
                </button>
            </div>
            <div className="text-center mt-3 flex items-center justify-center gap-1">
                <Sparkles className="w-3 h-3 text-primary" />
                <span className="text-[10px] text-text-light font-bold uppercase tracking-wider">AI Powered Assistant</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIConsultant;