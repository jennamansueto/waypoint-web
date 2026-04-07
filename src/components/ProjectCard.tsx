import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Project } from '../lib/types';
import { StatusBadge } from './StatusBadge';
import { useLocaleFormat } from '../hooks/useLocaleFormat';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useTranslation();
  const { formatDate } = useLocaleFormat();

  return (
    <Link
      to={`/projects/${project.id}`}
      className="block bg-white border border-gray-200 rounded-lg p-5 hover:border-brand-300 hover:shadow-md transition-all"
    >
      <div className="flex items-start justify-between">
        <h3 className="text-base font-semibold text-gray-900">{project.name}</h3>
        <StatusBadge status={project.status} />
      </div>
      <p className="mt-2 text-sm text-gray-500 line-clamp-2">{project.description}</p>
      <div className="mt-4 text-xs text-gray-400">
        {t('dashboard.createdDate', { date: formatDate(project.created_at) })}
      </div>
    </Link>
  );
}
