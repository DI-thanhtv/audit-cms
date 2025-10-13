import { useState, useEffect, useCallback } from "react";

export interface BaseSearchParams {
  page: number;
  pageSize: number;
}

export type SearchParams = BaseSearchParams & Record<string, string | number>;

const defaultBaseParams: BaseSearchParams = {
  page: 1,
  pageSize: 10,
};

export function useSearchParams(
  initialParams: Record<string, string | number> = {},
) {
  const [filters, setFilters] = useState<SearchParams>({
    ...defaultBaseParams,
    ...initialParams,
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const newFilters: SearchParams = { ...defaultBaseParams, ...initialParams };

    const page = urlParams.get("page");
    const pageSize = urlParams.get("pageSize");

    if (page !== null) {
      newFilters.page = parseInt(page, 10) || 1;
    }
    if (pageSize !== null) {
      newFilters.pageSize = parseInt(pageSize, 10) || 10;
    }

    urlParams.forEach((value, key) => {
      if (key !== "page" && key !== "pageSize") {
        const numValue = parseInt(value, 10);
        newFilters[key] = !isNaN(numValue) ? numValue : value;
      }
    });

    setFilters(newFilters);
  }, [initialParams]);

  const updateURL = useCallback((newFilters: SearchParams) => {
    const url = new URL(window.location.href);
    Object.keys(newFilters).forEach((key) => {
      const value = newFilters[key];
      if (value && value !== "") {
        url.searchParams.set(key, String(value));
      } else {
        url.searchParams.delete(key);
      }
    });

    window.history.replaceState({}, "", url.toString());
  }, []);

  const updateFilter = useCallback(
    (key: string, value: string | number) => {
      setFilters((prevFilters) => {
        const newFilters = { ...prevFilters, [key]: value };
        updateURL(newFilters);
        return newFilters;
      });
    },
    [updateURL],
  );

  const updateFilters = useCallback(
    (updates: Record<string, string | number>) => {
      setFilters((prevFilters) => {
        const newFilters = { ...prevFilters, ...updates };
        updateURL(newFilters);
        return newFilters;
      });
    },
    [updateURL],
  );

  const resetFilters = useCallback(() => {
    const resetFiltersData = { ...defaultBaseParams, ...initialParams };
    setFilters(resetFiltersData);
    updateURL(resetFiltersData);
  }, [updateURL, initialParams]);

  const getFilterValue = (key: string) => {
    return filters[key];
  };

  const getSearchParams = () => {
    const { _page, _pageSize, ...searchParams } = filters;
    return searchParams;
  };

  return {
    filters,
    updateFilter,
    updateFilters,
    resetFilters,
    getFilterValue,
    getSearchParams,
    isLoading,
    setIsLoading,
  };
}
