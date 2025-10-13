import type { ReactNode } from "react";

interface TableHeaderCellProps {
  children: ReactNode;
  align?: "left" | "center" | "right";
  width?: string;
  className?: string;
}

export default function TableHeaderCell({
  children,
  align = "left",
  width,
  className = "",
}: TableHeaderCellProps) {
  const alignClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <th
      className={`
        px-4 py-3 text-sm font-medium text-gray-700 border-b border-gray-200
        ${alignClasses[align]}
        ${className}
      `}
      style={{ width }}
    >
      <div className="flex items-center space-x-1">
        <span>{children}</span>
      </div>
    </th>
  );
}
