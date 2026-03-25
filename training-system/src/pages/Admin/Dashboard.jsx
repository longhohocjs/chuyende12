import { BarChart3, Users, BookOpen, TrendingUp } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <BarChart3 className="text-blue-400" size={34} />
          BÁO CÁO ĐÀO TẠO TỔNG THỂ
        </h1>
        <p className="text-slate-400 mt-1">
          Học kỳ 2025.1 - Cập nhật theo thời gian thực
        </p>
      </div>

      {/* Thống kê tổng quan */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-[#1E2937] p-6 rounded-2xl border border-slate-700 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400">
            <Users size={24} />
          </div>
          <div>
            <p className="text-slate-400 text-sm">Tổng sinh viên đăng ký</p>
            <p className="text-2xl font-bold text-white">2,450</p>
            <span className="text-emerald-400 text-xs flex items-center gap-1">
              <TrendingUp size={12} /> +12% so với kỳ trước
            </span>
          </div>
        </div>

        <div className="bg-[#1E2937] p-6 rounded-2xl border border-slate-700 flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400">
            <BookOpen size={24} />
          </div>
          <div>
            <p className="text-slate-400 text-sm">Lớp học phần mở</p>
            <p className="text-2xl font-bold text-white">128</p>
            <p className="text-slate-500 text-xs">8 lớp đã đầy</p>
          </div>
        </div>

        <div className="bg-[#1E2937] p-6 rounded-2xl border border-slate-700 flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center text-yellow-400">
            <BarChart3 size={24} />
          </div>
          <div>
            <p className="text-slate-400 text-sm">Tỷ lệ lấp đầy</p>
            <p className="text-2xl font-bold text-white">84.5%</p>
            <p className="text-slate-500 text-xs">Trung bình 42 SV/Lớp</p>
          </div>
        </div>
      </div>

      {/* Biểu đồ giả lập (Sử dụng CSS thuần để demo) */}
      <div className="bg-[#1E2937] p-8 rounded-3xl border border-slate-700">
        <h2 className="text-xl font-semibold text-white mb-6">
          Tình trạng đăng ký theo khoa
        </h2>
        <div className="space-y-4">
          {[
            { label: "Công nghệ thông tin", val: 92, color: "bg-blue-500" },
            { label: "Kinh tế & Quản trị", val: 78, color: "bg-emerald-500" },
            { label: "Ngôn ngữ Anh", val: 65, color: "bg-purple-500" },
            { label: "Du lịch", val: 45, color: "bg-yellow-500" },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between text-sm text-slate-300 mb-1">
                <span>{item.label}</span>
                <span>{item.val}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${item.color}`}
                  style={{ width: `${item.val}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
