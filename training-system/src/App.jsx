import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";

import Sidebar from "./components/Layout/Sidebar";
import Header from "./components/Layout/Header";
import Login from "./pages/Auth/Login";
import CourseRegistration from "./pages/Student/CourseRegistration";
import MySchedule from "./pages/Student/MySchedule"; // ← Đã thêm dòng này
import MyScores from "./pages/Student/MyScores";
import ManageClasses from "./pages/Admin/ManageClasses";
import Dashboard from "./pages/Admin/Dashboard";

// Component bảo vệ Route
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" />;
  return (
    <div className="flex min-h-screen bg-[#0F172A]">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Header />
        <main className="pt-16 p-8">{children}</main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <Routes>
                    <Route path="/" element={<HomeRouter />} />
                    <Route
                      path="/dang-ky-hoc-phan"
                      element={<CourseRegistration />}
                    />
                    <Route path="/thoi-khoa-bieu" element={<MySchedule />} />
                    <Route path="/ket-qua" element={<MyScores />} />
                    <Route
                      path="/quan-ly-lop-hoc-phan"
                      element={<ManageClasses />}
                    />
                    <Route path="/bao-cao" element={<Dashboard />} />
                  </Routes>
                </ProtectedRoute>
              }
            />
          </Routes>
        </Router>
      </ToastProvider>
    </AuthProvider>
  );
}

// Router con để điều hướng trang chủ dựa trên role
const HomeRouter = () => {
  const { user } = useAuth();
  if (user?.role === "admin") return <Dashboard />;
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-bold text-white mb-4">
        Cổng thông tin sinh viên VHU
      </h1>
      <p className="text-xl text-slate-400">Hệ thống đào tạo tín chỉ</p>
    </div>
  );
};

export default App;
