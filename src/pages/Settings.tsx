import { useTranslation } from 'react-i18next';

const languages = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
];

export function Settings() {
  const { t, i18n } = useTranslation();

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900">{t('settings.title')}</h1>
      <p className="mt-1 text-sm text-gray-500">{t('settings.subtitle')}</p>

      <div className="mt-6 space-y-6">
        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-base font-semibold text-gray-900">{t('settings.general')}</h2>
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">{t('settings.workspaceName')}</label>
              <input
                type="text"
                defaultValue={t('settings.defaultWorkspace')}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm text-sm px-3 py-2 border"
              />
            </div>
          </div>
        </section>

        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-base font-semibold text-gray-900">{t('settings.appearance')}</h2>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700">{t('settings.theme')}</label>
            <p className="mt-1 text-sm text-gray-400">{t('settings.darkModeSoon')}</p>
          </div>
        </section>

        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-base font-semibold text-gray-900">{t('settings.language')}</h2>
          <div className="mt-4">
            <p className="text-sm text-gray-500 mb-3">{t('settings.languageDescription')}</p>
            <div className="flex gap-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => i18n.changeLanguage(lang.code)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    i18n.resolvedLanguage === lang.code
                      ? 'bg-brand-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
