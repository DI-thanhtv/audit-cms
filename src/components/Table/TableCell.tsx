import type { ReactNode } from "react";

interface TableCellProps {
  children: ReactNode;
  align?: "left" | "center" | "right";
  width?: string;
  className?: string;
}

export default function TableCell({
  children,
  align = "left",
  width,
  className = "",
}: TableCellProps) {
  const alignClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <td
      className={`
        px-4 py-3 text-sm text-gray-900
        ${alignClasses[align]}
        ${className}
      `}
      style={{ width }}
    >
      {children}
    </td>
  );
}
