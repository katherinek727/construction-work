import React from 'react';

const AppTest: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 p-8">
      <h1 className="text-4xl font-bold text-primary-700 mb-4">
        Construction Work Journal - Test Page
      </h1>
      <p className="text-lg text-neutral-600 mb-6">
        If you can see this page, React and Tailwind CSS are working!
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-neutral-800 mb-2">Backend Status</h2>
          <p className="text-neutral-600">API: http://localhost:3000/api</p>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-neutral-800 mb-2">Frontend Status</h2>
          <p className="text-neutral-600">Running on: http://localhost:5174</p>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-neutral-800 mb-2">Design System</h2>
          <p className="text-neutral-600">Refined feminine aesthetic</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <button className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-medium hover:from-primary-600 hover:to-primary-700 transition-all duration-300">
          Test Primary Button
        </button>
        
        <button className="px-6 py-3 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white rounded-xl font-medium hover:from-secondary-600 hover:to-secondary-700 transition-all duration-300 ml-4">
          Test Secondary Button
        </button>
      </div>
      
      <div className="mt-8 p-6 bg-gradient-to-r from-primary-100 to-secondary-100 rounded-2xl">
        <h3 className="text-2xl font-bold text-neutral-800 mb-3 gradient-text">
          Refined Feminine Design
        </h3>
        <p className="text-neutral-700">
          The application has been transformed with a lavender and rose color palette,
          elegant typography, and sophisticated visual effects.
        </p>
      </div>
    </div>
  );
};

export default AppTest;