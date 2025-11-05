import React from 'react';
import './Spinner.css';
export const Spinner = ({ size = 'md', variant = 'primary', className = '', }) => {
    return (React.createElement("div", { className: `spinner spinner--${size} spinner--${variant} ${className}`, role: "status", "aria-label": "Loading" },
        React.createElement("span", { className: "spinner-sr-only" }, "Loading...")));
};
