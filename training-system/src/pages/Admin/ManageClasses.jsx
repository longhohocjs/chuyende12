import { useState } from "react";
import { Plus, Edit2, Trash2, Users } from "lucide-react";
import { useToast } from "../../context/ToastContext";

const initialClasses = [
  {
    id: 101,
    courseCode: "CNTT101",
    courseName: "Công nghệ phần mềm",
    classCode: "CNTT101.01",
    lecturer: "ThS. Trần Thị B",
    semester: "2025.1",
    schedule: "Thứ 3 (08:00 - 11:00)",
    room: "A.305",
    maxSize: 50,
    currentSize: 42,
  },
  {
    id: 102,
    courseCode: "CNTT102",
    courseName: "Cơ sở dữ liệu",
    classCode: "CNTT102.02",
    lecturer: "ThS. Nguyễn Văn C",
    semester: "2025.1",
    schedule: "Thứ 5 (13:00 - 16:00)",
    room: "B.201",
    maxSize: 45,
    currentSize: 45,
  },
  {
    id: 103,
    courseCode: "CNTT103",
    courseName: "Mạng máy tính",
    classCode: "CNTT103.01",
    lecturer: "TS. Lê Văn D",
    semester: "2025.1",
    schedule: "Thứ 2 (07:30 - 10:30)",
    room: "A.401",
    maxSize: 40,
    currentSize: 28,
  },
];

