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

const ButtonSimple: React.FC<ButtonProps> = ({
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
  // Simple inline styles instead of Tailwind classes
  const getVariantStyle = () => {
    switch (variant) {
      case 'primary':
        return {
          background: 'linear-gradient(to right, #a855f7, #9333ea)',
          color: 'white',
          border: 'none',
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
        return { padding: '0.625rem 1rem', fontSize: '0.875rem', borderRadius: '0.5rem' };
      case 'md':
        return { padding: '0.75rem 1.25rem', fontSize: '1rem', borderRadius: '0.75rem' };
      case 'lg':
        return { padding: '0.875rem 1.5rem', fontSize: '1.125rem', borderRadius: '0.75rem' };
      default:
        return { padding: '0.75rem 1.25rem', fontSize: '1rem', borderRadius: '0.75rem' };
    }
  };

  const variantStyle = getVariantStyle();
  const sizeStyle = getSizeStyle();
  const widthStyle = fullWidth ? { width: '100%' } : {};

  const buttonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '500',
    transition: 'all 0.3s ease-out',
    outline: 'none',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled || loading ? 0.5 : 1,
    ...variantStyle,
    ...sizeStyle,
    ...widthStyle,
  };

  return (
    <button
      style={buttonStyle}
      disabled={disabled || loading}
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
          <span style={{ fontWeight: '500' }}>Processing...</span>
        </>
      ) : (
        <>
          {Icon && iconPosition === 'left' && (
            <Icon style={{ height: '1rem', width: '1rem', marginRight: children ? '0.75rem' : '0' }} />
          )}
          <span style={{ fontWeight: '500' }}>{children}</span>
          {Icon && iconPosition === 'right' && (
            <Icon style={{ height: '1rem', width: '1rem', marginLeft: children ? '0.75rem' : '0' }} />
          )}
        </>
      )}
    </button>
  );
};

export default ButtonSimple;