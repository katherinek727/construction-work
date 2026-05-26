import React from 'react';
import './index.css';

const AppTestSimple: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 p-8">
      <h1 className="text-4xl font-bold text-primary-700 mb-4">
        Construction Work Journal - Simple Test
      </h1>
      <p className="text-lg text-neutral-600 mb-6">
        If you can see this page, React and Tailwind CSS are working!
      </p>
      
      <div className="space-y-4">
        <button className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-medium hover:from-primary-600 hover:to-primary-700 transition-all duration-300">
          Test Primary Button
        </button>
        
        <div className="p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft">
          <h2 className="text-xl font-semibold text-neutral-800 mb-2">Test Card</h2>
          <p className="text-neutral-600">This is a test card with glass morphism effect.</p>
        </div>
      </div>
    </div>
  );
};

export default AppTestSimple;