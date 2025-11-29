import React from 'react';

const variants = {
  primary: 'linear-gradient(135deg, #3b82f6, #2563eb)',
  outline: 'transparent',
  subtle: 'rgba(15,23,42,0.9)'
};

const Button = ({ children, variant = 'primary', size = 'md', onClick, type = 'button', disabled }) => {
  const padding = size === 'sm' ? '0.3rem 0.75rem' : '0.45rem 0.9rem';
  const fontSize = size === 'sm' ? '0.74rem' : '0.8rem';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        padding,
        fontSize,
        borderRadius: 999,
        border:
          variant === 'outline'
            ? '1px solid rgba(148,163,184,0.6)'
            : '1px solid rgba(15,23,42,1)',
        background: variants[variant],
        color: variant === 'outline' ? '#e5e7eb' : '#e5e7eb',
        cursor: disabled ? 'default' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        transition: 'transform 0.15s ease-out, box-shadow 0.15s ease-out, background 0.15s ease-out'
      }}
      onMouseDown={(e) => {
        if (!disabled) e.currentTarget.style.transform = 'scale(0.97)';
      }}
      onMouseUp={(e) => {
        if (!disabled) e.currentTarget.style.transform = 'scale(1)';
      }}
    >
      {children}
    </button>
  );
};

export default Button;
