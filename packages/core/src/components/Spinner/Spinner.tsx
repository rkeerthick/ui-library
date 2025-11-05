import React from 'react';
import './Spinner.css';

export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'primary' | 'secondary' | 'white';
  className?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  variant = 'primary',
  className = '',
}) => {
  return (
    <div
      className={`spinner spinner--${size} spinner--${variant} ${className}`}
      role="status"
      aria-label="Loading"
    >
      <span className="spinner-sr-only">Loading...</span>
    </div>
  );
};