import React, { useState, useRef, useEffect } from 'react';
import './Popover.css';
export const Popover = ({ trigger, content, position = 'bottom', className = '', }) => {
    const [isOpen, setIsOpen] = useState(false);
    const popoverRef = useRef(null);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (popoverRef.current && !popoverRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    return (React.createElement("div", { className: `popover-wrapper ${className}`, ref: popoverRef },
        React.createElement("div", { className: "popover-trigger", onClick: () => setIsOpen(!isOpen) }, trigger),
        isOpen && (React.createElement("div", { className: `popover popover--${position}` }, content))));
};
