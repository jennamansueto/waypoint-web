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

const priorityKeys: Record<string, string> = {
  low: 'common.priorityLabels.low',
  medium: 'common.priorityLabels.medium',
  high: 'common.priorityLabels.high',
  urgent: 'common.priorityLabels.urgent',
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const { t } = useTranslation();

  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium ${priorityStyles[priority] || 'text-gray-400'}`}>
      <span>{priorityIcons[priority] || '•'}</span>
      {priorityKeys[priority] ? t(priorityKeys[priority] as never) : priority}
    </span>
  );
}
