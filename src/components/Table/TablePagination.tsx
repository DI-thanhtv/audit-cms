interface TablePaginationProps {
  current: number;
  pageSize: number;
  total: number;
  onChange: (page: number, pageSize: number) => void;
  className?: string;
}

export default function TablePagination({
  current,
  pageSize,
  total,
  onChange,
  className = "",
}: TablePaginationProps) {
  console.log("🚀 ~ TablePagination ~ pageSize:", pageSize);

  const safePageSize = pageSize || 1;
  const totalPages = Math.ceil(total / safePageSize);
  const startItem = total === 0 ? 0 : (current - 1) * safePageSize + 1;
  const endItem = Math.min(current * safePageSize, total);

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (current <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      } else if (current >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = current - 1; i <= current + 1; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <div
      className={`flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200 ${className}`}
    >
      <div className="text-sm text-gray-700">
        Hiển thị {startItem} đến {endItem} trong tổng số {total} kết quả
      </div>

      <div className="flex items-center space-x-2">
        <button
          type="button"
          onClick={() => {
            onChange(current - 1, safePageSize);
          }}
          disabled={current === 1}
          className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Trước
        </button>

        <div className="flex space-x-1">
          {getPageNumbers().map((page, index) => (
            <button
              key={`page-${String(index)}-${String(page)}`}
              type="button"
              onClick={() => {
                if (typeof page === "number") {
                  onChange(page, safePageSize);
                }
              }}
              disabled={page === "..."}
              className={`
                px-3 py-1 text-sm border rounded
                ${
                  page === current
                    ? "bg-blue-500 text-white border-blue-500"
                    : "border-gray-300 hover:bg-gray-50"
                }
                ${page === "..." ? "cursor-default" : "cursor-pointer"}
              `}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            onChange(current + 1, safePageSize);
          }}
          disabled={current === totalPages}
          className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Sau
        </button>
      </div>
    </div>
  );
}
