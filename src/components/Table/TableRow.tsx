import type { ReactNode } from "react";

interface TableRowProps {
  children: ReactNode;
  onClick?: () => void;
  onDoubleClick?: () => void;
  className?: string;
}

export default function TableRow({
  children,
  onClick,
  onDoubleClick,
  className = "",
}: TableRowProps) {
  return (
    <tr
      className={`hover:bg-gray-50 transition-colors ${className}`}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
    >
      {children}
    </tr>
  );
}
