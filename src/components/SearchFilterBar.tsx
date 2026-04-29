import { Member } from '../lib/types';

export interface Filters {
  search: string;
  priority: string;
  assigneeId: string;
}

interface SearchFilterBarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  members: Member[];
}

export function SearchFilterBar({ filters, onChange, members }: SearchFilterBarProps) {
  return (
    <div className="flex items-center gap-3">
      <input
        type="text"
        placeholder="Search tasks..."
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
        className="rounded-md border border-gray-300 px-3 py-1.5 text-sm shadow-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
      />
      <select
        value={filters.priority}
        onChange={(e) => onChange({ ...filters, priority: e.target.value })}
        className="rounded-md border border-gray-300 px-3 py-1.5 text-sm shadow-sm"
      >
        <option value="">All priorities</option>
        <option value="urgent">Urgent</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <select
        value={filters.assigneeId}
        onChange={(e) => onChange({ ...filters, assigneeId: e.target.value })}
        className="rounded-md border border-gray-300 px-3 py-1.5 text-sm shadow-sm"
      >
        <option value="">All assignees</option>
        {members.map((m) => (
          <option key={m.id} value={m.id}>
            {m.name}
          </option>
        ))}
      </select>
    </div>
  );
}
