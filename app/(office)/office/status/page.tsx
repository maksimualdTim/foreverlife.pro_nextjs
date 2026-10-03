'use client';

import { StatusDashboard } from '@/features/status/components/StatusDashboard';

import { useStatusOverview } from '@/features/status/hooks/useStatusOverview';

export default function StatusPage() {
  const { status, isLoading, error } = useStatusOverview();

  if (isLoading) {
    return <StatusPageLoading />;
  }

  if (error) {
    return <StatusPageError />;
  }

  if (!status) {
    return null;
  }

  return <StatusDashboard status={status} />;
}

function StatusPageLoading() {
  return (
    <div className="space-y-6">
      <div>
        <div
          className="
            h-7
            w-32
            animate-pulse
            rounded-lg
            bg-default-200
          "
        />

        <div
          className="
            mt-2
            h-4
            w-80
            max-w-full
            animate-pulse
            rounded
            bg-default-100
          "
        />
      </div>

      <div
        className="
          grid
          grid-cols-1
          gap-4
          sm:grid-cols-2
        "
      >
        <div
          className="
            h-24
            animate-pulse
            rounded-2xl
            bg-default-100
          "
        />

        <div
          className="
            h-24
            animate-pulse
            rounded-2xl
            bg-default-100
          "
        />
      </div>

      <div
        className="
          h-[480px]
          animate-pulse
          rounded-2xl
          bg-default-100
        "
      />
    </div>
  );
}

function StatusPageError() {
  return (
    <div
      className="
        rounded-2xl
        border border-danger/20
        bg-danger/5
        p-5
        text-sm
        text-danger
      "
    >
      Не удалось загрузить данные статуса.
    </div>
  );
}
