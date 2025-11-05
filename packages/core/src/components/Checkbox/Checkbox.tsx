import React from 'react';
import './Checkbox.css';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  error,
  className = '',
  id,
  ...props
}) => {
  const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`checkbox-wrapper ${className}`}>
      <div className="checkbox-container">
        <input
          type="checkbox"
          id={checkboxId}
          className="checkbox-input"
          {...props}
        />
        <label htmlFor={checkboxId} className="checkbox-label">
          {label}
        </label>
      </div>
      {error && <span className="checkbox-error">{error}</span>}
    </div>
  );
};