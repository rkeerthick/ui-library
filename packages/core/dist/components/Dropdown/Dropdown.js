import React, { useState, useRef, useEffect } from 'react';
import './Dropdown.css';
export const Dropdown = ({ trigger, items, className = '' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    const handleItemClick = (item) => {
        if (!item.disabled) {
            item.onClick();
            setIsOpen(false);
        }
    };
    return (React.createElement("div", { className: `dropdown ${className}`, ref: dropdownRef },
        React.createElement("div", { className: "dropdown-trigger", onClick: () => setIsOpen(!isOpen) }, trigger),
        isOpen && (React.createElement("div", { className: "dropdown-menu" }, items.map((item, index) => (React.createElement(React.Fragment, { key: index }, item.divider ? (React.createElement("div", { className: "dropdown-divider" })) : (React.createElement("button", { className: `dropdown-item ${item.disabled ? 'dropdown-item--disabled' : ''}`, onClick: () => handleItemClick(item), disabled: item.disabled }, item.label)))))))));
};
