import React from 'react';
import './Avatar.css';
export const Avatar = ({ src, alt = 'Avatar', size = 'md', fallback, className = '', }) => {
    const [imageError, setImageError] = React.useState(false);
    const getInitials = (name) => {
        if (!name)
            return '?';
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };
    return (React.createElement("div", { className: `avatar avatar--${size} ${className}` }, src && !imageError ? (React.createElement("img", { src: src, alt: alt, onError: () => setImageError(true), className: "avatar-image" })) : (React.createElement("div", { className: "avatar-fallback" }, getInitials(fallback || alt)))));
};
