import { useQuery } from "@tanstack/react-query";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://capture-academy-server-eta.vercel.app";

const useData = () => {
  const {
    data = [],
    isLoading: loading,
    refetch,
    isError,
  } = useQuery({
    queryKey: ["classes"],
    staleTime: 2 * 60 * 1000,
    queryFn: async () => {
      const res = await fetch(`${API_BASE_URL}/alldata`);
      if (!res.ok) {
        throw new Error(`Failed to load classes (${res.status})`);
      }
      const json = await res.json();
      return Array.isArray(json) ? json : [];
    },
  });

  return [data, loading, refetch, isError];
};

export default useData;