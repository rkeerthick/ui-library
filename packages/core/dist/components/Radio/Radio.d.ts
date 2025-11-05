import React from 'react';
import './Radio.css';
export interface RadioOption {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface RadioProps {
    options: RadioOption[];
    value?: string;
    onChange?: (value: string) => void;
    name: string;
    error?: string;
    className?: string;
}
export declare const Radio: React.FC<RadioProps>;
//# sourceMappingURL=Radio.d.ts.map