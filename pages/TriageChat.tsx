import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { Message } from '../types';
import { fileToGenerativePart } from '../services/geminiService';

const TriageChat: React.FC = () => {
  const { activePet, session, setAssessment } = useApp();
  const navigate = useNavigate();
  
  const [messages, setMessages] = useState<Message[]>([
    {
        id: 'init',
        role: 'model',
        text: `Hello! I'm here to help with ${activePet.name}. I see you've started a new triage session. Please describe what's going on.`,
        timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isProcessing]);

  // Handle Text Send
  const handleSend = async () => {
    if (!inputText.trim()) return;
    await processMessage(inputText);
  };

  // Handle Media Send
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        // For UI preview
        const previewUrl = URL.createObjectURL(file);
        
        // Add user message with attachment UI
        const newMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            text: "Sent an attachment",
            timestamp: new Date(),
            attachments: [{ type: file.type.startsWith('video') ? 'video' : 'image', url: previewUrl }]
        };
        setMessages(prev => [...prev, newMsg]);
        setIsProcessing(true);

        // Process with AI
        try {
            const base64Data = await fileToGenerativePart(file);
            const aiResponse = await session?.sendMessage("Here is an image of the symptoms.", base64Data, file.type);
            
            if (aiResponse) {
                const aiMsg: Message = {
                    id: (Date.now() + 1).toString(),
                    role: 'model',
                    text: aiResponse,
                    timestamp: new Date()
                };
                setMessages(prev => [...prev, aiMsg]);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsProcessing(false);
        }
    }
  };

  const processMessage = async (text: string) => {
    const newMsg: Message = {
        id: Date.now().toString(),
        role: 'user',
        text: text,
        timestamp: new Date()
    };
    setMessages(prev => [...prev, newMsg]);
    setInputText('');
    setIsProcessing(true);

    try {
        const aiResponse = await session?.sendMessage(text);
        if (aiResponse) {
             const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'model',
                text: aiResponse,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, aiMsg]);
        }
    } catch (error) {
        console.error(error);
    } finally {
        setIsProcessing(false);
    }
  };

  const handleEndSession = async () => {
    setIsGeneratingReport(true);
    // Combine messages for context
    const fullHistory = messages.map(m => `${m.role}: ${m.text}`).join('\n');
    
    if (session) {
        const report = await session.generateReport(fullHistory);
        setAssessment(report);
        navigate('/report');
    }
    setIsGeneratingReport(false);
  };

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
      {/* Header */}
      <header className="flex-none bg-surface-light dark:bg-surface-dark border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center space-x-3">
            <button onClick={() => navigate('/')} className="text-gray-500 hover:text-gray-800">
                <span className="material-symbols-rounded">arrow_back_ios_new</span>
            </button>
            <div className="relative">
                <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-primary/20">
                    <img src={activePet.imageUrl} alt={activePet.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-white"></div>
            </div>
            <div>
                <h1 className="font-bold text-sm leading-tight">{activePet.name}</h1>
                <p className="text-xs text-primary font-medium flex items-center">
                    <span className="material-symbols-rounded text-[14px] mr-1">medical_services</span>
                    AI Vet Assistant
                </p>
            </div>
        </div>
        <button 
            onClick={handleEndSession}
            disabled={isGeneratingReport}
            className="px-3 py-1.5 rounded-full bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-100 transition-colors disabled:opacity-50"
        >
            {isGeneratingReport ? 'Generating...' : 'Get Report'}
        </button>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6">
         {/* Timestamp */}
        <div className="flex justify-center">
            <span className="text-xs text-gray-400 font-medium bg-gray-100 dark:bg-surface-dark px-3 py-1 rounded-full">
                Today, {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </span>
        </div>

        {messages.map((msg) => (
            <div key={msg.id} className={`flex items-start space-x-2 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                {msg.role === 'model' && (
                    <div className="flex-none w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary-dark">
                        <span className="material-symbols-rounded text-lg">smart_toy</span>
                    </div>
                )}
                
                <div className={`flex flex-col space-y-1 max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                        msg.role === 'user' 
                        ? 'bg-primary text-white rounded-tr-none' 
                        : 'bg-white dark:bg-surface-dark dark:text-gray-100 rounded-tl-none border border-gray-100 dark:border-gray-800'
                    }`}>
                        {msg.attachments?.map((att, idx) => (
                            <img key={idx} src={att.url} className="w-full h-32 object-cover rounded-lg mb-2" alt="attachment" />
                        ))}
                        <p>{msg.text}</p>
                    </div>
                    {/* Tiny metadata */}
                    <span className="text-[10px] text-gray-400 px-1">
                        {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                </div>
            </div>
        ))}

        {isProcessing && (
             <div className="flex items-start space-x-3">
                <div className="flex-none w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary-dark">
                    <span className="material-symbols-rounded text-lg">smart_toy</span>
                </div>
                <div className="flex items-center space-x-2 bg-white dark:bg-surface-dark px-4 py-3 rounded-full border border-gray-100 dark:border-gray-800 shadow-sm">
                     <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
                     <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-100"></span>
                     <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-200"></span>
                     <span className="text-xs text-gray-500 ml-2 font-medium">Analyzing...</span>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* Input Area */}
      <footer className="flex-none bg-surface-light dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 p-4 pb-6 shadow-lg z-20">
         {/* Quick Chips */}
         {messages.length < 3 && (
            <div className="flex space-x-2 mb-3 overflow-x-auto pb-1 no-scrollbar">
                {['Vomiting', 'Lethargic', 'Not Eating', 'Limping'].map(chip => (
                    <button 
                        key={chip} 
                        onClick={() => processMessage(`My pet is ${chip.toLowerCase()}`)}
                        className="flex-none bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1.5 rounded-full text-xs font-medium hover:border-primary hover:text-primary transition-colors shadow-sm"
                    >
                        {chip}
                    </button>
                ))}
            </div>
         )}
         
         <div className="flex items-end space-x-2">
            <input 
                type="file" 
                accept="image/*,video/*" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleFileSelect}
            />
            <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex-none w-10 h-10 mb-1 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors"
            >
                <span className="material-symbols-rounded text-[22px]">add_a_photo</span>
            </button>
            
            <div className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-[1.25rem] px-4 py-2 flex items-center border border-transparent focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                <input 
                    className="w-full bg-transparent border-none focus:ring-0 text-sm text-gray-800 dark:text-white placeholder-gray-500 py-1.5"
                    placeholder="Describe symptoms..." 
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
            </div>

            <button 
                onClick={handleSend}
                disabled={!inputText.trim() && !isProcessing}
                className="flex-none w-10 h-10 mb-1 rounded-full bg-primary hover:bg-primary-dark shadow-md shadow-primary/30 flex items-center justify-center text-white dark:text-background-dark transition-all transform active:scale-95 disabled:opacity-50 disabled:scale-100"
            >
                <span className="material-symbols-rounded text-[20px] ml-0.5">send</span>
            </button>
         </div>
      </footer>
    </div>
  );
};

export default TriageChat;
