import type {
  GetNotificationsParams,
  NotificationsPage,
  OfficeNotification,
} from '../types';

const DEFAULT_LIMIT = 10;

const MOCK_DELAY = 500;

const notificationTemplates = [
  {
    title: 'Начислен бонус',
    message: 'Вам начислен бонус Forever Plus за текущий расчётный период.',
    actionUrl: '/office/forever-plus/bonuses',
  },
  {
    title: 'Новый партнёр',
    message: 'В вашей структуре появился новый партнёр.',
    actionUrl: '/office/tree',
  },
  {
    title: 'Заявка обработана',
    message: 'Ваша заявка на вывод средств была успешно обработана.',
    actionUrl: '/office/withdrawals',
  },
  {
    title: 'Изменение статуса',
    message: 'Ваш текущий статус в программе Forever Life был обновлён.',
    actionUrl: '/office/status',
  },
  {
    title: 'Новый заказ',
    message: 'Информация о вашем заказе была обновлена.',
    actionUrl: '/office/orders',
  },
];

function createMockNotifications(): OfficeNotification[] {
  const now = Date.now();

  return Array.from({ length: 35 }, (_, index) => {
    const template =
      notificationTemplates[index % notificationTemplates.length];

    return {
      id: String(index + 1),

      title: template.title,

      message: template.message,

      /*
       * Первые несколько уведомлений оставим
       * непрочитанными для проверки badge/UI.
       */
      isRead: index >= 7,

      createdAt: new Date(now - index * 1000 * 60 * 37).toISOString(),

      actionUrl: template.actionUrl,
    };
  });
}

/*
 * Mutable mock storage.
 *
 * Позволяет проверить mark-as-read без backend.
 * После reload browser state восстановится.
 */
let mockNotifications = createMockNotifications();

function delay(ms = MOCK_DELAY): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export async function getNotifications({
  cursor,
  limit = DEFAULT_LIMIT,
}: GetNotificationsParams = {}): Promise<NotificationsPage> {
  await delay();

  const offset = cursor ? Number(cursor) : 0;

  const safeOffset = Number.isFinite(offset) && offset >= 0 ? offset : 0;

  const items = mockNotifications
    .slice(safeOffset, safeOffset + limit)
    .map((notification) => ({
      ...notification,
    }));

  const nextOffset = safeOffset + items.length;

  const hasMore = nextOffset < mockNotifications.length;

  return {
    items,
    nextCursor: hasMore ? String(nextOffset) : null,
    hasMore,
  };
}

export async function getUnreadNotificationsCount(): Promise<number> {
  await delay(250);

  return mockNotifications.filter((notification) => !notification.isRead)
    .length;
}

export async function markNotificationAsRead(
  notificationId: string
): Promise<void> {
  await delay(250);

  mockNotifications = mockNotifications.map((notification) =>
    notification.id === notificationId
      ? {
          ...notification,
          isRead: true,
        }
      : notification
  );
}

export async function markAllNotificationsAsRead(): Promise<void> {
  await delay(350);

  mockNotifications = mockNotifications.map((notification) => ({
    ...notification,
    isRead: true,
  }));
}
