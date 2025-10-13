import { useState } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Siderbar";
import { Outlet } from "react-router-dom";

const sidebarItems = [
  {
    label: "Duyệt Feedback",
    icon: "",
    path: "/feedback",
    children: [
      {
        label: "Chờ duyệt",
        icon: "",
        path: "/feedback/pending",
      },
      {
        label: "Đã duyệt",
        icon: "",
        path: "/feedback/approved",
      },
    ],
  },
  {
    label: "Phân quyền",
    icon: "",
    path: "/permissions",
    children: [
      {
        label: "Quản lý vai trò",
        icon: "",
        path: "/permissions/roles",
      },
      {
        label: "Phân quyền người dùng",
        icon: "",
        path: "/permissions/users",
      },
    ],
  },
];

function DefaultLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <Header />
      <div className="flex-1 flex">
        <Sidebar
          items={sidebarItems}
          isCollapsed={sidebarCollapsed}
          onToggle={() => {
            setSidebarCollapsed(!sidebarCollapsed);
          }}
        />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DefaultLayout;
