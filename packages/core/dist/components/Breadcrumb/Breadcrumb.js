import React from 'react';
import './Breadcrumb.css';
export const Breadcrumb = ({ items, separator = '/', className = '', }) => {
    return (React.createElement("nav", { className: `breadcrumb ${className}`, "aria-label": "Breadcrumb" },
        React.createElement("ol", { className: "breadcrumb-list" }, items.map((item, index) => (React.createElement("li", { key: index, className: "breadcrumb-item" }, index < items.length - 1 ? (React.createElement(React.Fragment, null,
            item.href ? (React.createElement("a", { href: item.href, className: "breadcrumb-link" }, item.label)) : item.onClick ? (React.createElement("button", { className: "breadcrumb-button", onClick: item.onClick }, item.label)) : (React.createElement("span", { className: "breadcrumb-text" }, item.label)),
            React.createElement("span", { className: "breadcrumb-separator" }, separator))) : (React.createElement("span", { className: "breadcrumb-current", "aria-current": "page" }, item.label))))))));
};
