import { useState, useRef, useEffect } from "react";

export interface DatePickerProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  min?: string;
  max?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function DatePicker({
  value,
  onChange,
  placeholder = "Chọn ngày...",
  label,
  error,
  helperText,
  disabled = false,
  min,
  max,
  size = "md",
  className = "",
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    value ? new Date(value) : null,
  );
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const datePickerRef = useRef<HTMLDivElement>(null);

  const sizeClasses = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-3 text-base",
    lg: "px-5 py-4 text-lg",
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("vi-VN");
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    onChange?.(date.toISOString().split("T")[0]);
    setIsOpen(false);
  };

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentMonth((prev) => {
      const newMonth = new Date(prev);
      if (direction === "prev") {
        newMonth.setMonth(prev.getMonth() - 1);
      } else {
        newMonth.setMonth(prev.getMonth() + 1);
      }
      return newMonth;
    });
  };

  const isDateDisabled = (date: Date) => {
    if (min && date < new Date(min)) return true;
    if (max && date > new Date(max)) return true;
    return false;
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date) => {
    return selectedDate && date.toDateString() === selectedDate.toDateString();
  };

  const monthNames = [
    "Tháng 1",
    "Tháng 2",
    "Tháng 3",
    "Tháng 4",
    "Tháng 5",
    "Tháng 6",
    "Tháng 7",
    "Tháng 8",
    "Tháng 9",
    "Tháng 10",
    "Tháng 11",
    "Tháng 12",
  ];

  const dayNames = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

  return (
    <div className={`w-full ${className}`}>
      {label ? (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      ) : null}

      <div className="relative" ref={datePickerRef}>
        <button
          type="button"
          onClick={() => {
            if (!disabled) {
              setIsOpen(!isOpen);
            }
          }}
          disabled={disabled}
          className={`
            w-full text-left border border-gray-300 rounded-lg bg-white
            focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500
            ${sizeClasses[size]}
            ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}
            ${disabled ? "bg-gray-100 cursor-not-allowed" : "hover:border-gray-400"}
            flex items-center justify-between
          `}
        >
          <span className={selectedDate ? "text-gray-900" : "text-gray-500"}>
            {selectedDate ? formatDate(selectedDate) : placeholder}
          </span>
          <span className="text-gray-400">📅</span>
        </button>

        {isOpen ? (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
            <div className="p-4">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <button
                  type="button"
                  onClick={() => {
                    navigateMonth("prev");
                  }}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  ◀
                </button>
                <h3 className="font-medium text-gray-900">
                  {monthNames[currentMonth.getMonth()]}{" "}
                  {currentMonth.getFullYear()}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    navigateMonth("next");
                  }}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  ▶
                </button>
              </div>

              {/* Day names */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {dayNames.map((day) => (
                  <div
                    key={day}
                    className="text-center text-sm font-medium text-gray-500 py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-1">
                {getDaysInMonth(currentMonth).map((date, index) => {
                  if (!date) {
                    return (
                      <div key={`empty-${String(index)}`} className="h-8" />
                    );
                  }

                  const isDateDisabledFlag = isDateDisabled(date);
                  const isSelectedDate = isSelected(date);
                  const isTodayDate = isToday(date);

                  return (
                    <button
                      key={`date-${String(date.getTime())}`}
                      type="button"
                      onClick={() => {
                        if (!isDateDisabledFlag) {
                          handleDateSelect(date);
                        }
                      }}
                      disabled={isDateDisabledFlag}
                      className={`
                        h-8 w-8 text-sm rounded hover:bg-gray-100
                        ${isSelectedDate ? "bg-blue-500 text-white hover:bg-blue-600" : ""}
                        ${isTodayDate && !isSelectedDate ? "bg-blue-100 text-blue-700" : ""}
                        ${isDateDisabledFlag ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                        ${!isSelectedDate && !isTodayDate ? "text-gray-900" : ""}
                      `}
                    >
                      {date.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {error ? <p className="mt-1 text-sm text-red-600">{error}</p> : null}

      {helperText && !error ? (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      ) : null}
    </div>
  );
}
