import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Check, Info, X } from 'lucide-react';
import { NotificationContext } from '../hooks/useNotifications';
import type { Notification } from '../hooks/useNotifications';

interface ToastData extends Notification {
  id: number;
}

function Toast({ toast, dismiss }: { toast: ToastData; dismiss: (id: number) => void }) {
  useEffect(() => {
    const timeout = window.setTimeout(() => dismiss(toast.id), 4500);
    return () => window.clearTimeout(timeout);
  }, [toast.id, dismiss]);

  return (
    <div className="toast" role="status">
      {toast.image ? (
        <img className="toast-image" src={toast.image} alt="" />
      ) : (
        <span className="toast-icon">
          {toast.variant === 'info' ? <Info size={19} /> : <Check size={19} />}
        </span>
      )}
      <div className="toast-copy">
        <strong>{toast.title}</strong>
        <p>{toast.message}</p>
      </div>
      <button
        className="icon-button toast-close"
        onClick={() => dismiss(toast.id)}
        aria-label="Tutup notifikasi"
      >
        <X size={17} />
      </button>
    </div>
  );
}

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const nextId = useRef(0);
  const notify = useCallback((notification: Notification) => {
    const toast = { ...notification, id: ++nextId.current };
    setToasts((current) => [...current.slice(-2), toast]);
  }, []);
  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={notify}>
      {children}
      <div className="toast-stack" aria-label="Notifikasi">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} dismiss={dismiss} />
        ))}
      </div>
    </NotificationContext.Provider>
  );
}
