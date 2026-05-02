import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export async function requestNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === 'granted') return true;
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function scheduleVisitNotification(
  visitId: string,
  doctorName: string,
  doctorClinic: string,
  date: string,
  time: string,
): Promise<string | null> {
  if (Platform.OS === 'web') return null;
  if (!time) return null;

  const granted = await requestNotificationPermission();
  if (!granted) return null;

  const [h, m] = time.split(':').map(Number);
  const [year, month, day] = date.split('-').map(Number);

  const trigger = new Date(year, month - 1, day, h, m, 0, 0);
  if (trigger <= new Date()) return null; // already past

  try {
    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: '🏥 Visit Reminder',
        body: `You have a visit with Dr. ${doctorName}${doctorClinic ? ` at ${doctorClinic}` : ''}`,
        sound: true,
        data: { visitId },
      },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: trigger },
    });
    return id;
  } catch {
    return null;
  }
}

export async function cancelVisitNotification(notificationId?: string): Promise<void> {
  if (!notificationId || Platform.OS === 'web') return;
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  } catch {
    // ignore if already fired/cancelled
  }
}

export function setupNotificationHandler() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}
