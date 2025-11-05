import React from 'react';
import './Alert.css';
export const Alert = ({ children, variant = 'info', title, onClose, className = '', }) => {
    return (React.createElement("div", { className: `alert alert--${variant} ${className}`, role: "alert" },
        React.createElement("div", { className: "alert-content" },
            title && React.createElement("div", { className: "alert-title" }, title),
            React.createElement("div", { className: "alert-description" }, children)),
        onClose && (React.createElement("button", { className: "alert-close", onClick: onClose, "aria-label": "Close" }, "\u00D7"))));
};
