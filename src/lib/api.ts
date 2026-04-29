import { Project, Task, Member, Comment } from './types';

const API_BASE = '/api';

let tokenPromise: Promise<string> | null = null;

async function ensureToken(): Promise<string> {
  const existing = localStorage.getItem('waypoint_token');
  if (existing) return existing;

  if (!tokenPromise) {
    tokenPromise = fetch(`${API_BASE}/auth/dev-token`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Failed to fetch dev token');
        const { data } = await res.json();
        localStorage.setItem('waypoint_token', data.token);
        return data.token as string;
      })
      .catch((err) => {
        tokenPromise = null;
        throw err;
      });
  }

  return tokenPromise;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const token = await ensureToken();
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  if (response.status === 204) return undefined as T;
  return response.json();
}

// Projects
export async function fetchProjects(): Promise<Project[]> {
  const res = await request<{ data: Project[] }>('/projects');
  return res.data;
}

export async function fetchProject(id: string): Promise<Project> {
  const res = await request<{ data: Project }>(`/projects/${id}`);
  return res.data;
}

export async function createProject(data: { name: string; description: string }): Promise<Project> {
  const res = await request<{ data: Project }>('/projects', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return res.data;
}

// Tasks
export async function fetchTasks(projectId: string): Promise<Task[]> {
  const res = await request<{ data: Task[] }>(`/tasks?project_id=${projectId}`);
  return res.data;
}

export async function fetchTask(id: string): Promise<Task> {
  const res = await request<{ data: Task }>(`/tasks/${id}`);
  return res.data;
}

export async function createTask(data: {
  project_id: string;
  title: string;
  description?: string;
  priority?: string;
  assignee_id?: string;
}): Promise<Task> {
  const res = await request<{ data: Task }>('/tasks', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return res.data;
}

export async function updateTask(id: string, data: Partial<Task>): Promise<Task> {
  const res = await request<{ data: Task }>(`/tasks/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
  return res.data;
}

export async function deleteTask(id: string): Promise<void> {
  await request(`/tasks/${id}`, { method: 'DELETE' });
}

// Members
export async function fetchMembers(): Promise<Member[]> {
  const res = await request<{ data: Member[] }>('/members');
  return res.data;
}

// Comments
export async function fetchComments(taskId: string, cursor?: string): Promise<{ comments: Comment[]; next_cursor: string | null }> {
  const params = new URLSearchParams();
  if (cursor) params.set('cursor', cursor);
  const res = await request<{ data: Comment[]; next_cursor: string | null }>(`/tasks/${taskId}/comments?${params}`);
  return { comments: res.data, next_cursor: res.next_cursor };
}

export async function postComment(taskId: string, body: string): Promise<Comment> {
  const res = await request<{ data: Comment }>(`/tasks/${taskId}/comments`, {
    method: 'POST',
    body: JSON.stringify({ body }),
  });
  return res.data;
}
