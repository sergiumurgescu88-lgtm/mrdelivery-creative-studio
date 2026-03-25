import React, { useState, useRef, useEffect } from 'react';
import { generateVibeCode } from '../services/geminiService';
import { Sparkles, Send, Loader2, RefreshCw, Copy, Check } from 'lucide-react';
import { VideoConcept } from '../types';

interface VibeGeneratorProps {
  initialPrompt?: string;
  onClearInitial: () => void;
}

const VibeGenerator: React.FC<VibeGeneratorProps> = ({ initialPrompt, onClearInitial }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (initialPrompt) {
      setInput(`Remix this concept: ${initialPrompt}. Make it more...`);
    }
  }, [initialPrompt]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    onClearInitial();
    
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const history = messages.map(m => `${m.role.toUpperCase()}: ${m.content}`);
    const result = await generateVibeCode(userMsg, history);

    setMessages(prev => [...prev, { role: 'ai', content: result }]);
    setIsLoading(false);
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-slate-900/50 rounded-2xl border border-slate-800 overflow-hidden backdrop-blur-sm">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/80 flex items-center gap-3">
        <div className="p-2 bg-yellow-500/10 rounded-lg">
          <Sparkles className="w-5 h-5 text-yellow-500" />
        </div>
        <div>
          <h2 className="font-bold text-slate-100">Vibe Coder Agent</h2>
          <p className="text-xs text-slate-400">Gemini 3 Pro Preview • High Fidelity Reasoning</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-50">
            <Sparkles className="w-16 h-16 mb-4 text-slate-600" />
            <h3 className="text-xl font-bold text-slate-300 mb-2">Ready to Vibe Code</h3>
            <p className="max-w-md text-sm text-slate-400">
              I am your creative technologist. Tell me a location, a mood, or a feature you want to showcase. I'll generate a viral Nano Banana Pro video script.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-2 max-w-lg w-full">
              <button onClick={() => setInput("Generate a concept for the Las Vegas Sphere featuring the Pizza Michelin style.")} className="p-3 bg-slate-800 rounded text-xs text-slate-400 hover:text-yellow-400 hover:bg-slate-700 transition-all text-left">
                "Sphere + Pizza Michelin"
              </button>
              <button onClick={() => setInput("I need a dark, moody vibe in Tokyo demonstrating the Magic Edit feature.")} className="p-3 bg-slate-800 rounded text-xs text-slate-400 hover:text-cyan-400 hover:bg-slate-700 transition-all text-left">
                "Tokyo + Magic Edit + Noir"
              </button>
            </div>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] rounded-2xl p-4 ${
                msg.role === 'user' 
                  ? 'bg-blue-600/20 border border-blue-500/30 text-blue-100 rounded-tr-none' 
                  : 'bg-slate-800/50 border border-slate-700 text-slate-200 rounded-tl-none'
              }`}
            >
              <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed">
                {msg.content}
              </div>
              {msg.role === 'ai' && (
                <div className="mt-3 pt-3 border-t border-slate-700/50 flex justify-end">
                   <button 
                    onClick={() => handleCopy(msg.content, idx)}
                    className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-yellow-400 transition-colors"
                  >
                    {copiedIndex === idx ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedIndex === idx ? 'Copied' : 'Copy Script'}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-4 rounded-tl-none flex items-center gap-3">
              <Loader2 className="w-4 h-4 text-yellow-500 animate-spin" />
              <span className="text-xs text-slate-400 font-mono animate-pulse">Vibe Coding in progress...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-slate-900 border-t border-slate-800">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe the vibe, location, or change request..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50 font-mono text-sm"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-yellow-500 hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold p-3 rounded-xl transition-all shadow-[0_0_15px_rgba(234,179,8,0.3)]"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default VibeGenerator;
