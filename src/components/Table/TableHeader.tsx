import type { ReactNode } from "react";

interface TableHeaderProps {
  children: ReactNode;
  className?: string;
}

export default function TableHeader({ children }: TableHeaderProps) {
  return <thead className="bg-gray-50">{children}</thead>;
}
