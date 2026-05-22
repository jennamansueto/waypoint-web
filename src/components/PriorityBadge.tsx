import { useTranslation } from 'react-i18next';

interface PriorityBadgeProps {
  priority: string;
}

const priorityStyles: Record<string, string> = {
  low: 'text-gray-400',
  medium: 'text-yellow-500',
  high: 'text-orange-500',
  urgent: 'text-red-500',
};

const priorityIcons: Record<string, string> = {
  low: '↓',
  medium: '→',
  high: '↑',
  urgent: '⚡',
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const { t } = useTranslation();
  const label = t(`priority.${priority}`, priority);

  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium ${priorityStyles[priority] || 'text-gray-400'}`}>
      <span>{priorityIcons[priority] || '•'}</span>
      {label}
    </span>
  );
}
