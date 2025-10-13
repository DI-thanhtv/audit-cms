import type { ReactNode } from "react";

interface TableRootProps {
  children: ReactNode;
  className?: string;
}

export default function TableRoot({
  children,
  className = "",
}: TableRootProps) {
  return (
    <div
      className={`bg-white rounded-lg border border-gray-200 overflow-hidden ${className}`}
    >
      <div className="overflow-x-auto">
        <table className="w-full">{children}</table>
      </div>
    </div>
  );
}
