import React from 'react';
import './Input.css';
export const Input = ({ label, error, helperText, leftIcon, rightIcon, className = '', ...props }) => {
    return (React.createElement("div", { className: `input-wrapper ${className}` },
        label && React.createElement("label", { className: "input-label" }, label),
        React.createElement("div", { className: "input-container" },
            leftIcon && React.createElement("span", { className: "input-icon input-icon--left" }, leftIcon),
            React.createElement("input", { className: `input ${error ? 'input--error' : ''} ${leftIcon ? 'input--with-left-icon' : ''} ${rightIcon ? 'input--with-right-icon' : ''}`, ...props }),
            rightIcon && React.createElement("span", { className: "input-icon input-icon--right" }, rightIcon)),
        helperText && !error && React.createElement("span", { className: "input-helper" }, helperText),
        error && React.createElement("span", { className: "input-error" }, error)));
};
