import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { sendMessageToGemini } from '../services/geminiService';
import { BotIcon } from './icons/BotIcon';
import { UserIcon } from './icons/UserIcon';
import { SendIcon } from './icons/SendIcon';
import { CloseIcon } from './icons/CloseIcon';

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  collegeName: string;
}

const TypingIndicator: React.FC = () => (
  <div className="flex items-end space-x-1 p-3 h-8">
    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce-dot"></div>
    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce-dot [animation-delay:0.2s]"></div>
    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce-dot [animation-delay:0.4s]"></div>
  </div>
);

const ChatMessage: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.role === 'user';
  const isError = message.role === 'systemError';

  const baseBubbleClasses = 'max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-2xl mb-2 break-words';
  
  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className={`${baseBubbleClasses} bg-[#4A90E2] text-white`}>
          <p>{message.content}</p>
        </div>
        <UserIcon className="w-8 h-8 ml-2 flex-shrink-0" />
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <BotIcon className="w-8 h-8 mr-2 flex-shrink-0" />
      <div className={`${baseBubbleClasses} ${isError ? 'bg-red-500 text-white' : 'bg-[#1E1E24] text-white'}`}>
        {message.content === 'loading' ? <TypingIndicator /> : <p>{message.content}</p>}
      </div>
    </div>
  );
};

const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onClose, collegeName }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const storageKey = `chatHistory_${collegeName}`;

  // Effect to load messages when collegeName changes
  useEffect(() => {
    try {
      const savedMessages = localStorage.getItem(storageKey);
      if (savedMessages) {
        const parsedMessages: Message[] = JSON.parse(savedMessages);
        if (Array.isArray(parsedMessages)) {
          setMessages(parsedMessages.filter(msg => msg.content !== 'loading'));
          return;
        }
      }
    } catch (error) {
      console.error("Failed to load chat history from localStorage", error);
    }
    // Set default message if no history is found
    setMessages([{ role: 'model', content: `Hello! How can I assist you with your queries about ${collegeName} today?` }]);
  }, [collegeName, storageKey]);


  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  // Effect to save messages to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(messages));
    } catch (error) {
      console.error("Failed to save chat history to localStorage", error);
    }
  }, [messages, storageKey]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedInput = inputValue.trim();
    if (!trimmedInput || isLoading) return;

    const userMessage: Message = { role: 'user', content: trimmedInput };
    setMessages(prev => [...prev, userMessage, {role: 'model', content: 'loading'}]);
    setInputValue('');
    setIsLoading(true);

    try {
      const botResponse = await sendMessageToGemini(trimmedInput, collegeName);
      setMessages(prev => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = { role: 'model', content: botResponse };
        return newMessages;
      });
    } catch (error) {
      setMessages(prev => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = { role: 'systemError', content: "Sorry, an error occurred." };
        return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-0 right-0 sm:bottom-8 sm:right-8 w-full h-full sm:w-[400px] sm:h-[600px] z-50 flex flex-col">
      <div className="bg-[#0E0E10] border border-gray-800 rounded-t-2xl flex justify-between items-center p-4 shadow-2xl shadow-blue-500/10">
        <h3 className="font-bold text-lg">{collegeName} Assistant</h3>
        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
          <CloseIcon className="w-6 h-6" />
        </button>
      </div>
      <div className="flex-1 bg-[#0E0E10] border-x border-gray-800 p-4 overflow-y-auto">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="bg-[#0E0E10] p-4 rounded-b-2xl border border-gray-800 border-t-0">
        <form onSubmit={handleSendMessage} className="flex items-center bg-[#1E1E24] rounded-full p-1 border border-gray-700 focus-within:border-[#4A90E2] transition-colors">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask a question..."
            className="flex-1 bg-transparent border-none text-white placeholder-gray-500 focus:ring-0 px-4"
            disabled={isLoading}
          />
          <button type="submit" className="bg-[#4A90E2] rounded-full p-2 disabled:bg-gray-600 hover:opacity-90 transition-opacity" disabled={isLoading}>
            <SendIcon className="w-6 h-6 text-white" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;