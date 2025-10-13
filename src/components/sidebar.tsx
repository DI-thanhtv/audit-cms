import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

interface SidebarItem {
  label: string;
  icon: string;
  path: string;
  children?: SidebarItem[];
}

interface SidebarProps {
  items: SidebarItem[];
  isCollapsed: boolean;
  onToggle: () => void;
}

function Sidebar({ items, isCollapsed, onToggle }: SidebarProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const location = useLocation();

  const toggleExpanded = (path: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpandedItems(newExpanded);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const renderSidebarItem = (item: SidebarItem, level = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.has(item.path);
    const active = isActive(item.path);
    const paddingLeft = level * 20;

    return (
      <div key={item.path}>
        <div
          className={`
            flex items-center px-4 py-3 cursor-pointer transition-colors
            ${active ? "bg-blue-100 text-blue-700 border-r-2 border-blue-700" : "hover:bg-gray-100"}
            ${level > 0 ? "text-sm" : ""}
          `}
          style={{ paddingLeft: `${String(paddingLeft + 16)}px` }}
          onClick={() => {
            if (hasChildren) {
              toggleExpanded(item.path);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              if (hasChildren) {
                toggleExpanded(item.path);
              }
            }
          }}
          role="button"
          tabIndex={0}
        >
          {/* Icon */}
          {item.icon && (
            <div className="flex-shrink-0 w-6 flex items-center justify-center">
              <span className="text-lg">{item.icon}</span>
            </div>
          )}

          {/* Text and Arrow */}
          <div
            className={`flex items-center justify-between flex-1 min-w-0 ${item.icon ? "ml-3" : ""}`}
          >
            <Link
              to={item.path}
              className="flex-1 min-w-0"
              onClick={(e) => {
                if (hasChildren) {
                  e.preventDefault();
                }
              }}
            >
              {!isCollapsed && (
                <span className="font-medium truncate block">{item.label}</span>
              )}
            </Link>
            {hasChildren && !isCollapsed ? (
              <span
                className={`transform transition-transform flex-shrink-0 ml-2 ${isExpanded ? "rotate-90" : ""}`}
              >
                ▶
              </span>
            ) : null}
          </div>
        </div>

        {hasChildren && isExpanded && !isCollapsed ? (
          <div className="bg-gray-50">
            {item.children?.map((child) => renderSidebarItem(child, level + 1))}
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {!isCollapsed && (
        <div
          className="fixed inset-0 bg-gray-50 bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              onToggle();
            }
          }}
          role="button"
          tabIndex={0}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          bg-white border-r border-gray-200 z-50 flex-shrink-0
          transition-all duration-300 ease-in-out
          ${isCollapsed ? "w-16" : "w-64"}
          ${!isCollapsed ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
        style={{ height: "calc(100vh - 64px)" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          {!isCollapsed && (
            <h2 className="text-xl font-bold text-gray-800">Menu</h2>
          )}
          <button
            type="button"
            onClick={onToggle}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <span className="text-lg">{isCollapsed ? "☰" : "✕"}</span>
          </button>
        </div>

        {/* Navigation */}
        <div style={{ height: "calc(100vh - 200px)", overflowY: "auto" }}>
          <nav className="py-4">
            {items.map((item) => renderSidebarItem(item))}
          </nav>
        </div>

        {/* Logout button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white">
          <button
            type="button"
            className={`
              flex items-center space-x-3 w-full px-4 py-3 rounded-lg
              hover:bg-red-50 hover:text-red-700 transition-colors
              ${isCollapsed ? "justify-center" : ""}
            `}
          >
            {!isCollapsed && <span className="font-medium">Đăng xuất</span>}
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
