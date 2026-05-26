import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  label?: string;
  error?: string;
  icon?: LucideIcon;
  options: SelectOption[];
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const Select: React.FC<SelectProps> = ({
  label,
  error,
  icon: Icon,
  options,
  className = '',
  onChange,
  ...props
}) => {
  const selectId = props.id || `select-${Math.random().toString(36).slice(2, 11)}`;

  const selectStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.75rem 1rem',
    paddingLeft: Icon ? '0.75rem' : '1rem',
    paddingRight: '2.5rem', // Space for arrow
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
    appearance: 'none', // Remove default arrow
    WebkitAppearance: 'none', // Remove default arrow in Safari
    MozAppearance: 'none', // Remove default arrow in Firefox
    cursor: 'pointer',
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

  // Custom arrow style
  const arrowStyle: React.CSSProperties = {
    position: 'absolute',
    right: '0.75rem',
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
    width: '1rem',
    height: '1rem',
    color: '#a3a3a3',
  };

  return (
    <div style={{ marginBottom: '1rem' }}>
      {label && (
        <label htmlFor={selectId} style={labelStyle}>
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
        {/* Custom arrow */}
        <div style={arrowStyle}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            style={{ width: '100%', height: '100%' }}
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <select
          id={selectId}
          style={selectStyle}
          onFocus={(e) => {
            Object.assign(e.currentTarget.style, focusStyle);
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = error ? '#ef4444' : '#e5e5e5';
            e.currentTarget.style.boxShadow = 'none';
          }}
          onChange={onChange}
          {...props}
        >
          <option value="">Select an option</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {error && <div style={errorStyle}>{error}</div>}
    </div>
  );
};

export default Select;