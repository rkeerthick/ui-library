import React from 'react';
import './Toast.css';
export interface ToastProps {
    message: string;
    variant?: 'info' | 'success' | 'warning' | 'error';
    duration?: number;
    onClose: () => void;
    position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
}
export declare const Toast: React.FC<ToastProps>;
export interface ToastContainerProps {
    toasts: Array<{
        id: string;
    } & ToastProps>;
    onRemove: (id: string) => void;
}
export declare const ToastContainer: React.FC<ToastContainerProps>;
//# sourceMappingURL=Toast.d.ts.map