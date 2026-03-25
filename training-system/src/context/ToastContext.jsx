import { createContext, useContext, useState, useCallback } from "react";
import { X, CheckCircle2, AlertCircle, Loader2, Info } from "lucide-react";

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message, type = "info", duration = 3000) => {
      const id = Date.now().toString() + Math.random().toString();
      setToasts((prev) => [...prev, { id, message, type }]);

      if (duration > 0) {
        setTimeout(() => removeToast(id), duration);
      }
      return id;
    },
    [removeToast],
  );

  // Các hàm helper tiện ích
  const success = (msg) => addToast(msg, "success");
  const error = (msg) => addToast(msg, "error");
  const loading = (msg) => addToast(msg, "loading", 0); // 0 duration = không tự tắt

  // Hàm xử lý Promise tương tự react-hot-toast
  const promise = async (promiseObj, messages) => {
    const id = loading(messages.loading);
    try {
      const data = await promiseObj;
      removeToast(id);
      success(
        typeof messages.success === "function"
          ? messages.success(data)
          : messages.success,
      );
      return data;
    } catch (err) {
      removeToast(id);
      error(
        typeof messages.error === "function"
          ? messages.error(err)
          : messages.error,
      );
      throw err;
    }
  };

  return (
    <ToastContext.Provider
      value={{ success, error, loading, promise, removeToast }}
    >
      {children}
      <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-3 pointer-events-none">
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            {...toast}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

const ToastItem = ({ message, type, onClose }) => {
  const icons = {
    success: <CheckCircle2 size={20} className="text-emerald-400" />,
    error: <AlertCircle size={20} className="text-red-400" />,
    loading: <Loader2 size={20} className="text-blue-400 animate-spin" />,
    info: <Info size={20} className="text-blue-400" />,
  };

  const styles = {
    success: "bg-[#1E2937] border-emerald-500/30 text-emerald-50",
    error: "bg-[#1E2937] border-red-500/30 text-red-50",
    loading: "bg-[#1E2937] border-blue-500/30 text-blue-50",
    info: "bg-[#1E2937] border-slate-600 text-slate-200",
  };

  return (
    <div
      className={`${styles[type] || styles.info} pointer-events-auto border p-4 rounded-2xl shadow-xl flex items-center gap-3 min-w-[320px] max-w-md animate-in slide-in-from-right-full fade-in duration-300`}
    >
      {icons[type]}
      <p className="text-sm font-medium flex-1 leading-tight">{message}</p>
      {type !== "loading" && (
        <button
          onClick={onClose}
          className="text-slate-500 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};
