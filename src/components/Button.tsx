import React from 'react';
import '../styles/branding/Button.scss';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
};

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', ...props }) => (
  <button className={`blinkit-btn ${variant}`} {...props}>
    {children}
  </button>
);

export default Button;
