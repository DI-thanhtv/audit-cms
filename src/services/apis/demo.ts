import { apiClient } from "@/services/client";

export function test(data: Record<string, unknown>) {
  return apiClient.post("api/test", data);
}
