import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, User, Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { Button } from '../components/Button';

const QUICK_QUESTIONS = [
    "What should I do during an earthquake?",
    "How do I use a fire extinguisher?",
    "What is the NDMA emergency number?",
    "How to make a flood emergency kit?",
    "What are the signs of a cyclone warning?",
];

function MessageBubble({ msg }) {
    const isAI = msg.role === 'model';
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex gap-3 ${isAI ? 'items-start' : 'items-start flex-row-reverse'}`}
        >
            <div className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm
                ${isAI
                    ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white'
                    : 'bg-gradient-to-br from-slate-600 to-slate-800 text-white'}`}
            >
                {isAI ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
            </div>
            <div className={`max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm
                ${isAI
                    ? 'bg-white border border-slate-100 text-slate-800 rounded-tl-none'
                    : 'bg-indigo-600 text-white rounded-tr-none'}`}
            >
                {/* Render newlines and basic bullet points */}
                {msg.text.split('\n').map((line, i) => (
                    <p key={i} className={i > 0 ? 'mt-1' : ''}>{line}</p>
                ))}
            </div>
        </motion.div>
    );
}

export default function AIAssistant() {
    const [messages, setMessages] = useState([
        {
            role: 'model',
            text: "👋 Hello! I'm **DisasterEdu AI**, your disaster preparedness assistant. I can help you understand emergency protocols, evacuation procedures, first aid, and more.\n\nWhat would you like to learn today?",
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const bottomRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const sendMessage = async (text) => {
        const userText = (text || input).trim();
        if (!userText || isLoading) return;

        const newMessages = [...messages, { role: 'user', text: userText }];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);

        // Build history for API (exclude the initial greeting)
        const history = newMessages.slice(1, -1).map(m => ({ role: m.role, text: m.text }));

        try {
            const res = await fetch('/api/ai/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userText, history }),
            });
            const data = await res.json();
            if (!res.ok) {
                const errorDetail = data.error && data.error.includes('429') ? 'API Quota Exceeded. Please check your Gemini API key.' : (data.message || 'AI error');
                throw new Error(errorDetail);
            }
            setMessages(prev => [...prev, { role: 'model', text: data.reply }]);
        } catch (err) {
            setMessages(prev => [...prev, {
                role: 'model',
                text: `⚠️ AI Error: ${err.message}`
            }]);
        } finally {
            setIsLoading(false);
            inputRef.current?.focus();
        }
    };

    const clearChat = () => {
        setMessages([{
            role: 'model',
            text: "Chat cleared! How can I help you with disaster preparedness today?",
        }]);
    };

    return (
        <div className="max-w-3xl mx-auto h-[calc(100vh-160px)] flex flex-col gap-0">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
                        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                            <Bot className="h-5 w-5 text-white" />
                        </div>
                        AI Safety Assistant
                    </h1>
                    <p className="text-slate-500 mt-0.5 ml-11 text-sm">Powered by Gemini · Disaster Preparedness Expert</p>
                </div>
                <button onClick={clearChat} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 border border-slate-200 px-3 py-1.5 rounded-lg hover:border-slate-300 transition-colors">
                    <RefreshCw className="h-3.5 w-3.5" /> Clear
                </button>
            </div>

            {/* Chat Window */}
            <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                    {messages.map((msg, i) => (
                        <MessageBubble key={i} msg={msg} />
                    ))}

                    {isLoading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex gap-3 items-start"
                        >
                            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0">
                                <Bot className="h-5 w-5 text-white" />
                            </div>
                            <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
                                <Loader2 className="h-5 w-5 text-indigo-500 animate-spin" />
                            </div>
                        </motion.div>
                    )}
                    <div ref={bottomRef} />
                </div>

                {/* Quick Questions */}
                {messages.length <= 1 && (
                    <div className="px-5 pb-3 flex flex-wrap gap-2">
                        {QUICK_QUESTIONS.map((q) => (
                            <button
                                key={q}
                                onClick={() => sendMessage(q)}
                                className="text-xs px-3 py-1.5 rounded-full border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors font-medium flex items-center gap-1"
                            >
                                <Sparkles className="h-3 w-3" /> {q}
                            </button>
                        ))}
                    </div>
                )}

                {/* Input */}
                <div className="p-4 border-t border-slate-100 bg-slate-50/50">
                    <form
                        onSubmit={(e) => { e.preventDefault(); sendMessage(); }}
                        className="flex gap-3 items-center"
                    >
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask anything about disaster preparedness..."
                            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 text-sm transition-all"
                            disabled={isLoading}
                            id="ai-chat-input"
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !input.trim()}
                            id="ai-send-button"
                            className="h-10 w-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors shadow-sm"
                        >
                            <Send className="h-4 w-4" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
