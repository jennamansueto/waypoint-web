import { Member } from '../lib/types';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="text"
        placeholder={t('projectBoard.searchPlaceholder')}
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
        className="px-3 py-1.5 border border-gray-300 rounded-md text-sm w-64 focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
      />
      <select
        value={filters.priority}
        onChange={(e) => onChange({ ...filters, priority: e.target.value })}
        className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
      >
        <option value="">{t('projectBoard.allPriorities')}</option>
        <option value="low">{t('priority.low')}</option>
        <option value="medium">{t('priority.medium')}</option>
        <option value="high">{t('priority.high')}</option>
        <option value="urgent">{t('priority.urgent')}</option>
      </select>
      <select
        value={filters.assigneeId}
        onChange={(e) => onChange({ ...filters, assigneeId: e.target.value })}
        className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
      >
        <option value="">{t('projectBoard.allAssignees')}</option>
        {members.map((m) => (
          <option key={m.id} value={m.id}>
            {m.name}
          </option>
        ))}
      </select>
      {(filters.search || filters.priority || filters.assigneeId) && (
        <button
          onClick={() => onChange({ search: '', priority: '', assigneeId: '' })}
          className="px-3 py-1.5 text-sm text-gray-500 hover:text-gray-700"
        >
          {t('projectBoard.clearFilters')}
        </button>
      )}
    </div>
  );
}
