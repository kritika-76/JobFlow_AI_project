'use client';

import React, { useState } from 'react';
import { useJobFlow } from '@/context/JobFlowContext';
import { JobCard } from './JobCard';
import {
  Bot,
  X,
  Send,
  Sparkles,
  User,
  ArrowRight,
  RefreshCcw,
  CheckCircle2,
  FileText,
  HelpCircle,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  suggestedJobs?: string[]; // job IDs
  timestamp: string;
}

export const JobFlowCopilot: React.FC = () => {
  const { isCopilotOpen, setIsCopilotOpen, jobs, userProfile } = useJobFlow();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'ai',
      text: `Hello ${userProfile.name.split(' ')[0]}! 👋 I'm **JobFlow Copilot**. How can I help with your job search today?`,
      timestamp: 'Just now',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  if (!isCopilotOpen) return null;

  const quickPrompts = [
    'Find me remote frontend jobs',
    'Which jobs should I apply to first?',
    'Why am I a good fit for Linear?',
    'Prepare me for the OpenAI interview',
    'What skills am I missing?',
  ];

  const handleSendMessage = (promptText?: string) => {
    const textToSend = promptText || input;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!promptText) setInput('');
    setIsTyping(true);

    // Simulate AI response generation
    setTimeout(() => {
      let aiText = '';
      let suggestedJobIds: string[] = [];

      const query = textToSend.toLowerCase();

      if (query.includes('remote') || query.includes('frontend')) {
        aiText = `Based on your profile as a **${userProfile.title}**, I found top matching remote roles! **Linear** and **Vercel** match over 95% of your skill matrix.`;
        suggestedJobIds = ['job-1', 'job-3'];
      } else if (query.includes('first') || query.includes('apply')) {
        aiText = `I recommend prioritizing **Linear** (96% Match) and **OpenAI** (97% Match). Your React and TypeScript experience aligns directly with their active hiring priorities!`;
        suggestedJobIds = ['job-1', 'job-5'];
      } else if (query.includes('linear') || query.includes('fit')) {
        aiText = `At **Linear**, you match **6 out of 6** core technical requirements (React, TypeScript, Next.js, Tailwind). Your 6 years of experience aligns with their Senior tier expectations.`;
        suggestedJobIds = ['job-1'];
      } else if (query.includes('interview') || query.includes('openai')) {
        aiText = `For the **OpenAI UI/UX Engineer** interview, focus on: \n1. **High-frequency WebSocket event loop optimizations**\n2. **Handling streaming token responses in React 19**\n3. **Keyboard-first accessibility patterns**`;
        suggestedJobIds = ['job-5'];
      } else if (query.includes('skills') || query.includes('missing')) {
        aiText = `To unlock 98%+ match scores across Staff tier roles, consider adding:\n- **WebGL / Canvas rendering primitives**\n- **Distributed Systems & Microservices (Go/Rust)**\n- **WCAG AAA Accessibility Auditing**`;
      } else {
        aiText = `I've analyzed the current job market for your profile. Here are the most relevant roles aligned with your preferred salary threshold (₹30L+).`;
        suggestedJobIds = ['job-1', 'job-2'];
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: aiText,
        suggestedJobs: suggestedJobIds,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-md bg-card border border-border/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[580px] animate-in fade-in slide-in-from-bottom-5">
      {/* Copilot Header */}
      <div className="p-4 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm leading-tight">JobFlow Copilot</h3>
            <p className="text-[11px] text-emerald-100 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
              AI Career Assistant Active
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsCopilotOpen(false)}
          className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'ai' && (
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
            )}

            <div
              className={`max-w-[85%] rounded-2xl p-3.5 ${
                msg.sender === 'user'
                  ? 'bg-primary text-primary-foreground font-medium rounded-tr-none'
                  : 'bg-muted/70 text-foreground border border-border/50 rounded-tl-none'
              }`}
            >
              <div className="whitespace-pre-line leading-relaxed">{msg.text}</div>

              {/* Render suggested job cards if any */}
              {msg.suggestedJobs && msg.suggestedJobs.length > 0 && (
                <div className="mt-3 space-y-2">
                  {msg.suggestedJobs.map((jId) => {
                    const foundJob = jobs.find((j) => j.id === jId);
                    if (!foundJob) return null;
                    return <JobCard key={jId} job={foundJob} compact />;
                  })}
                </div>
              )}

              <span className="block text-[9px] text-muted-foreground mt-1.5 text-right">
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-muted-foreground text-xs">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>JobFlow Copilot is reasoning...</span>
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="px-3 py-2 bg-muted/30 border-t border-border/40 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            onClick={() => handleSendMessage(prompt)}
            className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-card border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/50 whitespace-nowrap transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <div className="p-3 border-t border-border/60 bg-card flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask Copilot anything (e.g. rewrite resume)..."
          className="flex-1 px-3 py-2 rounded-xl text-xs bg-muted/50 border border-border/60 focus:outline-none focus:ring-1 focus:ring-primary"
        />
        <button
          onClick={() => handleSendMessage()}
          className="p-2 rounded-xl bg-primary text-primary-foreground hover:bg-emerald-600 transition-colors shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
