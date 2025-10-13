interface TableLoadingProps {
  className?: string;
}

export default function TableLoading({ className = "" }: TableLoadingProps) {
  return (
    <div className={`flex items-center justify-center py-12 ${className}`}>
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
      <span className="ml-2 text-gray-600">Đang tải...</span>
    </div>
  );
}
