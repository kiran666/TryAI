import React from 'react';
import '../styles/branding/Card.scss';

type CardProps = {
  children: React.ReactNode;
  className?: string;
};

const Card: React.FC<CardProps> = ({ children, className = '' }) => (
  <div className={`blinkit-card ${className}`}>
    {children}
  </div>
);

export default Card;
