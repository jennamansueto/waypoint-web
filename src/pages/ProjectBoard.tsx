import { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import { TaskColumn } from '../components/TaskColumn';
import { SearchFilterBar, Filters } from '../components/SearchFilterBar';
import { Member } from '../lib/types';
import { fetchMembers } from '../lib/api';

const columns = [
  { status: 'todo', title: 'To Do' },
  { status: 'in_progress', title: 'In Progress' },
  { status: 'done', title: 'Done' },
];

const emptyFilters: Filters = { search: '', priority: '', assigneeId: '' };

export function ProjectBoard() {
  const { projectId } = useParams<{ projectId: string }>();
  const { tasks, loading, error } = useTasks(projectId!);

  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [members, setMembers] = useState<Member[]>([]);

  useEffect(() => {
    fetchMembers().then(setMembers).catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const query = filters.search.toLowerCase();
    return tasks.filter((t) => {
      if (query && !t.title.toLowerCase().includes(query) && !t.description.toLowerCase().includes(query)) return false;
      if (filters.priority && t.priority !== filters.priority) return false;
      if (filters.assigneeId && t.assignee_id !== filters.assigneeId) return false;
      return true;
    });
  }, [tasks, filters]);

  const isFiltered = filters.search !== '' || filters.priority !== '' || filters.assigneeId !== '';

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Project Board</h1>
        <p className="mt-1 text-sm text-gray-500">
          {isFiltered
            ? `${filtered.length} of ${tasks.length} task${tasks.length !== 1 ? 's' : ''}`
            : `${tasks.length} task${tasks.length !== 1 ? 's' : ''} total`}
        </p>
      </div>

      <div className="mb-6">
        <SearchFilterBar filters={filters} onChange={setFilters} members={members} />
      </div>

      {loading && (
        <div className="text-sm text-gray-500">Loading tasks...</div>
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
            tasks={filtered.filter((t) => t.status === col.status)}
          />
        ))}
      </div>
    </div>
  );
}
