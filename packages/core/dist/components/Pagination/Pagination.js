import React from 'react';
import './Pagination.css';
export const Pagination = ({ currentPage, totalPages, onPageChange, maxVisible = 5, className = '', }) => {
    const getPageNumbers = () => {
        const pages = [];
        const halfVisible = Math.floor(maxVisible / 2);
        let startPage = Math.max(1, currentPage - halfVisible);
        let endPage = Math.min(totalPages, currentPage + halfVisible);
        if (currentPage <= halfVisible) {
            endPage = Math.min(totalPages, maxVisible);
        }
        if (currentPage >= totalPages - halfVisible) {
            startPage = Math.max(1, totalPages - maxVisible + 1);
        }
        if (startPage > 1) {
            pages.push(1);
            if (startPage > 2)
                pages.push('...');
        }
        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }
        if (endPage < totalPages) {
            if (endPage < totalPages - 1)
                pages.push('...');
            pages.push(totalPages);
        }
        return pages;
    };
    const handlePrevious = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };
    const handleNext = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };
    return (React.createElement("div", { className: `pagination ${className}` },
        React.createElement("button", { className: "pagination-button", onClick: handlePrevious, disabled: currentPage === 1, "aria-label": "Previous page" }, "\u2190 Previous"),
        React.createElement("div", { className: "pagination-pages" }, getPageNumbers().map((page, index) => (React.createElement(React.Fragment, { key: index }, page === '...' ? (React.createElement("span", { className: "pagination-ellipsis" }, "...")) : (React.createElement("button", { className: `pagination-page ${currentPage === page ? 'pagination-page--active' : ''}`, onClick: () => onPageChange(page) }, page)))))),
        React.createElement("button", { className: "pagination-button", onClick: handleNext, disabled: currentPage === totalPages, "aria-label": "Next page" }, "Next \u2192")));
};
