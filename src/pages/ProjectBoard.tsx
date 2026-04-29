import { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTasks } from '../hooks/useTasks';
import { TaskColumn } from '../components/TaskColumn';
import { SearchFilterBar, Filters } from '../components/SearchFilterBar';
import { Member } from '../lib/types';
import { fetchMembers } from '../lib/api';

const columnKeys = ['todo', 'in_progress', 'done'] as const;

const emptyFilters: Filters = { search: '', priority: '', assigneeId: '' };

export function ProjectBoard() {
  const { projectId } = useParams<{ projectId: string }>();
  const { tasks, loading, error } = useTasks(projectId!);
  const { t } = useTranslation();

  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [members, setMembers] = useState<Member[]>([]);

  useEffect(() => {
    fetchMembers().then(setMembers).catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const query = filters.search.toLowerCase();
    return tasks.filter((task) => {
      if (query && !task.title.toLowerCase().includes(query) && !(task.description || '').toLowerCase().includes(query)) return false;
      if (filters.priority && task.priority !== filters.priority) return false;
      if (filters.assigneeId && task.assignee_id !== filters.assigneeId) return false;
      return true;
    });
  }, [tasks, filters]);

  const isFiltered = filters.search !== '' || filters.priority !== '' || filters.assigneeId !== '';

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t('projectBoard.title')}</h1>
        <p className="mt-1 text-sm text-gray-500">
          {isFiltered
            ? t('projectBoard.taskCountFiltered', { filtered: filtered.length, total: tasks.length, count: tasks.length })
            : t('projectBoard.taskCount', { count: tasks.length })}
        </p>
      </div>

      <div className="mb-6">
        <SearchFilterBar filters={filters} onChange={setFilters} members={members} />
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
        {columnKeys.map((status) => (
          <TaskColumn
            key={status}
            title={t(`columns.${status}`)}
            status={status}
            tasks={filtered.filter((task) => task.status === status)}
          />
        ))}
      </div>
    </div>
  );
}
