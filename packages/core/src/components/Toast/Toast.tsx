import React, { useEffect } from 'react';
import './Toast.css';

// ✅ Type for a single toast
export interface ToastProps {
  message: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
  duration?: number;
  onClose: () => void;
  position?: 
    | 'top-right'
    | 'top-left'
    | 'bottom-right'
    | 'bottom-left'
    | 'top-center'
    | 'bottom-center';
}

// ✅ Toast Component
export const Toast: React.FC<ToastProps> = ({
  message,
  variant = 'info',
  duration = 3000,
  onClose,
  position = 'top-right',
}) => {
  useEffect(() => {
    if (duration && duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  return (
    <div className={`toast toast--${variant} toast--${position}`}>
      <span className="toast-message">{message}</span>
      <button
        className="toast-close"
        onClick={onClose}
        aria-label="Close"
      >
        ×
      </button>
    </div>
  );
};

// ✅ Extended Toast type with id
export interface ToastItem extends Omit<ToastProps, 'onClose'> {
  id: string;
}

// ✅ Container props
export interface ToastContainerProps {
  toasts: ToastItem[];
  onRemove: (id: string) => void;
}

// ✅ Toast Container Component
export const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  onRemove,
}) => {
  return (
    <>
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          {...toast}
          onClose={() => onRemove(toast.id)}
        />
      ))}
    </>
  );
};
