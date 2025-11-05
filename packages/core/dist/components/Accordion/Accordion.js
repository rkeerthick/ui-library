import React, { useState } from 'react';
import './Accordion.css';
export const Accordion = ({ items, allowMultiple = false, defaultOpen = [], className = '', }) => {
    const [openItems, setOpenItems] = useState(defaultOpen);
    const toggleItem = (itemId) => {
        if (allowMultiple) {
            setOpenItems(prev => prev.includes(itemId)
                ? prev.filter(id => id !== itemId)
                : [...prev, itemId]);
        }
        else {
            setOpenItems(prev => prev.includes(itemId) ? [] : [itemId]);
        }
    };
    return (React.createElement("div", { className: `accordion ${className}` }, items.map((item) => {
        const isOpen = openItems.includes(item.id);
        return (React.createElement("div", { key: item.id, className: "accordion-item" },
            React.createElement("button", { className: `accordion-header ${isOpen ? 'accordion-header--open' : ''}`, onClick: () => toggleItem(item.id) },
                React.createElement("span", null, item.title),
                React.createElement("span", { className: `accordion-icon ${isOpen ? 'accordion-icon--open' : ''}` }, "\u25BC")),
            React.createElement("div", { className: `accordion-content ${isOpen ? 'accordion-content--open' : ''}` },
                React.createElement("div", { className: "accordion-content-inner" }, item.content))));
    })));
};
