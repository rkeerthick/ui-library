import React from 'react';
import './Badge.css';
export const Badge = ({ children, variant = 'default', size = 'md', className = '', }) => {
    return (React.createElement("span", { className: `badge badge--${variant} badge--${size} ${className}` }, children));
};
