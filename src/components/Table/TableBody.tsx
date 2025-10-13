import type { ReactNode } from "react";

interface TableBodyProps {
  children: ReactNode;
  className?: string;
}

export default function TableBody({ children }: TableBodyProps) {
  return <tbody className="divide-y divide-gray-200">{children}</tbody>;
}
