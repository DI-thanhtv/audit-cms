import type { ReactNode } from "react";

interface TableHeaderProps {
  children: ReactNode;
  className?: string;
}

export default function TableHeader({ children }: TableHeaderProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">{children}</thead>
      </table>
    </div>
    // <thead className="w-full bg-gray-50">
    //   {children}
    // </thead>
  );
}
