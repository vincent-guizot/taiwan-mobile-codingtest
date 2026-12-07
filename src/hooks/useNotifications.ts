import { createContext, useContext } from 'react';

export interface Notification {
  title: string;
  message: string;
  image?: string;
  variant?: 'success' | 'info';
}

export const NotificationContext = createContext<((notification: Notification) => void) | null>(
  null,
);

export function useNotifications() {
  const notify = useContext(NotificationContext);
  if (!notify) throw new Error('useNotifications requires NotificationProvider');
  return notify;
}
