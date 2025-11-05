import React from 'react';
import './Card.css';
export interface CardProps {
    children: React.ReactNode;
    className?: string;
    hoverable?: boolean;
}
export interface CardHeaderProps {
    children: React.ReactNode;
    className?: string;
}
export interface CardBodyProps {
    children: React.ReactNode;
    className?: string;
}
export interface CardFooterProps {
    children: React.ReactNode;
    className?: string;
}
export declare const Card: React.FC<CardProps>;
export declare const CardHeader: React.FC<CardHeaderProps>;
export declare const CardBody: React.FC<CardBodyProps>;
export declare const CardFooter: React.FC<CardFooterProps>;
//# sourceMappingURL=Card.d.ts.map