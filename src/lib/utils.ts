export function showNotification(
  title: string,
  options: NotificationOptions & { onClickUrl?: string } = {}
): void {
  if ('Notification' in window && Notification.permission === 'granted') {
    const notification = new Notification(title, {
      body: options.body || '',
      icon: options.icon || '/icon.png',
      ...options,
    });

    // Optional redirect on click
    if (options.onClickUrl) {
      notification.onclick = () => {
        window.open(options.onClickUrl, '_blank');
      };
    }
  }
}
