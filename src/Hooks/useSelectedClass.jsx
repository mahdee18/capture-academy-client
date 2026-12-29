import { useQuery } from "@tanstack/react-query";
import useAuth from "./useAuth";
import useAxiosSecure from "./useAxiosSecure";

const useSelectedClass = () => {
  const [axiosSecure] = useAxiosSecure();
  const { user, loading } = useAuth();

  const {
    data: selectClass = [],
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["selectClass", user?.email],
    enabled: !loading && Boolean(user?.email),
    queryFn: async () => {
      const res = await axiosSecure.get(`/select-class?email=${user.email}`);
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  return [selectClass, refetch, isLoading];
};

export default useSelectedClass;