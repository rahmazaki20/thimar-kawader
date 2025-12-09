import { useQuery } from "@tanstack/react-query";
import { apiClient } from "./apiConfig";
export const useTasks = (params = {}) => {
  const { data, isPending, error, isError } = useQuery({
    queryKey: ["tasks", params],
    queryFn: () => {
      const searchParams = new URLSearchParams(params).toString();
      const endpoint = searchParams ? `api/tasks?${searchParams}` : "api/tasks";
      return apiClient(endpoint);
    },
  });
  console.log(data);
  const tasks = data?.data || [];
  const total = data?.total || 0;
  const count = data?.count || 0;
  const limit = data?.limit || 10;
  const offset = data?.offset || 0;
  const currentPage = data?.currentPage || Math.floor(offset / limit) + 1;
  return {
    tasks,
    currentPage,
    isPending,
    isError,
    error,
    total,
    count,
    limit,
    offset,
  };
};
