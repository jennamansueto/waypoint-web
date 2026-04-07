export function Settings() {
  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      <p className="mt-1 text-sm text-gray-500">Manage your workspace preferences</p>

      <div className="mt-6 space-y-6">
        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-base font-semibold text-gray-900">General</h2>
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Workspace Name</label>
              <input
                type="text"
                defaultValue="Waypoint Team"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm text-sm px-3 py-2 border"
              />
            </div>
          </div>
        </section>

        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-base font-semibold text-gray-900">Appearance</h2>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700">Theme</label>
            {/* TODO: Dark mode toggle — not yet implemented */}
            <p className="mt-1 text-sm text-gray-400">Dark mode coming soon.</p>
          </div>
        </section>

        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-base font-semibold text-gray-900">Language</h2>
          <div className="mt-4">
            {/* TODO: i18n language selector — not yet implemented */}
            <p className="text-sm text-gray-400">Only English is currently supported.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
