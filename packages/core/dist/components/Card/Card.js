import React from 'react';
import './Card.css';
export const Card = ({ children, className = '', hoverable = false }) => {
    return (React.createElement("div", { className: `card ${hoverable ? 'card--hoverable' : ''} ${className}` }, children));
};
export const CardHeader = ({ children, className = '' }) => {
    return React.createElement("div", { className: `card-header ${className}` }, children);
};
export const CardBody = ({ children, className = '' }) => {
    return React.createElement("div", { className: `card-body ${className}` }, children);
};
export const CardFooter = ({ children, className = '' }) => {
    return React.createElement("div", { className: `card-footer ${className}` }, children);
};
