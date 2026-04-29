import { useTranslation } from 'react-i18next';
import { Task } from '../lib/types';
import { TaskCard } from './TaskCard';

interface TaskColumnProps {
  title: string;
  tasks: Task[];
  status: string;
}

const columnColors: Record<string, string> = {
  todo: 'border-gray-300',
  in_progress: 'border-blue-400',
  done: 'border-green-400',
};

export function TaskColumn({ title, tasks, status }: TaskColumnProps) {
  const { t } = useTranslation();

  return (
    <div className="flex-1 min-w-[300px]">
      <div className={`flex items-center gap-2 mb-3 pb-2 border-b-2 ${columnColors[status] || 'border-gray-200'}`}>
        <h3 className="text-sm font-semibold text-gray-700">{title}</h3>
        <span className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
        {tasks.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-8">{t('projectBoard.noTasks')}</p>
        )}
      </div>
    </div>
  );
}
