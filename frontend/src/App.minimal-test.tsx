import React, { useState } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import WorkEntryForm from './components/WorkEntry/WorkEntryForm';

const AppMinimalTest: React.FC = () => {
  const [showForm, setShowForm] = useState(true);
  const [message, setMessage] = useState('');

  const handleFormSuccess = () => {
    setMessage('Form submitted successfully!');
    setShowForm(false);
    setTimeout(() => {
      setMessage('');
      setShowForm(true);
    }, 2000);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#faf5ff',
        padding: '2rem',
        fontFamily: "'Inter', system-ui, sans-serif",
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
        }}>
          <h1 style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            color: '#171717',
            marginBottom: '1rem',
            textAlign: 'center',
          }}>
            Work Entry Form Test
          </h1>
          
          <p style={{
            color: '#525252',
            marginBottom: '2rem',
            textAlign: 'center',
          }}>
            This is a minimal test page to check if the form submission works.
          </p>

          {message && (
            <div style={{
              padding: '1rem',
              backgroundColor: '#d1fae5',
              border: '1px solid #a7f3d0',
              borderRadius: '0.5rem',
              color: '#065f46',
              marginBottom: '2rem',
              textAlign: 'center',
            }}>
              {message}
            </div>
          )}

          <div style={{
            backgroundColor: 'white',
            borderRadius: '1rem',
            boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
          }}>
            {showForm ? (
              <WorkEntryForm
                entryId={null}
                onClose={() => setShowForm(false)}
                onSuccess={handleFormSuccess}
              />
            ) : (
              <div style={{ padding: '3rem', textAlign: 'center' }}>
                <p style={{ color: '#525252', marginBottom: '1.5rem' }}>
                  Form closed. Click the button below to open it again.
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#a855f7',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.75rem',
                    fontSize: '1rem',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  Open Form
                </button>
              </div>
            )}
          </div>

          <div style={{
            marginTop: '2rem',
            padding: '1.5rem',
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            borderRadius: '1rem',
            border: '1px solid #e5e5e5',
          }}>
            <h2 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              color: '#171717',
              marginBottom: '1rem',
            }}>
              Debug Information
            </h2>
            <p style={{ color: '#525252', marginBottom: '0.5rem' }}>
              Check browser console for form submission logs.
            </p>
            <p style={{ color: '#525252', fontSize: '0.875rem' }}>
              The form has debugging logs that will show:
              <br />1. When form is submitted
              <br />2. What data is being sent
              <br />3. If submission succeeds or fails
            </p>
          </div>
        </div>
      </div>
    </QueryClientProvider>
  );
};

export default AppMinimalTest;


          <div style={{
            marginTop: '1rem',
            padding: '1rem',
            backgroundColor: '#fef3c7',
            border: '1px solid #fbbf24',
            borderRadius: '0.5rem',
            color: '#92400e',
            fontSize: '0.875rem',
          }}>
            <strong>Important:</strong> Open browser developer tools (F12) and check the Console tab to see form submission logs.
          </div>