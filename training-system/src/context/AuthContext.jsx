import { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: "221A010101",
    name: "Nguyễn Văn A",
    role: "sinhvien", // sinhvien | giangvien | admin
    studentId: "221A010101",
    completedCourses: ["CNTT100", "MATH101"], // Thêm dữ liệu giả lập môn đã học
  });

  const login = (newUser) => setUser(newUser);
  const logout = () => setUser(null);

  // Tính toán trạng thái xác thực dựa trên user
  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
