import { Award, TrendingUp } from "lucide-react";

const semesters = [
  {
    semester: "2024.2",
    gpa: 3.45,
    courses: [
      {
        code: "CNTT101",
        name: "Công nghệ phần mềm",
        credits: 3,
        midterm: 8.5,
        final: 9.0,
        total: 8.8,
        letter: "A",
        status: "Đạt",
      },
      {
        code: "CNTT102",
        name: "Cơ sở dữ liệu",
        credits: 3,
        midterm: 7.0,
        final: 8.5,
        total: 7.9,
        letter: "B",
        status: "Đạt",
      },
      {
        code: "MATH201",
        name: "Toán rời rạc",
        credits: 3,
        midterm: 6.5,
        final: 7.0,
        total: 6.8,
        letter: "C",
        status: "Đạt",
      },
    ],
  },
  {
    semester: "2025.1",
    gpa: 3.12,
    courses: [
      {
        code: "CNTT103",
        name: "Mạng máy tính",
        credits: 3,
        midterm: 8.0,
        final: "-",
        total: "-",
        letter: "-",
        status: "Chưa có điểm",
      },
      {
        code: "CNTT104",
        name: "Lập trình hướng đối tượng",
        credits: 3,
        midterm: 7.5,
        final: "-",
        total: "-",
        letter: "-",
        status: "Chưa có điểm",
      },
    ],
  },
];

const totalCredits = 18;
const cumulativeGPA = 3.32;

export default function MyScores() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Award className="text-yellow-400" size={34} />
            KẾT QUẢ HỌC TẬP
          </h1>
          <p className="text-slate-400 mt-1">
            Sinh viên: Nguyễn Văn A - 221A010101
          </p>
        </div>

        <div className="text-right">
          <div className="text-5xl font-bold text-emerald-400">
            {cumulativeGPA}
          </div>
          <p className="text-sm text-slate-400">GPA Tích lũy</p>
          <p className="text-xs text-slate-500 mt-1">
            Tổng {totalCredits} tín chỉ
          </p>
        </div>
      </div>

      {semesters.map((sem, index) => (
        <div key={index} className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-white flex items-center gap-3">
              Học kỳ {sem.semester}
              <span className="text-emerald-400 text-lg">• GPA: {sem.gpa}</span>
            </h2>
            <div className="text-sm text-slate-400">
              {sem.courses.length} môn •{" "}
              {sem.courses.reduce((sum, c) => sum + c.credits, 0)} tín chỉ
            </div>
          </div>

          <div className="bg-[#1E2937] rounded-3xl overflow-hidden border border-slate-700">
            <table className="w-full">
              <thead>
                <tr className="bg-[#334155] text-slate-300 text-sm">
                  <th className="px-8 py-5 text-left w-28">Mã HP</th>
                  <th className="px-8 py-5 text-left">Tên học phần</th>
                  <th className="px-8 py-5 text-center w-20">Tín chỉ</th>
                  <th className="px-8 py-5 text-center w-28">Điểm giữa kỳ</th>
                  <th className="px-8 py-5 text-center w-28">Điểm cuối kỳ</th>
                  <th className="px-8 py-5 text-center w-28">Điểm tổng kết</th>
                  <th className="px-8 py-5 text-center w-20">Thang chữ</th>
                  <th className="px-8 py-5 text-center w-40">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700 text-sm">
                {sem.courses.map((course, i) => (
                  <tr key={i} className="hover:bg-slate-800/50">
                    <td className="px-8 py-5 font-mono font-medium">
                      {course.code}
                    </td>
                    <td className="px-8 py-5 font-medium">{course.name}</td>
                    <td className="px-8 py-5 text-center">{course.credits}</td>
                    <td className="px-8 py-5 text-center font-medium">
                      {course.midterm}
                    </td>
                    <td className="px-8 py-5 text-center">{course.final}</td>
                    <td className="px-8 py-5 text-center font-semibold text-white">
                      {course.total}
                    </td>
                    <td className="px-8 py-5 text-center font-bold text-emerald-400">
                      {course.letter}
                    </td>
                    <td className="px-8 py-5 text-center">
                      <span
                        className={`inline-block px-6 py-2 rounded-2xl text-sm font-medium whitespace-nowrap
                          ${
                            course.status === "Đạt"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}
                      >
                        {course.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {/* Thống kê nhanh */}
      <div className="grid grid-cols-2 gap-6 mt-10">
        <div className="bg-[#1E2937] p-8 rounded-3xl border border-slate-700 flex items-center gap-6">
          <TrendingUp className="text-emerald-400" size={48} />
          <div>
            <p className="text-5xl font-bold text-emerald-400">18/24</p>
            <p className="text-slate-400 mt-1">Tín chỉ đã tích lũy</p>
          </div>
        </div>

        <div className="bg-[#1E2937] p-8 rounded-3xl border border-slate-700">
          <p className="text-lg font-medium mb-3">Xếp loại học lực hiện tại</p>
          <p className="text-6xl font-bold text-yellow-400">Khá</p>
          <p className="text-slate-400 mt-2">GPA tích lũy từ 3.0 - 3.49</p>
        </div>
      </div>
    </div>
  );
}
