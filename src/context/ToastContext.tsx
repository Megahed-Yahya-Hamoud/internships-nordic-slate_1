import { IconCheck, IconInfoCircle, IconX } from "@tabler/icons-react";
import React, { createContext, useCallback, useContext, useState } from "react";

type ToastType = "success" | "error" | "info";

type ToastItem = {
  id: string;
  message: string;
  type: ToastType;
};

type ToastContextValue = {
  showToast: (message: string, type?: ToastType) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = "info") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts(prev => [...prev, { id, message, type }]);
      window.setTimeout(() => removeToast(id), 3600);
    },
    [removeToast],
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="ns-toast-stack" role="region" aria-label="Notifications">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`ns-toast ns-toast--${toast.type}`}
            role="status">
            <span className="ns-toast-icon" aria-hidden="true">
              {toast.type === "success" && <IconCheck size={16} />}
              {toast.type === "error" && <IconX size={16} />}
              {toast.type === "info" && <IconInfoCircle size={16} />}
            </span>
            <span className="ns-toast-msg">{toast.message}</span>
            <button
              type="button"
              className="ns-toast-close"
              aria-label="Dismiss notification"
              onClick={() => removeToast(toast.id)}>
              <IconX size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
