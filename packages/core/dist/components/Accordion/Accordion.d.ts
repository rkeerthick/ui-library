import React from 'react';
import './Accordion.css';
export interface AccordionItem {
    id: string;
    title: string;
    content: React.ReactNode;
}
export interface AccordionProps {
    items: AccordionItem[];
    allowMultiple?: boolean;
    defaultOpen?: string[];
    className?: string;
}
export declare const Accordion: React.FC<AccordionProps>;
//# sourceMappingURL=Accordion.d.ts.map