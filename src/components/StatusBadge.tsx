import { useTranslation } from 'react-i18next';

interface StatusBadgeProps {
  status: string;
}

const statusStyles: Record<string, string> = {
  todo: 'bg-gray-100 text-gray-700',
  in_progress: 'bg-blue-100 text-blue-700',
  done: 'bg-green-100 text-green-700',
  active: 'bg-green-100 text-green-700',
  archived: 'bg-gray-100 text-gray-600',
  completed: 'bg-blue-100 text-blue-700',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { t } = useTranslation();

  const label = t(`status.${status}`, status);

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${statusStyles[status] || 'bg-gray-100 text-gray-600'}`}>
      {label}
    </span>
  );
}
