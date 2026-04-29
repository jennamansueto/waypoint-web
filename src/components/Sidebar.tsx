import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Project } from '../lib/types';

interface SidebarProps {
  projects: Project[];
  activeProjectId?: string;
}

export function Sidebar({ projects, activeProjectId }: SidebarProps) {
  const { t } = useTranslation();

  return (
    <aside className="w-64 bg-gray-50 border-r border-gray-200 p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{t('sidebar.projects')}</h2>
        <span className="text-xs text-gray-400">{projects.length}</span>
      </div>
      <nav className="flex flex-col gap-1">
        {projects.map((project) => (
          <Link
            key={project.id}
            to={`/projects/${project.id}`}
            className={`px-3 py-2 rounded-md text-sm transition-colors ${
              activeProjectId === project.id
                ? 'bg-brand-50 text-brand-700 font-medium'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  project.status === 'active' ? 'bg-green-400' : project.status === 'completed' ? 'bg-blue-400' : 'bg-gray-300'
                }`}
              />
              {project.name}
            </div>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
