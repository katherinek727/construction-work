import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  className = '',
  disabled,
  ...props
}) => {
  // Replace Tailwind CSS classes with inline styles
  const getVariantStyle = () => {
    switch (variant) {
      case 'primary':
        return {
          background: 'linear-gradient(to right, #a855f7, #9333ea)',
          color: 'white',
          border: 'none',
          boxShadow: '0 10px 40px -15px rgba(168, 85, 247, 0.15)',
        };
      case 'secondary':
        return {
          background: 'linear-gradient(to right, #fce7f3, #fbcfe8)',
          color: '#db2777',
          border: '1px solid #fbcfe8',
        };
      case 'outline':
        return {
          background: 'rgba(255, 255, 255, 0.8)',
          color: '#9333ea',
          border: '2px solid #e9d5ff',
          backdropFilter: 'blur(8px)',
        };
      case 'ghost':
        return {
          background: 'transparent',
          color: '#525252',
          border: 'none',
        };
      case 'danger':
        return {
          background: 'linear-gradient(to right, #ef4444, #dc2626)',
          color: 'white',
          border: 'none',
        };
      default:
        return {
          background: 'linear-gradient(to right, #a855f7, #9333ea)',
          color: 'white',
          border: 'none',
        };
    }
  };

  const getSizeStyle = () => {
    switch (size) {
      case 'sm':
        return { 
          padding: '0.625rem 1rem', 
          fontSize: '0.875rem', 
          borderRadius: '0.5rem',
          boxShadow: '0 2px 20px -3px rgba(0, 0, 0, 0.05), 0 10px 15px -2px rgba(0, 0, 0, 0.03)'
        };
      case 'md':
        return { 
          padding: '0.75rem 1.25rem', 
          fontSize: '1rem', 
          borderRadius: '0.75rem',
          boxShadow: '0 2px 20px -3px rgba(0, 0, 0, 0.05), 0 10px 15px -2px rgba(0, 0, 0, 0.03)'
        };
      case 'lg':
        return { 
          padding: '0.875rem 1.5rem', 
          fontSize: '1.125rem', 
          borderRadius: '0.75rem',
          boxShadow: '0 2px 20px -3px rgba(0, 0, 0, 0.05), 0 10px 15px -2px rgba(0, 0, 0, 0.03)'
        };
      default:
        return { 
          padding: '0.75rem 1.25rem', 
          fontSize: '1rem', 
          borderRadius: '0.75rem' 
        };
    }
  };

  const variantStyle = getVariantStyle();
  const sizeStyle = getSizeStyle();
  const widthStyle = fullWidth ? { width: '100%' } : {};

  const buttonStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 500,
    transition: 'all 0.3s ease-out',
    outline: 'none',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled || loading ? 0.5 : 1,
    fontFamily: "'Inter', system-ui, sans-serif",
    ...variantStyle,
    ...sizeStyle,
    ...widthStyle,
  };

  // Hover effect
  const hoverStyle = variant === 'primary' ? {
    background: 'linear-gradient(to right, #9333ea, #7e22ce)',
    boxShadow: '0 8px 30px -5px rgba(0, 0, 0, 0.12), 0 20px 40px -5px rgba(0, 0, 0, 0.08)'
  } : {};

  return (
    <button
      style={buttonStyle}
      disabled={disabled || loading}
      onMouseEnter={(e) => {
        if (!disabled && !loading && variant === 'primary') {
          Object.assign(e.currentTarget.style, hoverStyle);
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled && !loading && variant === 'primary') {
          Object.assign(e.currentTarget.style, variantStyle);
        }
      }}
      {...props}
    >
      {loading ? (
        <>
          <svg
            style={{
              animation: 'spin 1s linear infinite',
              marginRight: '0.75rem',
              height: '1rem',
              width: '1rem',
            }}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              style={{ opacity: 0.25 }}
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              style={{ opacity: 0.75 }}
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span style={{ fontWeight: 500 }}>Processing...</span>
        </>
      ) : (
        <>
          {Icon && iconPosition === 'left' && (
            <Icon style={{ 
              height: '1rem', 
              width: '1rem', 
              marginRight: children ? '0.75rem' : '0' 
            }} />
          )}
          <span style={{ fontWeight: 500 }}>{children}</span>
          {Icon && iconPosition === 'right' && (
            <Icon style={{ 
              height: '1rem', 
              width: '1rem', 
              marginLeft: children ? '0.75rem' : '0' 
            }} />
          )}
        </>
      )}
    </button>
  );
};

export default Button;