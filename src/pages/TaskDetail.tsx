import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Task } from '../lib/types';
import { fetchTask } from '../lib/api';
import { StatusBadge } from '../components/StatusBadge';
import { PriorityBadge } from '../components/PriorityBadge';
import { useLocaleFormat } from '../hooks/useLocaleFormat';

export function TaskDetail() {
  const { t } = useTranslation();
  const { formatDate } = useLocaleFormat();
  const { taskId } = useParams<{ taskId: string }>();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!taskId) return;
    fetchTask(taskId)
      .then(setTask)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [taskId]);

  if (loading) return <div className="p-6 text-sm text-gray-500">{t('taskDetail.loadingTask')}</div>;
  if (error) return <div className="p-6 text-sm text-red-600">{t('taskDetail.errorPrefix', { message: error })}</div>;
  if (!task) return <div className="p-6 text-sm text-gray-500">{t('taskDetail.taskNotFound')}</div>;

  return (
    <div className="p-6 max-w-3xl">
      <Link to={`/projects/${task.project_id}`} className="text-sm text-brand-600 hover:underline mb-4 inline-block">
        &larr; {t('common.backToBoard')}
      </Link>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-xl font-bold text-gray-900">{task.title}</h1>
          <div className="flex items-center gap-2">
            <PriorityBadge priority={task.priority} />
            <StatusBadge status={task.status} />
          </div>
        </div>

        {task.description && (
          <p className="mt-4 text-sm text-gray-600 leading-relaxed">{task.description}</p>
        )}

        <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-500">{t('common.status')}</span>
            <div className="mt-1"><StatusBadge status={task.status} /></div>
          </div>
          <div>
            <span className="text-gray-500">{t('common.priority')}</span>
            <div className="mt-1"><PriorityBadge priority={task.priority} /></div>
          </div>
          <div>
            <span className="text-gray-500">{t('common.created')}</span>
            <div className="mt-1 text-gray-900">{formatDate(task.created_at)}</div>
          </div>
          <div>
            <span className="text-gray-500">{t('common.updated')}</span>
            <div className="mt-1 text-gray-900">{formatDate(task.updated_at)}</div>
          </div>
        </div>

        {/* TODO: Comments section — see WAYPOINT-24 */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">{t('taskDetail.commentsTitle')}</h2>
          <p className="mt-2 text-sm text-gray-400">{t('taskDetail.commentsPlaceholder')}</p>
        </div>
      </div>
    </div>
  );
}
