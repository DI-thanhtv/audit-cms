import React from "react";
import {
  TableRoot,
  TableHeader,
  TableHeaderRow,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
  TableLoading,
} from "./Table";

export interface TableColumn<T = any> {
  key: string;
  title: string;
  dataIndex: string;
  render?: (value: any, record: T, index: number) => React.ReactNode;
  width?: string;
  align?: "left" | "center" | "right";
}

export interface TableProps<T = any> {
  data: T[];
  columns: TableColumn<T>[];
  loading?: boolean;
  pagination?: {
    current: number;
    pageSize: number;
    total: number;
    onChange: (page: number, pageSize: number) => void;
  };
  rowKey?: string | ((record: T) => string);
  onRow?: (
    record: T,
    index: number,
  ) => {
    onClick?: () => void;
    onDoubleClick?: () => void;
  };
  className?: string;
}

export default function DataTable<T = any>({
  data,
  columns,
  loading = false,
  pagination,
  rowKey = "id",
  onRow,
  className = "",
}: TableProps<T>) {
  const getRowKey = (record: T, index: number) => {
    if (typeof rowKey === "function") {
      return rowKey(record);
    }
    return (record as Record<string, unknown>)[rowKey] ?? index;
  };

  if (loading) {
    return <TableLoading className={className} />;
  }

  return (
    <TableRoot className={className}>
      <TableHeader>
        <TableHeaderRow>
          {columns.map((column) => (
            <TableHeaderCell
              key={column.key}
              align={column.align}
              width={column.width}
            >
              {column.title}
            </TableHeaderCell>
          ))}
        </TableHeaderRow>
      </TableHeader>

      <TableBody>
        {data.map((record, index) => {
          const key = getRowKey(record, index);
          const rowProps = onRow?.(record, index) ?? {};

          return (
            <TableRow
              key={String(key)}
              onClick={rowProps.onClick}
              onDoubleClick={rowProps.onDoubleClick}
            >
              {columns.map((column) => {
                const value = (record as Record<string, unknown>)[
                  column.dataIndex
                ];
                const cellContent = column.render
                  ? column.render(value, record, index)
                  : String(value ?? "");

                return (
                  <TableCell key={column.key} align={column.align}>
                    {cellContent}
                  </TableCell>
                );
              })}
            </TableRow>
          );
        })}
      </TableBody>

      {pagination ? (
        <TablePagination
          current={pagination.current}
          pageSize={pagination.pageSize}
          total={pagination.total}
          onChange={pagination.onChange}
        />
      ) : null}
    </TableRoot>
  );
}
