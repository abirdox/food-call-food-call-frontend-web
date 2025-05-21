export function showNotification(
  title: string,
  options: NotificationOptions = {}
): void {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, {
      body: options.body || '',
      icon: options.icon || '/icon.png',
      ...options,
    });
  }
}
