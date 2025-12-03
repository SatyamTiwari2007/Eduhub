import React, { useState } from 'react';
import { Bot, Send, Sparkles, Loader2 } from 'lucide-react';
import { askAITutor, generateStudyPlan } from '../services/gemini';

interface AITutorProps {
  subject: string;
  chapters: string[];
}

export const AITutor: React.FC<AITutorProps> = ({ subject, chapters }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'plan'>('plan');
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [studyPlan, setStudyPlan] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGeneratePlan = async () => {
    setIsLoading(true);
    const plan = await generateStudyPlan(subject, chapters);
    setStudyPlan(plan);
    setIsLoading(false);
  };

  const handleAskQuestion = async () => {
    if (!question.trim()) return;
    
    const userQ = question;
    setQuestion('');
    setChatHistory(prev => [...prev, { role: 'user', text: userQ }]);
    
    setIsLoading(true);
    const answer = await askAITutor(userQ, subject);
    setIsLoading(false);
    
    setChatHistory(prev => [...prev, { role: 'ai', text: answer }]);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl border border-indigo-100 shadow-lg overflow-hidden">
      <div className="bg-indigo-600 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white">
          <Bot size={24} />
          <h3 className="font-bold text-lg">AI Companion</h3>
        </div>
        <div className="flex bg-indigo-800/50 rounded-lg p-1">
          <button 
            onClick={() => setActiveTab('plan')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition ${activeTab === 'plan' ? 'bg-white text-indigo-700' : 'text-indigo-200 hover:text-white'}`}
          >
            Study Plan
          </button>
          <button 
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition ${activeTab === 'chat' ? 'bg-white text-indigo-700' : 'text-indigo-200 hover:text-white'}`}
          >
            Ask Tutor
          </button>
        </div>
      </div>

      <div className="p-6 min-h-[300px]">
        {activeTab === 'plan' && (
          <div className="space-y-4">
            {!studyPlan ? (
              <div className="text-center py-8">
                <Sparkles className="mx-auto text-indigo-400 mb-3" size={48} />
                <h4 className="text-slate-800 font-semibold mb-2">Get an AI-Generated Study Plan</h4>
                <p className="text-slate-500 text-sm mb-6 max-w-xs mx-auto">
                  Let Gemini create a personalized 3-day roadmap to master {subject}.
                </p>
                <button 
                  onClick={handleGeneratePlan}
                  disabled={isLoading}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-full font-medium transition flex items-center gap-2 mx-auto disabled:opacity-70"
                >
                  {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
                  Generate Plan
                </button>
              </div>
            ) : (
              <div className="animate-fade-in">
                <div className="prose prose-sm prose-indigo max-w-none text-slate-700 whitespace-pre-line">
                  {studyPlan}
                </div>
                <button 
                  onClick={() => setStudyPlan('')}
                  className="mt-4 text-xs text-indigo-600 hover:underline"
                >
                  Generate New Plan
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="flex flex-col h-[300px]">
            <div className="flex-grow overflow-y-auto space-y-3 mb-4 pr-2">
              {chatHistory.length === 0 && (
                <div className="text-center text-slate-400 text-sm mt-10">
                  Ask any question about {subject}...
                </div>
              )}
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-800'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex justify-start">
                 <div className="bg-slate-100 rounded-2xl px-4 py-2 flex items-center gap-1">
                   <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                   <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                   <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                 </div>
               </div>
              )}
            </div>
            <div className="relative">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAskQuestion()}
                placeholder="Ask a doubt..."
                className="w-full bg-slate-50 border border-slate-200 rounded-full pl-4 pr-12 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
              <button 
                onClick={handleAskQuestion}
                disabled={isLoading || !question.trim()}
                className="absolute right-1 top-1 bg-indigo-600 text-white p-1.5 rounded-full hover:bg-indigo-700 disabled:opacity-50 transition"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};