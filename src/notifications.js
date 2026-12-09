// In-memory notifications; they reset on restart, which is fine for a demo.
const notifications = [];
let next = 1;

export function addNotification(message) {
  const notification = { id: String(next++), message, createdAt: new Date().toISOString() };
  notifications.unshift(notification);
  return notification;
}

export function listNotifications() {
  return notifications;
}
