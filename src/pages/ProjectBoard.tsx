import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTasks } from '../hooks/useTasks';
import { TaskColumn } from '../components/TaskColumn';

export function ProjectBoard() {
  const { t } = useTranslation();
  const { projectId } = useParams<{ projectId: string }>();
  const { tasks, loading, error } = useTasks(projectId!);

  const columns = [
    { status: 'todo', title: t('projectBoard.columns.todo') },
    { status: 'in_progress', title: t('projectBoard.columns.inProgress') },
    { status: 'done', title: t('projectBoard.columns.done') },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t('projectBoard.title')}</h1>
        <p className="mt-1 text-sm text-gray-500">
          {t('common.taskCount', { count: tasks.length })}
        </p>
      </div>

      {loading && (
        <div className="text-sm text-gray-500">{t('projectBoard.loadingTasks')}</div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="flex gap-6 overflow-x-auto pb-4">
        {columns.map((col) => (
          <TaskColumn
            key={col.status}
            title={col.title}
            status={col.status}
            tasks={tasks.filter((task) => task.status === col.status)}
          />
        ))}
      </div>
    </div>
  );
}
