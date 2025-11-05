import React, { useState, useRef } from 'react';
import './Tooltip.css';
export const Tooltip = ({ children, content, position = 'top', className = '', }) => {
    const [isVisible, setIsVisible] = useState(false);
    const tooltipRef = useRef(null);
    return (React.createElement("div", { className: `tooltip-wrapper ${className}`, onMouseEnter: () => setIsVisible(true), onMouseLeave: () => setIsVisible(false), ref: tooltipRef },
        children,
        isVisible && (React.createElement("div", { className: `tooltip tooltip--${position}`, role: "tooltip" }, content))));
};
