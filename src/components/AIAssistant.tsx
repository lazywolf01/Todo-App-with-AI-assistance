import React, { useState } from 'react';
import { Send, Bot, User, AlertCircle, Loader2 } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const askAI = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!question.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: question.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setQuestion('');
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/ai/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: userMessage.content }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: data.answer,
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, aiMessage]);
      } else {
        setError(data.error || 'Failed to get AI response');
      }
    } catch (err) {
      setError('Failed to connect to AI service');
    } finally {
      setLoading(false);
    }
  };

  const clearConversation = () => {
    setMessages([]);
    setError(null);
  };

  return (
    <div className="h-full flex flex-col animate-slide-up">
      <div className="flex items-center justify-between mb-6 animate-slide-down">
        <h2 className="text-2xl font-bold text-gray-800">Ask QuickTask AI</h2>
        {messages.length > 0 && (
          <button
            onClick={clearConversation}
            className="text-sm text-gray-500 hover:text-gray-700 transition-all duration-300 hover-scale hover-glow"
          >
            Clear Chat
          </button>
        )}
      </div>

      {/* Messages Container */}
      <div className="flex-1 mb-4 min-h-[300px] max-h-[400px] overflow-y-auto border border-gray-200 rounded-lg p-4 bg-gray-50 glass animate-slide-up" style={{animationDelay: '0.1s'}}>
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 py-8 animate-scale-in">
            <Bot size={48} className="mx-auto mb-4 text-gray-400 floating" />
            <p className="text-lg mb-2 animate-slide-up" style={{animationDelay: '0.2s'}}>Welcome to QuickTask AI!</p>
            <p className="text-sm animate-slide-up" style={{animationDelay: '0.3s'}}>
              Ask me anything about productivity, task management, or general questions.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={`flex gap-3 message-enter ${
                  message.type === 'user' ? 'justify-end animate-slide-right' : 'justify-start animate-slide-left'
                }`}
                style={{animationDelay: `${index * 0.1}s`}}
              >
                {message.type === 'ai' && (
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 hover-pulse">
                    <Bot size={16} className="text-white" />
                  </div>
                )}
                
                <div
                  className={`max-w-[80%] p-3 rounded-lg transition-all duration-300 hover-lift ${
                    message.type === 'user'
                      ? 'bg-primary text-white glass hover-glow'
                      : 'bg-white border border-gray-200 text-gray-800 glass hover-scale'
                  }`}
                >
                  <p className="whitespace-pre-wrap typewriter">{message.content}</p>
                  <p
                    className={`text-xs mt-2 ${
                      message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>

                {message.type === 'user' && (
                  <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center flex-shrink-0 hover-pulse">
                    <User size={16} className="text-white" />
                  </div>
                )}
              </div>
            ))}
            
            {loading && (
              <div className="flex gap-3 justify-start animate-slide-left">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 animate-pulse">
                  <Bot size={16} className="text-white" />
                </div>
                <div className="bg-white border border-gray-200 text-gray-800 p-3 rounded-lg glass shimmer">
                  <div className="flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin" />
                    <span className="typewriter">Thinking...</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center gap-2 animate-slide-down">
          <AlertCircle size={18} className="animate-pulse" />
          {error}
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={askAI} className="flex gap-2 animate-slide-up" style={{animationDelay: '0.2s'}}>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent hover-lift transition-all duration-300"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all duration-300 hover-scale hover-glow"
        >
          {loading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Send size={18} className="transition-transform duration-300 hover:translate-x-1" />
          )}
          {loading ? 'Sending...' : 'Get Answer'}
        </button>
      </form>

      {/* Tips */}
      {messages.length === 0 && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg glass hover-lift animate-slide-up" style={{animationDelay: '0.3s'}}>
          <p className="text-sm text-blue-700 font-medium mb-1 animate-slide-up" style={{animationDelay: '0.4s'}}>💡 Try asking:</p>
          <ul className="text-sm text-blue-600 space-y-1">
            <li className="animate-slide-up" style={{animationDelay: '0.5s'}}>• "How can I be more productive?"</li>
            <li className="animate-slide-up" style={{animationDelay: '0.6s'}}>• "What's the best way to prioritize tasks?"</li>
            <li className="animate-slide-up" style={{animationDelay: '0.7s'}}>• "Give me tips for time management"</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;