export default function ManageClasses() {
  const toast = useToast(); // Sử dụng hook custom toast
  const [classes, setClasses] = useState(initialClasses);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false); // Trạng thái đang sửa hay thêm mới
  const [newClass, setNewClass] = useState({
    courseCode: "",
    courseName: "",
    classCode: "",
    lecturer: "",
    semester: "2025.1",
    schedule: "",
    room: "",
    maxSize: 50,
    currentSize: 0,
  });

  const filteredClasses = classes.filter(
    (cls) =>
      cls.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.classCode.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Hàm reset form
  const resetForm = () => {
    setNewClass({
      courseCode: "",
      courseName: "",
      classCode: "",
      lecturer: "",
      semester: "2025.1",
      schedule: "",
      room: "",
      maxSize: 50,
      currentSize: 0,
    });
    setIsEditing(false);
    setShowAddModal(false);
  };

  // Mở modal để thêm mới
  const openAddModal = () => {
    resetForm();
    setShowAddModal(true);
  };

  // Mở modal để sửa
  const openEditModal = (cls) => {
    setNewClass(cls);
    setIsEditing(true);
    setShowAddModal(true);
  };

  const handleSaveClass = () => {
    if (!newClass.courseCode || !newClass.classCode || !newClass.lecturer) {
      toast.error("Vui lòng nhập đầy đủ thông tin bắt buộc");
      return;
    }

    if (isEditing) {
      // Logic Cập nhật
      setClasses(classes.map((c) => (c.id === newClass.id ? newClass : c)));
      toast.success("Cập nhật lớp học phần thành công!");
    } else {
      // Logic Thêm mới
      const newId = Math.max(0, ...classes.map((c) => c.id)) + 1;
      setClasses([...classes, { ...newClass, id: newId, currentSize: 0 }]);
      toast.success("Thêm lớp học phần thành công!");
    }

    resetForm();
  };

  const handleDelete = (id) => {
    if (
      window.confirm("Xóa lớp học phần này? Tất cả đăng ký sẽ bị ảnh hưởng.")
    ) {
      setClasses(classes.filter((c) => c.id !== id));
      toast.success("Đã xóa lớp học phần");
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Users className="text-blue-400" size={34} />
            QUẢN LÝ LỚP HỌC PHẦN
          </h1>
          <p className="text-slate-400 mt-1">Học kỳ 2025.1</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-[#0A3D62] hover:bg-blue-700 px-6 py-3 rounded-2xl text-white font-medium"
        >
          <Plus size={20} />
          Thêm lớp học phần
        </button>
      </div>

      {/* Thanh tìm kiếm */}
      <div className="bg-[#1E2937] p-4 rounded-2xl flex items-center gap-4 mb-8 border border-slate-700">
        <input
          type="text"
          placeholder="Tìm kiếm lớp học phần hoặc mã lớp..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 bg-transparent outline-none text-white placeholder-slate-500"
        />
      </div>

      {/* Bảng lớp học phần */}
      <div className="bg-[#1E2937] rounded-3xl overflow-hidden border border-slate-700">
        <table className="w-full">
          <thead>
            <tr className="bg-[#334155] text-slate-300">
              <th className="px-8 py-5 text-left">Mã HP</th>
              <th className="px-8 py-5 text-left">Tên học phần</th>
              <th className="px-8 py-5 text-left">Mã lớp</th>
              <th className="px-8 py-5 text-left">Giảng viên</th>
              <th className="px-8 py-5 text-left">Lịch học</th>
              <th className="px-8 py-5 text-left">Phòng</th>
              <th className="px-8 py-5 text-center">Sĩ số</th>
              <th className="px-8 py-5 text-center w-40">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {filteredClasses.map((cls) => (
              <tr key={cls.id} className="hover:bg-slate-800/70">
                <td className="px-8 py-5 font-mono">{cls.courseCode}</td>
                <td className="px-8 py-5 font-medium">{cls.courseName}</td>
                <td className="px-8 py-5 font-mono font-medium">
                  {cls.classCode}
                </td>
                <td className="px-8 py-5">{cls.lecturer}</td>
                <td className="px-8 py-5">{cls.schedule}</td>
                <td className="px-8 py-5 font-medium">{cls.room}</td>
                <td className="px-8 py-5 text-center">
                  <span className="font-semibold">
                    {cls.currentSize} / {cls.maxSize}
                  </span>
                </td>
                <td className="px-8 py-5">
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => openEditModal(cls)}
                      className="p-2 text-blue-400 hover:bg-blue-900/30 rounded-xl"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(cls.id)}
                      className="p-2 text-red-400 hover:bg-red-900/30 rounded-xl"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal thêm lớp học phần */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#1E2937] rounded-3xl p-8 w-full max-w-xl border border-slate-700">
            <h2 className="text-2xl font-bold mb-6">
              {isEditing ? "Cập nhật lớp học phần" : "Thêm lớp học phần mới"}
            </h2>

            <div className="grid grid-cols-2 gap-5">
              <div className="col-span-2">
                <label className="block text-sm text-slate-400 mb-2">
                  Tên học phần
                </label>
                <input
                  type="text"
                  value={newClass.courseName}
                  onChange={(e) =>
                    setNewClass({ ...newClass, courseName: e.target.value })
                  }
                  className="w-full bg-[#334155] border border-slate-600 rounded-2xl px-5 py-3"
                  placeholder="Công nghệ phần mềm"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  Mã lớp
                </label>
                <input
                  type="text"
                  value={newClass.classCode}
                  onChange={(e) =>
                    setNewClass({
                      ...newClass,
                      classCode: e.target.value.toUpperCase(),
                    })
                  }
                  className="w-full bg-[#334155] border border-slate-600 rounded-2xl px-5 py-3"
                  placeholder="CNTT101.03"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  Giảng viên
                </label>
                <input
                  type="text"
                  value={newClass.lecturer}
                  onChange={(e) =>
                    setNewClass({ ...newClass, lecturer: e.target.value })
                  }
                  className="w-full bg-[#334155] border border-slate-600 rounded-2xl px-5 py-3"
                  placeholder="ThS. Nguyễn Thị X"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  Lịch học
                </label>
                <input
                  type="text"
                  value={newClass.schedule}
                  onChange={(e) =>
                    setNewClass({ ...newClass, schedule: e.target.value })
                  }
                  className="w-full bg-[#334155] border border-slate-600 rounded-2xl px-5 py-3"
                  placeholder="Thứ 3 (08:00 - 11:00)"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  Phòng học
                </label>
                <input
                  type="text"
                  value={newClass.room}
                  onChange={(e) =>
                    setNewClass({ ...newClass, room: e.target.value })
                  }
                  className="w-full bg-[#334155] border border-slate-600 rounded-2xl px-5 py-3"
                  placeholder="A.305"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  Sĩ số tối đa
                </label>
                <input
                  type="number"
                  value={newClass.maxSize}
                  onChange={(e) =>
                    setNewClass({
                      ...newClass,
                      maxSize: parseInt(e.target.value),
                    })
                  }
                  className="w-full bg-[#334155] border border-slate-600 rounded-2xl px-5 py-3"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={resetForm}
                className="flex-1 py-3.5 bg-slate-700 hover:bg-slate-600 rounded-2xl font-medium"
              >
                Hủy
              </button>
              <button
                onClick={handleSaveClass}
                className="flex-1 py-3.5 bg-[#0A3D62] hover:bg-blue-700 rounded-2xl font-medium"
              >
                {isEditing ? "Lưu thay đổi" : "Thêm lớp học phần"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
