import { useState, useEffect, useCallback } from "react";

export interface FilterState {
  staffName: string;
  rating: string;
  approvalStatus: string;
  fromDate: string;
  toDate: string;
  page: number;
  pageSize: number;
}

const defaultFilters: FilterState = {
  staffName: "",
  rating: "",
  approvalStatus: "",
  fromDate: "",
  toDate: "",
  page: 1,
  pageSize: 2,
};

export function useSearchParams() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [isLoading, setIsLoading] = useState(false);

  // Load filters from URL on mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const newFilters: FilterState = { ...defaultFilters };

    Object.keys(defaultFilters).forEach((key) => {
      const value = urlParams.get(key);
      if (value !== null) {
        if (key === "page" || key === "pageSize") {
          (newFilters as unknown as Record<string, number>)[key] = parseInt(
            value,
            10,
          );
        } else {
          (newFilters as unknown as Record<string, string>)[key] = value;
        }
      }
    });

    setFilters(newFilters);
  }, []);

  // Update URL when filters change
  const updateURL = useCallback((newFilters: FilterState) => {
    const url = new URL(window.location.href);
    Object.keys(newFilters).forEach((key) => {
      const value = (newFilters as unknown as Record<string, string | number>)[
        key
      ];
      if (value && value !== "") {
        url.searchParams.set(key, String(value));
      } else {
        url.searchParams.delete(key);
      }
    });

    window.history.replaceState({}, "", url.toString());
  }, []);

  const updateFilter = useCallback(
    (key: keyof FilterState, value: string | number) => {
      const newFilters = { ...filters, [key]: value };
      setFilters(newFilters);
      updateURL(newFilters);
    },
    [filters, updateURL],
  );

  const updateFilters = useCallback(
    (updates: Partial<FilterState>) => {
      const newFilters = { ...filters, ...updates };
      setFilters(newFilters);
      updateURL(newFilters);
    },
    [filters, updateURL],
  );

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
    updateURL(defaultFilters);
  }, [updateURL]);

  const getFilterValue = useCallback(
    (key: keyof FilterState) => {
      return filters[key];
    },
    [filters],
  );

  return {
    filters,
    updateFilter,
    updateFilters,
    resetFilters,
    getFilterValue,
    isLoading,
    setIsLoading,
  };
}
