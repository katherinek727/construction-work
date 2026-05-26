import React from 'react';
import './index.css';

const AppMinimal: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-purple-800 mb-4">
          Construction Work Journal
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          React is working! This is a minimal test page.
        </p>
        <div className="space-y-4">
          <div className="p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft max-w-md mx-auto">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Test Card</h2>
            <p className="text-gray-600">If you can see this, React and Tailwind CSS are working correctly.</p>
          </div>
          <button 
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-300"
            onClick={() => alert('React is working!')}
          >
            Test React Click
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppMinimal;