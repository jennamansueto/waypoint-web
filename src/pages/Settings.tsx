import { useTranslation } from 'react-i18next';
import { supportedLocales, localeNames, SupportedLocale } from '../i18n/config';

export function Settings() {
  const { t, i18n } = useTranslation();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value as SupportedLocale;
    i18n.changeLanguage(lang);
  };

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
                defaultValue="Waypoint Team"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm text-sm px-3 py-2 border"
              />
            </div>
          </div>
        </section>

        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-base font-semibold text-gray-900">{t('settings.appearance')}</h2>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700">{t('settings.theme')}</label>
            {/* TODO: Dark mode toggle — not yet implemented */}
            <p className="mt-1 text-sm text-gray-400">{t('settings.darkModeComingSoon')}</p>
          </div>
        </section>

        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-base font-semibold text-gray-900">{t('settings.language')}</h2>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700">{t('settings.languageLabel')}</label>
            <select
              value={i18n.language}
              onChange={handleLanguageChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm text-sm px-3 py-2 border"
            >
              {supportedLocales.map((locale) => (
                <option key={locale} value={locale}>
                  {localeNames[locale]}
                </option>
              ))}
            </select>
          </div>
        </section>
      </div>
    </div>
  );
}
