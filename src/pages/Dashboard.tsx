import { useProjects } from '../hooks/useProjects';
import { ProjectCard } from '../components/ProjectCard';

export function Dashboard() {
  const { projects, loading, error } = useProjects();

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Overview of all projects</p>
      </div>

      {loading && (
        <div className="text-sm text-gray-500">Loading projects...</div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {!loading && projects.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg font-medium">No projects yet</p>
          <p className="mt-1 text-sm">Create your first project to get started.</p>
        </div>
      )}
    </div>
  );
}
