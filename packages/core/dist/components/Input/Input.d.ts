import React from 'react';
import './Input.css';
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}
export declare const Input: React.FC<InputProps>;
//# sourceMappingURL=Input.d.ts.map