import React from 'react';
import './Slider.css';
export const Slider = ({ value, onChange, min = 0, max = 100, step = 1, label, showValue = false, disabled = false, className = '', }) => {
    const percentage = ((value - min) / (max - min)) * 100;
    return (React.createElement("div", { className: `slider-wrapper ${className}` },
        label && (React.createElement("div", { className: "slider-header" },
            React.createElement("label", { className: "slider-label" }, label),
            showValue && React.createElement("span", { className: "slider-value" }, value))),
        React.createElement("div", { className: "slider-container" },
            React.createElement("input", { type: "range", min: min, max: max, step: step, value: value, onChange: (e) => onChange(Number(e.target.value)), disabled: disabled, className: "slider-input", style: {
                    background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${percentage}%, #e5e7eb ${percentage}%, #e5e7eb 100%)`,
                } }))));
};
