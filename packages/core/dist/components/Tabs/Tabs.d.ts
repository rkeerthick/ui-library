import React from 'react';
import './Tabs.css';
export interface Tab {
    id: string;
    label: string;
    content: React.ReactNode;
    disabled?: boolean;
}
export interface TabsProps {
    tabs: Tab[];
    defaultTab?: string;
    onChange?: (tabId: string) => void;
    className?: string;
}
export declare const Tabs: React.FC<TabsProps>;
//# sourceMappingURL=Tabs.d.ts.map