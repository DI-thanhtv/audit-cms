import type { ReactNode } from "react";

interface TableBodyProps {
  children: ReactNode;
  className?: string;
}

export default function TableBody({ children }: TableBodyProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <tbody className="divide-y divide-gray-200">{children}</tbody>
      </table>
    </div>
    // <tbody className="w-full divide-y divide-gray-200">
    //   {children}
    // </tbody>
  );
}
