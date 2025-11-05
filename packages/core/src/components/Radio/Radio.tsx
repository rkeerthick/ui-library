import React from 'react';
import './Radio.css';

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioProps {
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  name: string;
  error?: string;
  className?: string;
}

export const Radio: React.FC<RadioProps> = ({
  options,
  value,
  onChange,
  name,
  error,
  className = '',
}) => {
  return (
    <div className={`radio-group ${className}`}>
      {options.map((option) => (
        <div key={option.value} className="radio-container">
          <input
            type="radio"
            id={`${name}-${option.value}`}
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={(e) => onChange?.(e.target.value)}
            disabled={option.disabled}
            className="radio-input"
          />
          <label htmlFor={`${name}-${option.value}`} className="radio-label">
            {option.label}
          </label>
        </div>
      ))}
      {error && <span className="radio-error">{error}</span>}
    </div>
  );
};