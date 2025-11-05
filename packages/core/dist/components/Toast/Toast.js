import React, { useEffect } from 'react';
import './Toast.css';
export const Toast = ({ message, variant = 'info', duration = 3000, onClose, position = 'top-right', }) => {
    useEffect(() => {
        if (duration > 0) {
            const timer = setTimeout(onClose, duration);
            return () => clearTimeout(timer);
        }
    }, [duration, onClose]);
    return (React.createElement("div", { className: `toast toast--${variant} toast--${position}` },
        React.createElement("span", { className: "toast-message" }, message),
        React.createElement("button", { className: "toast-close", onClick: onClose, "aria-label": "Close" }, "\u00D7")));
};
export const ToastContainer = ({ toasts, onRemove }) => {
    return (React.createElement(React.Fragment, null, toasts.map((toast) => (React.createElement(Toast, { key: toast.id, ...toast, onClose: () => onRemove(toast.id) })))));
};
