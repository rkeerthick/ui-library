import React from 'react';
import './Radio.css';
export const Radio = ({ options, value, onChange, name, error, className = '', }) => {
    return (React.createElement("div", { className: `radio-group ${className}` },
        options.map((option) => (React.createElement("div", { key: option.value, className: "radio-container" },
            React.createElement("input", { type: "radio", id: `${name}-${option.value}`, name: name, value: option.value, checked: value === option.value, onChange: (e) => onChange?.(e.target.value), disabled: option.disabled, className: "radio-input" }),
            React.createElement("label", { htmlFor: `${name}-${option.value}`, className: "radio-label" }, option.label)))),
        error && React.createElement("span", { className: "radio-error" }, error)));
};
