// packages/core/src/components/Select/Select.tsx
import React, { useState, useRef, useEffect } from 'react';
import './Select.css';
export const Select = ({ options, value, onChange, placeholder = 'Select an option', label, error, disabled = false, className = '', }) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectRef = useRef(null);
    const selectedOption = options.find(opt => opt.value === value);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (selectRef.current && !selectRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    const handleSelect = (optionValue) => {
        onChange?.(optionValue);
        setIsOpen(false);
    };
    return (React.createElement("div", { className: `select-wrapper ${className}` },
        label && React.createElement("label", { className: "select-label" }, label),
        React.createElement("div", { className: "select-container", ref: selectRef },
            React.createElement("button", { type: "button", className: `select-trigger ${isOpen ? 'select-trigger--open' : ''} ${error ? 'select-trigger--error' : ''}`, onClick: () => !disabled && setIsOpen(!isOpen), disabled: disabled },
                React.createElement("span", { className: selectedOption ? '' : 'select-placeholder' }, selectedOption ? selectedOption.label : placeholder),
                React.createElement("span", { className: `select-arrow ${isOpen ? 'select-arrow--open' : ''}` }, "\u25BC")),
            isOpen && (React.createElement("div", { className: "select-dropdown" }, options.map((option) => (React.createElement("button", { key: option.value, type: "button", className: `select-option ${value === option.value ? 'select-option--selected' : ''}`, onClick: () => !option.disabled && handleSelect(option.value), disabled: option.disabled }, option.label)))))),
        error && React.createElement("span", { className: "select-error" }, error)));
};
