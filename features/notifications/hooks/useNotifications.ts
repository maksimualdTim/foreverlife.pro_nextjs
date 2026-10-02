'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import {
  getNotifications,
  getUnreadNotificationsCount,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from '../api/notifications';

import type { OfficeNotification } from '../types';

const PAGE_SIZE = 10;

export function useNotifications() {
  const [notifications, setNotifications] = useState<OfficeNotification[]>([]);

  const [unreadCount, setUnreadCount] = useState(0);

  const [nextCursor, setNextCursor] = useState<string | null>(null);

  const [hasMore, setHasMore] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const [isInitialized, setIsInitialized] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const isLoadingMoreRef = useRef(false);

  /*
   * Badge загружаем сразу.
   *
   * Сам список пока не нужен —
   * его загрузим только при открытии popover.
   */
  useEffect(() => {
    let cancelled = false;

    async function loadUnreadCount() {
      try {
        const count = await getUnreadNotificationsCount();

        if (!cancelled) {
          setUnreadCount(count);
        }
      } catch {
        /*
         * Ошибка badge не должна
         * ломать весь office layout.
         */
      }
    }

    void loadUnreadCount();

    return () => {
      cancelled = true;
    };
  }, []);

  const loadInitial = useCallback(async () => {
    if (isInitialized || isLoading) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const page = await getNotifications({
        limit: PAGE_SIZE,
      });

      setNotifications(page.items);

      setNextCursor(page.nextCursor);

      setHasMore(page.hasMore);

      setIsInitialized(true);
    } catch {
      setError('Не удалось загрузить уведомления');
    } finally {
      setIsLoading(false);
    }
  }, [isInitialized, isLoading]);

  const loadMore = useCallback(async () => {
    if (!isInitialized || !hasMore || !nextCursor || isLoadingMoreRef.current) {
      return;
    }

    isLoadingMoreRef.current = true;

    setIsLoadingMore(true);

    try {
      const page = await getNotifications({
        cursor: nextCursor,
        limit: PAGE_SIZE,
      });

      setNotifications((current) => {
        const existingIds = new Set(
          current.map((notification) => notification.id)
        );

        const newItems = page.items.filter(
          (notification) => !existingIds.has(notification.id)
        );

        return [...current, ...newItems];
      });

      setNextCursor(page.nextCursor);

      setHasMore(page.hasMore);
    } catch {
      setError('Не удалось загрузить следующие уведомления');
    } finally {
      isLoadingMoreRef.current = false;

      setIsLoadingMore(false);
    }
  }, [hasMore, isInitialized, nextCursor]);

  const markAsRead = useCallback(
    async (notificationId: string) => {
      const notification = notifications.find(
        (item) => item.id === notificationId
      );

      if (!notification || notification.isRead) {
        return;
      }

      /*
       * Optimistic update.
       */
      setNotifications((current) =>
        current.map((item) =>
          item.id === notificationId
            ? {
                ...item,
                isRead: true,
              }
            : item
        )
      );

      setUnreadCount((current) => Math.max(0, current - 1));

      try {
        await markNotificationAsRead(notificationId);
      } catch {
        /*
         * Rollback.
         */
        setNotifications((current) =>
          current.map((item) =>
            item.id === notificationId
              ? {
                  ...item,
                  isRead: false,
                }
              : item
          )
        );

        setUnreadCount((current) => current + 1);
      }
    },
    [notifications]
  );

  const markAllAsRead = useCallback(async () => {
    if (unreadCount === 0) {
      return;
    }

    const previousNotifications = notifications;

    const previousUnreadCount = unreadCount;

    /*
     * Optimistic update.
     */
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        isRead: true,
      }))
    );

    setUnreadCount(0);

    try {
      await markAllNotificationsAsRead();
    } catch {
      setNotifications(previousNotifications);

      setUnreadCount(previousUnreadCount);
    }
  }, [notifications, unreadCount]);

  return {
    notifications,

    unreadCount,

    isLoading,
    isLoadingMore,

    isInitialized,

    hasMore,

    error,

    loadInitial,
    loadMore,

    markAsRead,
    markAllAsRead,
  };
}
