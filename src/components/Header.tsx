import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const navKeys = [
  { path: '/', labelKey: 'nav.dashboard' },
  { path: '/settings', labelKey: 'nav.settings' },
];

export function Header() {
  const location = useLocation();
  const { t } = useTranslation();

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <Link to="/" className="text-xl font-bold text-brand-700">
          {t('common.waypoint')}
        </Link>
        <nav className="flex gap-1">
          {navKeys.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                location.pathname === item.path
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {t(item.labelKey)}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center text-sm font-medium">
          SC
        </div>
      </div>
    </header>
  );
}
