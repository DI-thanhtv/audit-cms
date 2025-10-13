import { useState, useEffect } from "react";
import { useSearchParams } from "@/hooks/useSearchParams";
import Input from "@/components/Input";
import Select from "@/components/Select";
import DatePicker from "@/components/DatePicker";
import {
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableHeaderRow,
  TableLoading,
  TablePagination,
  TableRoot,
  TableRow,
} from "@/components/Table";

interface ConversationData {
  id: number;
  staff: string;
  conversationName: string;
  date: string;
  rating: string;
  status: string;
}

const mockData: {
  data: ConversationData[];
  pagination: { current: number; pageSize: number; total: number };
} = {
  data: [
    {
      id: 1,
      staff: "Nguyễn Văn A",
      conversationName: "Báo cáo A",
      date: "08/10/2025",
      rating: "Tốt",
      status: "Đã duyệt",
    },
    {
      id: 2,
      staff: "Nguyễn Văn A",
      conversationName: "Báo cáo B",
      date: "08/10/2025",
      rating: "Không tốt",
      status: "Chưa duyệt",
    },
    {
      id: 3,
      staff: "Nguyễn Văn B",
      conversationName: "Báo cáo B",
      date: "08/10/2025",
      rating: "Không tốt",
      status: "Đã duyệt",
    },
    {
      id: 4,
      staff: "Trần Thị C",
      conversationName: "Báo cáo C",
      date: "07/10/2025",
      rating: "Tốt",
      status: "Chưa duyệt",
    },
    {
      id: 5,
      staff: "Lê Văn D",
      conversationName: "Báo cáo D",
      date: "06/10/2025",
      rating: "Trung bình",
      status: "Đã duyệt",
    },
  ],
  pagination: { current: 1, pageSize: 2, total: 5 },
};

const ratingOptions = [
  { value: "", label: "Tất cả đánh giá" },
  { value: "Tốt", label: "Tốt" },
  { value: "Trung bình", label: "Trung bình" },
  { value: "Không tốt", label: "Không tốt" },
];

const statusOptions = [
  { value: "", label: "Tất cả trạng thái" },
  { value: "Đã duyệt", label: "Đã duyệt" },
  { value: "Chưa duyệt", label: "Chưa duyệt" },
];

const initialSearchParams = {
  staffName: "",
  rating: "",
  approvalStatus: "",
  fromDate: "",
  toDate: "",
};

