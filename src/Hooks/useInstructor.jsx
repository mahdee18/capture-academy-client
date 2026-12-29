import { useQuery } from "@tanstack/react-query";
import useAuth from "./useAuth";
import useAxiosSecure from "./useAxiosSecure";

const useInstructor = () => {
  const { user, loading } = useAuth();
  const [axiosSecure] = useAxiosSecure();

  const { data: isInstructor = false, isLoading: isInstructorLoading } = useQuery({
    queryKey: ["isInstructor", user?.email],
    enabled: !loading && Boolean(user?.email) && Boolean(localStorage.getItem("access-token")),
    staleTime: 5 * 60 * 1000, // Cache role check for 5 minutes
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/instructor/${user.email}`);
      return Boolean(res.data?.instructor);
    },
  });

  return [isInstructor, isInstructorLoading];
};

export default useInstructor;