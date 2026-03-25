import {
  Home,
  BookOpen,
  Calendar,
  BarChart3,
  LogOut,
  Users,
  FileText,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const menuByRole = {
  sinhvien: [
    { icon: Home, label: "Trang chủ", path: "/" },
    { icon: BookOpen, label: "Đăng ký học phần", path: "/dang-ky-hoc-phan" },
    { icon: Calendar, label: "Thời khóa biểu", path: "/thoi-khoa-bieu" },
    { icon: BarChart3, label: "Kết quả học tập", path: "/ket-qua" },
  ],
  admin: [
    { icon: Home, label: "Dashboard", path: "/" },
    { icon: Users, label: "Quản lý Lớp HP", path: "/quan-ly-lop-hoc-phan" },
    { icon: FileText, label: "Báo cáo đào tạo", path: "/bao-cao" },
  ],
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const menuItems = menuByRole[user?.role] || menuByRole.sinhvien;

  return (
    <div className="w-64 bg-[#1E2937] h-screen fixed flex flex-col border-r border-slate-700">
      {/* Logo chỉ còn VHU */}
      <div className="h-16 flex items-center justify-center border-b border-slate-700">
        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
          VHU
        </div>
      </div>

      {/* Thông tin sinh viên */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-slate-600 rounded-full flex items-center justify-center text-lg">
            👤
          </div>
          <div className="text-sm">
            <p className="font-medium text-white">{user?.name}</p>
            <p className="text-slate-400">
              {user?.role === "sinhvien" ? user?.studentId : user?.employeeId} •{" "}
              {user?.role}
            </p>
          </div>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-3 space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? "bg-[#0A3D62] text-white shadow-md"
                  : "hover:bg-slate-700 text-slate-300"
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Đăng xuất */}
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          <span>Đăng xuất</span>
        </button>
      </div>
    </div>
  );
}
