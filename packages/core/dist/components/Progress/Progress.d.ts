import React from 'react';
import './Progress.css';
export interface ProgressProps {
    value: number;
    max?: number;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'primary' | 'success' | 'warning' | 'error';
    showLabel?: boolean;
    className?: string;
}
export declare const Progress: React.FC<ProgressProps>;
//# sourceMappingURL=Progress.d.ts.map