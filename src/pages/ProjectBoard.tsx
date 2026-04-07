import { useParams } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import { TaskColumn } from '../components/TaskColumn';

const columns = [
  { status: 'todo', title: 'To Do' },
  { status: 'in_progress', title: 'In Progress' },
  { status: 'done', title: 'Done' },
];

export function ProjectBoard() {
  const { projectId } = useParams<{ projectId: string }>();
  const { tasks, loading, error } = useTasks(projectId!);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Project Board</h1>
        <p className="mt-1 text-sm text-gray-500">
          {tasks.length} task{tasks.length !== 1 ? 's' : ''} total
        </p>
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
            tasks={tasks.filter((t) => t.status === col.status)}
          />
        ))}
      </div>
    </div>
  );
}
