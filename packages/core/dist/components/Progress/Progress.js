import React from 'react';
import './Progress.css';
export const Progress = ({ value, max = 100, size = 'md', variant = 'primary', showLabel = false, className = '', }) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
    return (React.createElement("div", { className: `progress-wrapper ${className}` },
        React.createElement("div", { className: `progress progress--${size}` },
            React.createElement("div", { className: `progress-bar progress-bar--${variant}`, style: { width: `${percentage}%` }, role: "progressbar", "aria-valuenow": value, "aria-valuemin": 0, "aria-valuemax": max })),
        showLabel && (React.createElement("span", { className: "progress-label" },
            Math.round(percentage),
            "%"))));
};
