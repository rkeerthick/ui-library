import React from 'react';
import './Skeleton.css';
export const Skeleton = ({ variant = 'text', width, height, className = '', }) => {
    const style = {
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
    };
    return (React.createElement("div", { className: `skeleton skeleton--${variant} ${className}`, style: style }));
};
