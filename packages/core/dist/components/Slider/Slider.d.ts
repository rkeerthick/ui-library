import React from 'react';
import './Slider.css';
export interface SliderProps {
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    label?: string;
    showValue?: boolean;
    disabled?: boolean;
    className?: string;
}
export declare const Slider: React.FC<SliderProps>;
//# sourceMappingURL=Slider.d.ts.map