import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Building2,
 MessageSquare,
  BarChart3,
  FileText,
  Settings,
} from "lucide-react";

export const menu = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/admin",
  },

  {
    title: "Students",
    icon: Users,
    path: "/admin/students",
  },

  {
    title: "Faculty",
    icon: GraduationCap,
    path: "/admin/faculty",
  },

  {
    title: "Subjects",
    icon: BookOpen,
    path: "/admin/subjects",
  },

  {
    title: "Departments",
    icon: Building2,
    path: "/admin/departments",
  },

  {
    title: "Feedback",
    icon: MessageSquare,
    path: "/admin/feedback",
  },

  {
    title: "Reports",
    icon: FileText,
    path: "/admin/reports",
  },

  {
    title: "Analytics",
    icon: BarChart3,
    path: "/admin/analytics",
  },

  {
    title: "Settings",
    icon: Settings,
    path: "/admin/settings",
  },
];