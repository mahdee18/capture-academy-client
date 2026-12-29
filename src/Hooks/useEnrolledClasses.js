import { useQuery } from "@tanstack/react-query";
import useAuth from "./useAuth";
import useAxiosSecure from "./useAxiosSecure";

const useEnrolledClasses = () => {
  const { user, loading } = useAuth();
  const [axiosSecure] = useAxiosSecure();

  return useQuery({
    queryKey: ["enrolled-classes", user?.email],
    enabled: !loading && Boolean(user?.email),
    queryFn: async () => {
      const { data } = await axiosSecure.get("/enrolled-class");
      return Array.isArray(data) ? data : [];
    },
  });
};

export default useEnrolledClasses;