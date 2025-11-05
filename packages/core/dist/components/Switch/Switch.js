import React from 'react';
import './Switch.css';
export const Switch = ({ checked = false, onChange, label, disabled = false, className = '', }) => {
    const handleChange = () => {
        if (!disabled) {
            onChange?.(!checked);
        }
    };
    return (React.createElement("div", { className: `switch-wrapper ${className}` },
        React.createElement("button", { type: "button", role: "switch", "aria-checked": checked, onClick: handleChange, disabled: disabled, className: `switch ${checked ? 'switch--checked' : ''} ${disabled ? 'switch--disabled' : ''}` },
            React.createElement("span", { className: "switch-thumb" })),
        label && React.createElement("span", { className: "switch-label" }, label)));
};
