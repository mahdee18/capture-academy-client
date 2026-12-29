import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import Main from "../Layouts/Main";
import Dashboard from "../Layouts/Dashboard";
import NotFoundPage from "../Pages/NotFoundPage/NotFoundPage";
import PrivateRoute from "./PrivateRoute";
import InstructorRoute from "./InstructorRoute";
import AdminRoute from "./AdminRoute";
import LoadingScreen from "../components/LoadingScreen/LoadingScreen";
import useAuth from "../Hooks/useAuth";
import useAdmin from "../Hooks/useAdmin";
import useInstructor from "../Hooks/useInstructor";
import Contact from "../Pages/Contact/Contact";

// Lazy-loaded pages for optimal initial bundle size
const Home = lazy(() => import("../Pages/Home/Home/Home"));
const Testimonials = lazy(() => import("../Pages/Testimonials/Testimonials"));
const Instructor = lazy(() => import("../Pages/Instructor/Instructor"));
const AllClasses = lazy(() => import("../Pages/AllClasses/AllClasses"));
const Register = lazy(() => import("../Pages/Registrater/Register"));
const Login = lazy(() => import("../Pages/Login/Login"));

// Lazy-loaded dashboard pages
const AdminHome = lazy(() => import("../Pages/Dashboard/AdminHome/AdminHome"));
const ManageUser = lazy(() => import("../Pages/Dashboard/ManageUser/ManageUser"));
const ManageClasses = lazy(() => import("../Pages/Dashboard/ManageClasses/ManageClasses"));
const Feedback = lazy(() => import("../Pages/Dashboard/ManageClasses/feedback"));
const AddClass = lazy(() => import("../Pages/Dashboard/AddClass/AddClass"));
const MyClasses = lazy(() => import("../Pages/Dashboard/MyClasses/MyClasses"));
const EnrolledClass = lazy(() => import("../Pages/Dashboard/EnrolledClass/EnrolledClass"));
const SelectClass = lazy(() => import("../Pages/Dashboard/SelectClass/SelectClass"));
const Payment = lazy(() => import("../Pages/Dashboard/Payment/Payment"));
const PymentHistory = lazy(() => import("../Pages/Dashboard/PaymentHistory/PymentHistory"));

const withSuspense = (Component) => (
  <Suspense fallback={<LoadingScreen />}>
    <Component />
  </Suspense>
);

// Smart redirect so each role lands on its own dashboard home
const DashboardIndex = () => {
  const { user, loading } = useAuth();
  const [isAdmin, isAdminLoading] = useAdmin();
  const [isInstructor, isInstructorLoading] = useInstructor();

  if (loading || (user?.email && (isAdminLoading || isInstructorLoading))) {
    return <LoadingScreen label="Loading your workspace..." />;
  }

  if (isAdmin) {
    return withSuspense(AdminHome);
  }
  if (isInstructor) {
    return <Navigate to="/dashboard/my-class" replace />;
  }
  return <Navigate to="/dashboard/enrolled-class" replace />;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: withSuspense(Home) },
      { path: "testimonials", element: withSuspense(Testimonials) },
      { path: "instructor", element: withSuspense(Instructor) },
      { path: "allclasses", element: withSuspense(AllClasses) },
      { path: "contact", element: withSuspense(Contact) },
      { path: "register", element: withSuspense(Register) },
      { path: "login", element: withSuspense(Login) },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <Dashboard />
      </PrivateRoute>
    ),
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <DashboardIndex /> },

      // Admin Routes
      {
        path: "manage-user",
        element: <AdminRoute>{withSuspense(ManageUser)}</AdminRoute>,
      },
      {
        path: "manage-class",
        element: <AdminRoute>{withSuspense(ManageClasses)}</AdminRoute>,
      },
      {
        path: "feedback",
        element: <AdminRoute>{withSuspense(Feedback)}</AdminRoute>,
      },

      // Instructor Routes
      {
        path: "add-class",
        element: <InstructorRoute>{withSuspense(AddClass)}</InstructorRoute>,
      },
      {
        path: "my-class",
        element: <InstructorRoute>{withSuspense(MyClasses)}</InstructorRoute>,
      },

      // Student Routes (data fetched via TanStack Query inside components)
      {
        path: "enrolled-class",
        element: withSuspense(EnrolledClass),
      },
      {
        path: "payment-history",
        element: withSuspense(PymentHistory),
      },
      {
        path: "selected-class",
        element: withSuspense(SelectClass),
      },
      {
        path: "payment",
        element: withSuspense(Payment),
      },
    ],
  },
]);

export default router;