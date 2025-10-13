import { useState, useEffect } from "react";
import { useSearchParams } from "@/hooks/useSearchParams";
import { Input, Select, DatePicker } from "@/components/Filter";
import DataTable from "@/components/DataTable";

interface ConversationData {
  id: number;
  staff: string;
  conversationName: string;
  date: string;
  rating: string;
  status: string;
}

const mockData: ConversationData[] = [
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
];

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

export default function Home() {
  const {
    filters,
    updateFilter,
    resetFilters,
    getFilterValue,
    isLoading,
    setIsLoading,
  } = useSearchParams();

  const [filteredData, setFilteredData] =
    useState<ConversationData[]>(mockData);
  console.log("🚀 ~ Home ~ filteredData:", filteredData);

  // Filter data based on search params
  useEffect(() => {
    setIsLoading(true);

    let filtered = [...mockData];

    if (filters.pageSize) {
      filtered = filtered.slice(
        (filters.page - 1) * filters.pageSize,
        (filters.page - 1) * filters.pageSize + filters.pageSize,
      );
    }

    if (filters.staffName) {
      filtered = filtered.filter((item) =>
        item.staff.toLowerCase().includes(filters.staffName.toLowerCase()),
      );
    }

    if (filters.rating) {
      filtered = filtered.filter((item) => item.rating === filters.rating);
    }

    if (filters.approvalStatus) {
      filtered = filtered.filter(
        (item) => item.status === filters.approvalStatus,
      );
    }

    if (filters.fromDate) {
      filtered = filtered.filter((item) => {
        const itemDate = new Date(item.date.split("/").reverse().join("-"));
        const fromDate = new Date(filters.fromDate);
        return itemDate >= fromDate;
      });
    }

    if (filters.toDate) {
      filtered = filtered.filter((item) => {
        const itemDate = new Date(item.date.split("/").reverse().join("-"));
        const toDate = new Date(filters.toDate);
        return itemDate <= toDate;
      });
    }

    setFilteredData(filtered);
    setIsLoading(false);
  }, [filters, setIsLoading]);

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
      sortable: true,
    },
    {
      key: "conversationName",
      title: "Tên hội thoại",
      dataIndex: "conversationName",
      sortable: true,
    },
    {
      key: "date",
      title: "Ngày",
      dataIndex: "date",
      sortable: true,
    },
    {
      key: "rating",
      title: "Đánh giá từ cán bộ",
      dataIndex: "rating",
      render: (value: string) => (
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
      ),
    },
    {
      key: "status",
      title: "Đã duyệt / Chưa duyệt",
      dataIndex: "status",
      render: (value: string) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === "Đã duyệt"
              ? "bg-blue-100 text-blue-700"
              : "bg-orange-100 text-orange-700"
          }`}
        >
          {value}
        </span>
      ),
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
              value={getFilterValue("approvalStatus")}
              onChange={(value) => {
                updateFilter("approvalStatus", value);
              }}
            />

            <DatePicker
              label="Từ ngày"
              value={getFilterValue("fromDate")}
              onChange={(value) => {
                updateFilter("fromDate", value);
              }}
            />

            <DatePicker
              label="Đến ngày"
              value={getFilterValue("toDate")}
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
                // Trigger search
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
        <DataTable
          data={filteredData}
          columns={columns}
          loading={isLoading}
          pagination={{
            current: filters.page,
            pageSize: filters.pageSize,
            total: mockData.length,
            onChange: handlePaginationChange,
          }}
          rowKey="id"
          onRow={(record) => ({
            onClick: () => {
              console.log("Row clicked:", record);
            },
          })}
        />
      </section>
    </div>
  );
}
