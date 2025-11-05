import React from 'react';
import './Dropdown.css';
export interface DropdownItem {
    label: string;
    onClick: () => void;
    disabled?: boolean;
    divider?: boolean;
}
export interface DropdownProps {
    trigger: React.ReactNode;
    items: DropdownItem[];
    className?: string;
}
export declare const Dropdown: React.FC<DropdownProps>;
//# sourceMappingURL=Dropdown.d.ts.map