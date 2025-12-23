import { useState } from 'react';
import Home from './pages/Home';
import History from './pages/History';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'history'>('home');

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold">ContentInsight AI</h1>
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentPage('home')}
                className={`px-4 py-2 rounded ${
                  currentPage === 'home'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                首页
              </button>
              <button
                onClick={() => setCurrentPage('history')}
                className={`px-4 py-2 rounded ${
                  currentPage === 'history'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                历史记录
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="py-8">
        {currentPage === 'home' ? <Home /> : <History />}
      </main>
    </div>
  );
}

export default App;

