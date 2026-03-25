import { Calendar, Clock, MapPin } from "lucide-react";

const scheduleData = [
  {
    day: "Thứ 2",
    subjects: [
      {
        time: "07:30 - 10:30",
        course: "Mạng máy tính",
        code: "CNTT103",
        room: "A.401",
        lecturer: "TS. Lê Văn D",
        color: "bg-blue-600",
      },
    ],
  },
  {
    day: "Thứ 3",
    subjects: [
      {
        time: "08:00 - 11:00",
        course: "Công nghệ phần mềm",
        code: "CNTT101",
        room: "A.305",
        lecturer: "ThS. Trần Thị B",
        color: "bg-emerald-600",
      },
    ],
  },
  {
    day: "Thứ 4",
    subjects: [],
  },
  {
    day: "Thứ 5",
    subjects: [
      {
        time: "13:00 - 16:00",
        course: "Cơ sở dữ liệu",
        code: "CNTT102",
        room: "B.201",
        lecturer: "ThS. Nguyễn Văn C",
        color: "bg-purple-600",
      },
    ],
  },
  {
    day: "Thứ 6",
    subjects: [],
  },
  {
    day: "Thứ 7",
    subjects: [],
  },
  {
    day: "Chủ nhật",
    subjects: [],
  },
];

export default function MySchedule() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Calendar className="text-blue-400" size={32} />
          THỜI KHÓA BIỂU
        </h1>
        <p className="text-slate-400 mt-1">Học kỳ 2025.1 - Tuần 10</p>
      </div>

      <div className="bg-[#1E2937] rounded-3xl overflow-hidden border border-slate-700">
        <div className="grid grid-cols-7 gap-px bg-slate-700">
          {/* Header ngày trong tuần */}
          {[
            "Thứ 2",
            "Thứ 3",
            "Thứ 4",
            "Thứ 5",
            "Thứ 6",
            "Thứ 7",
            "Chủ nhật",
          ].map((day, idx) => (
            <div
              key={idx}
              className="bg-[#334155] p-4 text-center font-semibold text-slate-200"
            >
              {day}
            </div>
          ))}

          {/* Nội dung lịch */}
          {scheduleData.map((dayData, idx) => (
            <div key={idx} className="bg-[#1E2937] p-4 min-h-[500px] space-y-4">
              {dayData.subjects.length > 0 ? (
                dayData.subjects.map((subject, sidx) => (
                  <div
                    key={sidx}
                    className={`${subject.color} rounded-2xl p-5 text-white shadow-lg transition-all hover:scale-[1.02]`}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Clock size={18} />
                      <span className="font-medium">{subject.time}</span>
                    </div>

                    <div className="font-bold text-lg mb-1">
                      {subject.course}
                    </div>
                    <div className="text-sm opacity-90 mb-3">
                      {subject.code}
                    </div>

                    <div className="flex items-center gap-2 text-sm opacity-90">
                      <MapPin size={16} />
                      {subject.room}
                    </div>
                    <div className="text-xs opacity-75 mt-2">
                      {subject.lecturer}
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500 italic">
                  Ngày nghỉ
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Thông tin bổ sung */}
      <div className="mt-8 grid grid-cols-3 gap-6">
        <div className="bg-[#1E2937] p-6 rounded-2xl border border-slate-700">
          <h3 className="text-lg font-semibold mb-4">Tổng tín chỉ đăng ký</h3>
          <div className="text-5xl font-bold text-blue-400">9</div>
          <p className="text-slate-400 mt-2">/ 24 tín chỉ tối đa</p>
        </div>

        <div className="bg-[#1E2937] p-6 rounded-2xl border border-slate-700">
          <h3 className="text-lg font-semibold mb-4">Số môn học phần</h3>
          <div className="text-5xl font-bold text-emerald-400">3</div>
          <p className="text-slate-400 mt-2">Đang học trong kỳ</p>
        </div>

        <div className="bg-[#1E2937] p-6 rounded-2xl border border-slate-700">
          <h3 className="text-lg font-semibold mb-4">Trạng thái</h3>
          <div className="inline-flex items-center px-5 py-2 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">
            ✅ Đăng ký hợp lệ
          </div>
        </div>
      </div>
    </div>
  );
}
