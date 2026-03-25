import { useState } from "react";
import { RefreshCw, AlertCircle, CheckCircle2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

const mockClasses = [
  {
    id: 101,
    courseCode: "CNTT101",
    courseName: "Công nghệ phần mềm",
    credits: 3,
    prerequisites: ["CNTT100"], // Môn tiên quyết giả định
    classCode: "CNTT101.01",
    lecturer: "ThS. Trần Thị B",
    schedule: "Thứ 3 (08:00 - 11:00)",
    room: "A.305",
    maxSize: 50,
    currentSize: 42,
  },
  {
    id: 102,
    courseCode: "CNTT102",
    courseName: "Cơ sở dữ liệu",
    credits: 3,
    prerequisites: [],
    classCode: "CNTT102.02",
    lecturer: "ThS. Nguyễn Văn C",
    schedule: "Thứ 5 (13:00 - 16:00)",
    room: "B.201",
    maxSize: 45,
    currentSize: 45,
  },
  {
    id: 103,
    courseCode: "CNTT103",
    courseName: "Mạng máy tính",
    credits: 3,
    prerequisites: [],
    classCode: "CNTT103.01",
    lecturer: "TS. Lê Văn D",
    schedule: "Thứ 2 (07:30 - 10:30)",
    room: "A.401",
    maxSize: 40,
    currentSize: 28,
  },
];

// Helper: Parse lịch học từ chuỗi "Thứ X (HH:mm - HH:mm)"
const parseSchedule = (scheduleStr) => {
  try {
    const [dayPart, timePart] = scheduleStr.split(" (");
    const day = dayPart.trim(); // "Thứ 2"
    const [startStr, endStr] = timePart.replace(")", "").split(" - ");

    const convertToFloat = (time) => {
      const [h, m] = time.split(":").map(Number);
      return h + m / 60;
    };

    return {
      day,
      start: convertToFloat(startStr),
      end: convertToFloat(endStr),
    };
  } catch (e) {
    return null;
  }
};

// Helper: Kiểm tra trùng lịch (Logic 2.6.2)
const isScheduleConflict = (schedule1, schedule2) => {
  const s1 = parseSchedule(schedule1);
  const s2 = parseSchedule(schedule2);
  if (!s1 || !s2) return false;

  if (s1.day !== s2.day) return false;
  // Giao nhau về thời gian: Start1 < End2 && Start2 < End1
  return s1.start < s2.end && s2.start < s1.end;
};

export default function CourseRegistration() {
  const { user } = useAuth();
  const toast = useToast(); // Sử dụng hook custom toast
  const [selectedProgram, setSelectedProgram] = useState("Công nghệ phần mềm");
  const [classes, setClasses] = useState(mockClasses);
  const [registered, setRegistered] = useState([]);
  const [processing, setProcessing] = useState(null); // Trạng thái xử lý Transaction/Queue
  const [showUnstudiedOnly, setShowUnstudiedOnly] = useState(false);

  const handleRegister = (cls) => {
    // Bước 1 & 2: Xác thực & Thời gian (Đã xử lý ở AuthContext & UI)
    // Bước 2: Kiểm tra tình trạng đợt đăng ký (Giả lập)
    const isRegistrationOpen = true;
    if (!isRegistrationOpen) {
      return toast.error("Hiện chưa đến thời gian đăng ký học phần!");
    }

    // Bước 3: Kiểm tra môn tiên quyết
    if (cls.prerequisites && cls.prerequisites.length > 0) {
      const missingPrereq = cls.prerequisites.filter(
        (p) => !user.completedCourses?.includes(p),
      );
      if (missingPrereq.length > 0) {
        return toast.error(
          `Bạn chưa đạt môn tiên quyết: ${missingPrereq.join(", ")}`,
        );
      }
    }

    // Bước 4: Kiểm tra trùng lịch (Logic 2.6.2)
    const conflictClass = registered.find(
      (r) =>
        r.status === "registered" &&
        isScheduleConflict(r.schedule, cls.schedule),
    );
    if (conflictClass) {
      return toast.error(
        `Trùng lịch với lớp ${conflictClass.classCode} (${conflictClass.schedule})`,
      );
    }

    // Bước 5: Kiểm tra sĩ số lớp học phần
    if (cls.currentSize >= cls.maxSize) return toast.error("Lớp đã hết chỗ!");

    // Bước 6: Kiểm tra trùng môn học (Đã đăng ký hoặc Đã học xong)
    const isDuplicateSubject = registered.some(
      (r) => r.courseCode === cls.courseCode && r.status === "registered",
    );
    if (isDuplicateSubject)
      return toast.error("Bạn đã đăng ký môn học này trong kỳ này rồi!");

    if (user.completedCourses?.includes(cls.courseCode)) {
      return toast.error(`Bạn đã hoàn thành môn học ${cls.courseCode} rồi!`);
    }

    // Giả lập Transaction / Queue (Logic 2.6.3 & 2.6.4)
    setProcessing(cls.id);
    const promise = new Promise((resolve, reject) => {
      setTimeout(() => {
        // Giả lập check DB Locking
        if (Math.random() > 0.9) {
          reject("Hệ thống quá tải, vui lòng thử lại (Queue Full)");
        } else {
          resolve();
        }
      }, 800);
    });

    toast.promise(promise, {
      loading: "Đang xử lý giao dịch...",
      success: () => {
        setRegistered([
          ...registered,
          { ...cls, status: "registered", registerTime: new Date() },
        ]);
        setClasses(
          classes.map((c) =>
            c.id === cls.id ? { ...c, currentSize: c.currentSize + 1 } : c,
          ),
        );
        setProcessing(null);
        return `Đăng ký thành công: ${cls.classCode}`;
      },
      error: (err) => {
        setProcessing(null);
        return err;
      },
    });
  };

  // Logic 2.6.5: Hủy đăng ký
  const handleCancel = (cls) => {
    // Giả lập Transaction hủy
    setTimeout(() => {
      // Cập nhật trạng thái thành "cancelled" thay vì xóa khỏi mảng (Logic 2.6.6)
      setRegistered(
        registered.map((r) =>
          r.id === cls.id
            ? { ...r, status: "cancelled", cancelTime: new Date() }
            : r,
        ),
      );
      setClasses(
        classes.map((c) =>
          c.id === cls.id ? { ...c, currentSize: c.currentSize - 1 } : c,
        ),
      );
      toast.success(`Đã hủy đăng ký: ${cls.courseName}`);
    }, 300);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">ĐĂNG KÝ HỌC PHẦN</h1>
        <p className="text-slate-400 mt-1">
          Học kỳ 2025.1 - Chương trình đào tạo tín chỉ
        </p>
      </div>

      {/* Bộ lọc */}
      <div className="bg-[#1E2937] p-6 rounded-2xl mb-8 flex items-center gap-6 border border-slate-700">
        <div className="flex-1">
          <label className="block text-sm text-slate-400 mb-2">
            Chương trình đào tạo
          </label>
          <select
            value={selectedProgram}
            onChange={(e) => setSelectedProgram(e.target.value)}
            className="w-full bg-[#334155] border border-slate-600 rounded-xl px-5 py-3 text-white focus:outline-none focus:border-blue-500"
          >
            <option>Công nghệ phần mềm</option>
            <option>Kỹ thuật phần mềm</option>
            <option>An toàn thông tin</option>
          </select>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <input
            type="checkbox"
            id="unstudiedFilter"
            checked={showUnstudiedOnly}
            onChange={(e) => setShowUnstudiedOnly(e.target.checked)}
            className="w-5 h-5 rounded border-slate-600 bg-[#334155] text-blue-600 focus:ring-blue-500 cursor-pointer"
          />
          <label
            htmlFor="unstudiedFilter"
            className="text-white cursor-pointer select-none"
          >
            Lọc theo môn chưa học
          </label>
        </div>

        <button
          onClick={() => {
            setClasses([...mockClasses]);
            toast.success("Đã làm mới danh sách");
          }}
          className="mt-6 flex items-center gap-2 bg-[#0A3D62] hover:bg-blue-700 px-8 py-3 rounded-xl transition-colors"
        >
          <RefreshCw size={20} />
          Làm mới
        </button>
      </div>

      {/* Bảng danh sách lớp học phần - ĐÃ SỬA */}
      <div className="bg-[#1E2937] rounded-3xl overflow-hidden border border-slate-700">
        <div className="px-8 py-5 border-b border-slate-700 flex items-center gap-3 bg-[#334155]">
          <span className="text-blue-400">📚</span>
          <h2 className="text-lg font-semibold">Danh sách lớp học phần</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px]">
            <thead>
              <tr className="bg-[#334155] text-slate-300 text-sm">
                <th className="px-6 py-4 text-left w-24">Mã HP</th>
                <th className="px-6 py-4 text-left">Tên học phần</th>
                <th className="px-6 py-4 text-center w-16">Tín chỉ</th>
                <th className="px-6 py-4 text-left w-28">Lớp</th>
                <th className="px-6 py-4 text-left">Giảng viên</th>
                <th className="px-6 py-4 text-left w-44">Lịch học</th>
                <th className="px-6 py-4 text-left w-24">Phòng</th>
                <th className="px-6 py-4 text-center w-20">Sĩ số</th>
                <th className="px-6 py-4 text-center w-28">Trạng thái</th>
                <th className="px-6 py-4 text-center w-32">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700 text-sm">
              {classes
                .filter(
                  (cls) =>
                    !showUnstudiedOnly ||
                    !user?.completedCourses?.includes(cls.courseCode),
                )
                .map((cls) => {
                  const registerRecord = registered.find(
                    (r) => r.id === cls.id,
                  );
                  const isRegistered = registerRecord?.status === "registered";
                  const isCancelled = registerRecord?.status === "cancelled";
                  const isFull = cls.currentSize >= cls.maxSize;
                  const isProcessing = processing === cls.id;

                  return (
                    <tr
                      key={cls.id}
                      className="hover:bg-slate-800/70 transition-colors"
                    >
                      <td className="px-6 py-5 font-mono font-medium">
                        {cls.courseCode}
                      </td>
                      <td className="px-6 py-5 font-medium">
                        {cls.courseName}
                      </td>
                      <td className="px-6 py-5 text-center">{cls.credits}</td>
                      <td className="px-6 py-5 font-mono">{cls.classCode}</td>
                      <td className="px-6 py-5">{cls.lecturer}</td>
                      <td className="px-6 py-5">{cls.schedule}</td>
                      <td className="px-6 py-5 font-medium">{cls.room}</td>
                      <td className="px-6 py-5 text-center font-medium">
                        {cls.currentSize}/{cls.maxSize}
                      </td>
                      <td className="px-6 py-5 text-center">
                        <span
                          className={`inline-block px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap
                        ${
                          isFull
                            ? "bg-red-500/20 text-red-400"
                            : "bg-green-500/20 text-green-400"
                        }`}
                        >
                          {isFull ? "Hết chỗ" : "Còn chỗ"}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-center">
                        {isRegistered ? (
                          <button
                            onClick={() => handleCancel(cls)}
                            className="text-red-400 hover:text-red-500 font-medium text-sm"
                          >
                            Hủy đăng ký
                          </button>
                        ) : (
                          <button
                            onClick={() => handleRegister(cls)}
                            disabled={isFull || isProcessing}
                            className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium transition-all
                            ${
                              isFull
                                ? "bg-slate-700 text-slate-400 cursor-not-allowed"
                                : isProcessing
                                  ? "bg-slate-600 text-slate-300 cursor-wait"
                                  : "bg-[#0A3D62] hover:bg-blue-700 text-white"
                            }`}
                          >
                            {isProcessing
                              ? "Đang xử lý..."
                              : isCancelled
                                ? "Đăng ký lại"
                                : "Đăng ký"}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
