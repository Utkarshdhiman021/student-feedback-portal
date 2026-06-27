import { createBrowserRouter } from "react-router";
import Students from "../pages/admin/Students";
import AuthLayout from "../layouts/AuthLayout";
import AdminLayout from "../layouts/AdminLayout";
import StudentLayout from "../layouts/StudentLayout";
import FacultyLayout from "../layouts/FacultyLayout";

import Login from "../pages/auth/Login";

import AdminDashboard from "../pages/admin/Dashboard";
import StudentDashboard from "../pages/student/Dashboard";
import FacultyDashboard from "../pages/faculty/Dashboard";

const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/",
        element: <Login />,
      },
      {
         path: "students",
         element: <Students />,
      },
    ],
  },

  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <AdminDashboard />,
      },
       {
      path: "students",
      element: <Students />,
    },
    ],
  },

  {
    path: "/student",
    element: <StudentLayout />,
    children: [
      {
        index: true,
        element: <StudentDashboard />,
      },
    ],
  },

  {
    path: "/faculty",
    element: <FacultyLayout />,
    children: [
      {
        index: true,
        element: <FacultyDashboard />,
      },
    ],
  },
]);

export default router;