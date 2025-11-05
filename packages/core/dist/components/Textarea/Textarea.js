import React from 'react';
import './Textarea.css';
export const Textarea = ({ label, error, helperText, className = '', ...props }) => {
    return (React.createElement("div", { className: `textarea-wrapper ${className}` },
        label && React.createElement("label", { className: "textarea-label" }, label),
        React.createElement("textarea", { className: `textarea ${error ? 'textarea--error' : ''}`, ...props }),
        helperText && !error && React.createElement("span", { className: "textarea-helper" }, helperText),
        error && React.createElement("span", { className: "textarea-error" }, error)));
};
