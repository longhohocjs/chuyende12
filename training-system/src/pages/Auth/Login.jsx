import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("sinhvien");

  const handleLogin = (e) => {
    e.preventDefault();
    login({
      id: role === "sinhvien" ? "221A010101" : "GV001",
      name: role === "sinhvien" ? "Nguyễn Văn A" : "Trần Giảng Viên",
      role: role,
      studentId: role === "sinhvien" ? "221A010101" : undefined,
      employeeId: role === "admin" ? "GV001" : undefined,
      completedCourses: role === "sinhvien" ? ["CNTT100", "MATH101"] : [],
    });
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4">
      <div className="bg-[#1E2937] p-8 rounded-3xl border border-slate-700 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4">
            VHU
          </div>
          <h1 className="text-2xl font-bold text-white">Đăng nhập hệ thống</h1>
          <p className="text-slate-400">Cổng thông tin đào tạo tín chỉ</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Vai trò (Giả lập)
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-[#334155] border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            >
              <option value="sinhvien">Sinh viên</option>
              <option value="admin">Quản trị viên / Giảng viên</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-[#0A3D62] hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
            <LogIn size={20} />
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  );
}
