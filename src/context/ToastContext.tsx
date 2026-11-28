import React, { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export type ToastType = "success" | "info" | "warning";

interface Toast {
  id: string;
  message: string;
  subtitle?: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, subtitle?: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, subtitle?: string, type: ToastType = "success") => {
      const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
      setToasts((prev) => [...prev, { id, message, subtitle, type }]);

      setTimeout(() => {
        removeToast(id);
      }, 4000);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast Render Portal */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto transform transition-all duration-300 ease-out flex items-start gap-3 p-4 rounded-md shadow-2xl border ${
              toast.type === "success"
                ? "bg-[#6D28D9] text-[#FFFDF7] border-[#FCE762]"
                : toast.type === "warning"
                ? "bg-[#6D28D9] text-[#FFFDF7] border-[#FFB17A]"
                : "bg-[#6D28D9] text-[#FFFDF7] border-[#FCE762]"
            }`}
          >
            <div className="mt-0.5 flex-shrink-0 text-[#FCE762]">
              {toast.type === "success" && <CheckCircle2 className="w-5 h-5 text-[#FCE762]" />}
              {toast.type === "warning" && <AlertCircle className="w-5 h-5 text-[#FFB17A]" />}
              {toast.type === "info" && <Info className="w-5 h-5 text-[#FCE762]" />}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium tracking-wide">{toast.message}</p>
              {toast.subtitle && (
                <p className="text-xs text-[#FFFDF7]/80 mt-0.5">{toast.subtitle}</p>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-[#FFFDF7]/60 hover:text-[#FFFDF7] transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};
