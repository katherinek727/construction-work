import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: LucideIcon;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  icon: Icon,
  className = '',
  ...props
}) => {
  const inputId = props.id || `input-${Math.random().toString(36).slice(2, 11)}`;

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.75rem 1rem',
    paddingLeft: Icon ? '0.75rem' : '1rem',
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
    color: '#171717',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    border: `1px solid ${error ? '#ef4444' : '#e5e5e5'}`,
    borderRadius: '0.75rem',
    outline: 'none',
    transition: 'all 0.2s ease',
    fontFamily: "'Inter', system-ui, sans-serif",
    backdropFilter: 'blur(8px)',
  };

  const focusStyle: React.CSSProperties = {
    borderColor: error ? '#ef4444' : '#a855f7',
    boxShadow: `0 0 0 3px ${error ? 'rgba(239, 68, 68, 0.1)' : 'rgba(168, 85, 247, 0.1)'}`,
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: 500,
    color: '#525252',
    marginBottom: '0.375rem',
    fontFamily: "'Inter', system-ui, sans-serif",
  };

  const errorStyle: React.CSSProperties = {
    fontSize: '0.75rem',
    color: '#ef4444',
    marginTop: '0.25rem',
    fontFamily: "'Inter', system-ui, sans-serif",
  };

  const iconContainerStyle: React.CSSProperties = {
    position: 'absolute',
    left: '0.75rem',
    top: '50%',
    transform: 'translateY(-50%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
  };

  const iconStyle: React.CSSProperties = {
    height: '1rem',
    width: '1rem',
    color: error ? '#ef4444' : '#a3a3a3',
  };

  return (
    <div style={{ marginBottom: '1rem' }}>
      {label && (
        <label htmlFor={inputId} style={labelStyle}>
          {label}
          {props.required && <span style={{ color: '#ef4444', marginLeft: '0.25rem' }}>*</span>}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {Icon && (
          <div style={iconContainerStyle}>
            <Icon style={iconStyle} />
          </div>
        )}
        <input
          id={inputId}
          style={inputStyle}
          onFocus={(e) => {
            Object.assign(e.currentTarget.style, focusStyle);
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = error ? '#ef4444' : '#e5e5e5';
            e.currentTarget.style.boxShadow = 'none';
          }}
          {...props}
        />
      </div>
      {error && <div style={errorStyle}>{error}</div>}
    </div>
  );
};

export default Input;