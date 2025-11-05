import React from 'react';
import './Table.css';
export function Table({ columns, data, striped = false, hoverable = true, className = '', }) {
    return (React.createElement("div", { className: `table-container ${className}` },
        React.createElement("table", { className: `table ${striped ? 'table--striped' : ''} ${hoverable ? 'table--hoverable' : ''}` },
            React.createElement("thead", { className: "table-header" },
                React.createElement("tr", null, columns.map((column) => (React.createElement("th", { key: column.key, className: "table-header-cell", style: { width: column.width } }, column.header))))),
            React.createElement("tbody", { className: "table-body" }, data.map((item, index) => (React.createElement("tr", { key: index, className: "table-row" }, columns.map((column) => (React.createElement("td", { key: column.key, className: "table-cell" }, column.render ? column.render(item) : item[column.key]))))))))));
}
