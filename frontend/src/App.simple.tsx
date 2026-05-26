import React from 'react';

const AppSimple: React.FC = () => {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#faf5ff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#581c87', marginBottom: '1rem' }}>
          Construction Work Journal
        </h1>
        <p style={{ fontSize: '1.125rem', color: '#525252', marginBottom: '2rem' }}>
          Simple React test - no Tailwind CSS
        </p>
        <div style={{ 
          padding: '1.5rem', 
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          borderRadius: '1rem',
          boxShadow: '0 2px 20px -3px rgba(0, 0, 0, 0.05)',
          maxWidth: '400px',
          margin: '0 auto 2rem'
        }}>
          <h2 style={{ fontSize: '1.25rem', color: '#171717', marginBottom: '0.5rem' }}>
            Test Card
          </h2>
          <p style={{ color: '#525252' }}>
            If you can see this, React is working correctly.
          </p>
        </div>
        <button 
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#a855f7',
            color: 'white',
            border: 'none',
            borderRadius: '0.75rem',
            fontSize: '1rem',
            fontWeight: '500',
            cursor: 'pointer'
          }}
          onClick={() => alert('React is working!')}
        >
          Test React Click
        </button>
      </div>
    </div>
  );
};

export default AppSimple;