import React from 'react';
import './Table.css';
export interface TableColumn<T> {
    key: string;
    header: string;
    render?: (item: T) => React.ReactNode;
    width?: string;
}
export interface TableProps<T> {
    columns: TableColumn<T>[];
    data: T[];
    striped?: boolean;
    hoverable?: boolean;
    className?: string;
}
export declare function Table<T extends Record<string, any>>({ columns, data, striped, hoverable, className, }: TableProps<T>): React.JSX.Element;
//# sourceMappingURL=Table.d.ts.map