import React from 'react';
import './Checkbox.css';
export const Checkbox = ({ label, error, className = '', id, ...props }) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;
    return (React.createElement("div", { className: `checkbox-wrapper ${className}` },
        React.createElement("div", { className: "checkbox-container" },
            React.createElement("input", { type: "checkbox", id: checkboxId, className: "checkbox-input", ...props }),
            React.createElement("label", { htmlFor: checkboxId, className: "checkbox-label" }, label)),
        error && React.createElement("span", { className: "checkbox-error" }, error)));
};
