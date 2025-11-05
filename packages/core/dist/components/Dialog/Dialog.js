import React, { useEffect } from 'react';
import './Dialog.css';
export const Dialog = ({ isOpen, onClose, title, children, footer, size = 'md', className = '', }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        }
        else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);
    if (!isOpen)
        return null;
    return (React.createElement("div", { className: "dialog-overlay", onClick: onClose },
        React.createElement("div", { className: `dialog dialog--${size} ${className}`, onClick: (e) => e.stopPropagation(), role: "dialog", "aria-modal": "true" },
            title && (React.createElement("div", { className: "dialog-header" },
                React.createElement("h2", { className: "dialog-title" }, title),
                React.createElement("button", { className: "dialog-close", onClick: onClose, "aria-label": "Close" }, "\u00D7"))),
            React.createElement("div", { className: "dialog-body" }, children),
            footer && React.createElement("div", { className: "dialog-footer" }, footer))));
};
