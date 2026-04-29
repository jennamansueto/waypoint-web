import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock fetch globally
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('api client', () => {
  beforeEach(() => {
    vi.resetModules();
    mockFetch.mockReset();
    localStorage.clear();
  });

  it('includes authorization header', async () => {
    localStorage.setItem('waypoint_token', 'test-jwt-token');
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({ data: [] }),
    });

    const { fetchProjects } = await import('../../src/lib/api');
    await fetchProjects();

    expect(mockFetch).toHaveBeenCalledWith(
      '/api/projects',
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: 'Bearer test-jwt-token',
        }),
      }),
    );
  });

  it('throws on non-ok responses', async () => {
    localStorage.setItem('waypoint_token', 'test-jwt-token');
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: async () => ({ error: 'Unauthorized' }),
    });

    const { fetchProjects } = await import('../../src/lib/api');
    await expect(fetchProjects()).rejects.toThrow('Unauthorized');
  });
});
