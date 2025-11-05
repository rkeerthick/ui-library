import React from 'react';
import './Select.css';
export interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface SelectProps {
    options: SelectOption[];
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    label?: string;
    error?: string;
    disabled?: boolean;
    className?: string;
}
export declare const Select: React.FC<SelectProps>;
//# sourceMappingURL=Select.d.ts.map