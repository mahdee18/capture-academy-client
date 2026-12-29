import { useQuery } from "@tanstack/react-query";
import useAuth from "./useAuth";
import useAxiosSecure from "./useAxiosSecure";

const useAdmin = () => {
  const { user, loading } = useAuth();
  const [axiosSecure] = useAxiosSecure();

  const { data: isAdmin = false, isLoading: isAdminLoading } = useQuery({
    queryKey: ["isAdmin", user?.email],
    enabled: !loading && Boolean(user?.email) && Boolean(localStorage.getItem("access-token")),
    staleTime: 5 * 60 * 1000, // Cache role check for 5 minutes
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/admin/${user.email}`);
      return Boolean(res.data?.admin);
    },
  });

  return [isAdmin, isAdminLoading];
};

export default useAdmin;