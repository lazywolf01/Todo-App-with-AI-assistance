import React from 'react';
import TaskManager from './components/TaskManager';
import AIAssistant from './components/AIAssistant';

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full floating stagger-1"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-blue-300/20 rounded-full floating stagger-2"></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 bg-purple-300/20 rounded-full floating stagger-3"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-pink-300/10 rounded-full floating stagger-4"></div>
        <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-yellow-300/20 rounded-full floating stagger-5"></div>
      </div>

      {/* Header */}
      <header className="text-center py-8 px-4 animate-slide-up">
        <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-lg hover-glow">
          QuickTask AI
        </h1>
        <p className="text-xl text-white/90 animate-slide-up stagger-1">
          Your smart to-do manager with an AI helper
        </p>
      </header>

      {/* Main Container - 2 Column Layout */}
      <main className="max-w-7xl mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Section: Task Manager */}
          <div className="glass rounded-xl shadow-2xl p-6 hover-lift animate-slide-left">
            <TaskManager />
          </div>

          {/* Right Section: AI Assistant */}
          <div className="glass rounded-xl shadow-2xl p-6 hover-lift animate-slide-right">
            <AIAssistant />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 px-4 text-white/80 text-sm animate-slide-up stagger-2">
        <div className="inline-block hover-scale">
          Built By Alok With Love ❤️
        </div>
      </footer>
    </div>
  );
}

export default App;
