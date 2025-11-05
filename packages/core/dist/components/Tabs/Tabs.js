import React, { useState } from 'react';
import './Tabs.css';
export const Tabs = ({ tabs, defaultTab, onChange, className = '', }) => {
    const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);
    const handleTabClick = (tabId, disabled) => {
        if (!disabled) {
            setActiveTab(tabId);
            onChange?.(tabId);
        }
    };
    const activeTabContent = tabs.find(tab => tab.id === activeTab)?.content;
    return (React.createElement("div", { className: `tabs ${className}` },
        React.createElement("div", { className: "tabs-header" }, tabs.map((tab) => (React.createElement("button", { key: tab.id, className: `tabs-button ${activeTab === tab.id ? 'tabs-button--active' : ''} ${tab.disabled ? 'tabs-button--disabled' : ''}`, onClick: () => handleTabClick(tab.id, tab.disabled), disabled: tab.disabled }, tab.label)))),
        React.createElement("div", { className: "tabs-content" }, activeTabContent)));
};
