import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "https://capture-academy-server-eta.vercel.app"
)
  .trim()
  .replace(/\/+$/, "");

const useData = () => {
  const {
    data = [],
    isLoading: loading,
    refetch,
    isError,
    error,
  } = useQuery({
    queryKey: ["classes"],
    staleTime: 2 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 2,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 5000),
    queryFn: async ({ signal }) => {
      const res = await fetch(`${API_BASE_URL}/alldata`, {
        signal,
        headers: {
          Accept: "application/json",
        },
      });

      if (!res.ok) {
        throw new Error(`Failed to load classes (HTTP ${res.status})`);
      }

      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error("Server returned a non-JSON response.");
      }

      const json = await res.json();

      if (Array.isArray(json)) return json;
      if (Array.isArray(json?.data)) return json.data;
      if (Array.isArray(json?.classes)) return json.classes;

      console.warn("Unexpected /alldata response shape:", json);
      return [];
    },
  });

  useEffect(() => {
    if (isError && error) {
      console.error("useData error:", error.message);
    }
  }, [isError, error]);

  return [data, loading, refetch, isError, error];
};

export default useData;