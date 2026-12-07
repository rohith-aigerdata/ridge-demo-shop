// In-memory notifications; like orders, they reset on restart.
const notifications = new Map();
let next = 1;

export function addNotification({ kind, message, orderId }) {
  const notification = {
    id: String(next++),
    kind,
    message,
    orderId: orderId ?? null,
    createdAt: new Date().toISOString(),
  };
  notifications.set(notification.id, notification);
  return notification;
}

// Newest first.
export function listNotifications() {
  return [...notifications.values()].reverse();
}

export function getNotification(id) {
  return notifications.get(id);
}