export default function Home() {
  const {
    filters,
    updateFilter,
    updateFilters: _updateFilters,
    resetFilters,
    getFilterValue,
    getSearchParams: _getSearchParams,
    isLoading,
    setIsLoading,
  } = useSearchParams(initialSearchParams);

  const [filteredData, setFilteredData] = useState<{
    data: ConversationData[];
    pagination: { current: number; pageSize: number; total: number };
  }>(mockData);
  console.log("🚀 ~ Home ~ filteredData:", filteredData);

  useEffect(() => {
    setIsLoading(true);

    let filtered = [...mockData.data];

    if (filters.pageSize) {
      filtered = filtered.slice(
        (filters.page - 1) * filters.pageSize,
        (filters.page - 1) * filters.pageSize + filters.pageSize,
      );
    }

    const { _page, _pageSize, ...searchParams } = filters;

    Object.entries(searchParams).forEach(([key, value]) => {
      if (value && value !== "") {
        switch (key) {
          case "staffName":
            filtered = filtered.filter((item) =>
              item.staff.toLowerCase().includes(String(value).toLowerCase()),
            );
            break;
          case "rating":
            filtered = filtered.filter((item) => item.rating === value);
            break;
          case "approvalStatus":
            filtered = filtered.filter((item) => item.status === value);
            break;
          case "fromDate":
            filtered = filtered.filter((item) => {
              const itemDate = new Date(
                item.date.split("/").reverse().join("-"),
              );
              const fromDate = new Date(String(value));
              return itemDate >= fromDate;
            });
            break;
          case "toDate":
            filtered = filtered.filter((item) => {
              const itemDate = new Date(
                item.date.split("/").reverse().join("-"),
              );
              const toDate = new Date(String(value));
              return itemDate <= toDate;
            });
            break;

          default:
            break;
        }
      }
    });

    setFilteredData({
      data: filtered,
      pagination: {
        current: filters.page,
        pageSize: filters.pageSize,
        total: filtered.length,
      },
    });
    setIsLoading(false);
  }, [filters]);

  const columns = [
    {
      key: "id",
      title: "#",
      dataIndex: "id",
      width: "60px",
      align: "center" as const,
    },
    {
      key: "staff",
      title: "Cán bộ",
      dataIndex: "staff",
    },
    {
      key: "conversationName",
      title: "Tên hội thoại",
      dataIndex: "conversationName",
    },
    {
      key: "date",
      title: "Ngày",
      dataIndex: "date",
    },
    {
      key: "rating",
      title: "Đánh giá từ cán bộ",
      dataIndex: "rating",
      render: (value: string | number) => {
        return (
          <span
            className={`font-medium ${
              value === "Tốt"
                ? "text-green-600"
                : value === "Không tốt"
                  ? "text-red-600"
                  : "text-yellow-600"
            }`}
          >
            {value}
          </span>
        );
      },
    },
    {
      key: "status",
      title: "Đã duyệt / Chưa duyệt",
      dataIndex: "status",
      render: (value: string | number) => {
        return (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              value === "Đã duyệt"
                ? "bg-blue-100 text-blue-700"
                : "bg-orange-100 text-orange-700"
            }`}
          >
            {value}
          </span>
        );
      },
    },
  ];

  const handlePaginationChange = (page: number, pageSize: number) => {
    updateFilter("page", page);
    updateFilter("pageSize", pageSize);
  };

  return (
    <div className="flex-1 p-6 bg-gray-50">
      {/* Filter Section */}
      <section className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Bộ lọc</h2>
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <Input
              label="Tên cán bộ"
              placeholder="Nhập tên cán bộ..."
              value={getFilterValue("staffName")}
              onChange={(e) => {
                updateFilter("staffName", e.target.value);
              }}
            />

            <Select
              label="Đánh giá"
              options={ratingOptions}
              value={getFilterValue("rating").toString()}
              onChange={(value) => {
                updateFilter("rating", value);
              }}
            />

            <Select
              label="Trạng thái duyệt"
              options={statusOptions}
              value={getFilterValue("approvalStatus").toString()}
              onChange={(value) => {
                updateFilter("approvalStatus", value);
              }}
            />

            <DatePicker
              label="Từ ngày"
              value={getFilterValue("fromDate").toString()}
              onChange={(value) => {
                updateFilter("fromDate", value);
              }}
            />

            <DatePicker
              label="Đến ngày"
              value={getFilterValue("toDate").toString()}
              onChange={(value) => {
                updateFilter("toDate", value);
              }}
            />
          </div>

          <div className="flex justify-end mt-4 space-x-2">
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Xóa bộ lọc
            </button>
            <button
              type="button"
              onClick={() => {
                updateFilter("page", 1);
              }}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Tìm kiếm
            </button>
          </div>
        </div>
      </section>

      {/* Table Section */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Danh sách hội thoại
        </h2>

        {isLoading && <TableLoading />}

        <TableRoot>
          <TableHeader>
            <TableHeaderRow>
              {columns.map((column) => (
                <TableHeaderCell
                  key={column.key}
                  align={column.align}
                  width={column.width}
                >
                  {column.title}
                </TableHeaderCell>
              ))}
            </TableHeaderRow>
          </TableHeader>

          <TableBody>
            {filteredData.data.map((record) => {
              const onRowClick = (rcd: ConversationData) => {
                console.log("Row clicked:", rcd);
              };

              return (
                <TableRow
                  key={record.id}
                  onClick={() => {
                    onRowClick(record);
                  }}
                  //onDoubleClick={rowProps.onDoubleClick}
                >
                  {columns.map((column) => {
                    const value = (
                      record as unknown as Record<string, string | number>
                    )[column.dataIndex];
                    const cellContent = column.render?.(value) ?? String(value);

                    return (
                      <TableCell key={column.key} align={column.align}>
                        {cellContent}
                      </TableCell>
                    );
                  })}
                </TableRow>
              );
            })}
          </TableBody>
        </TableRoot>

        <TablePagination
          current={filteredData.pagination.current}
          pageSize={filteredData.pagination.pageSize}
          total={filteredData.pagination.total}
          onChange={handlePaginationChange}
        />
      </section>
    </div>
  );
}
