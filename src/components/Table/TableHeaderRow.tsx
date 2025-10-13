import type { ReactNode } from "react";

interface TableHeaderRowProps {
  children: ReactNode;
  className?: string;
}

export default function TableHeaderRow({
  children,
  className = "",
}: TableHeaderRowProps) {
  return <tr className={className}>{children}</tr>;
}
