import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

const localeMap: Record<string, string> = {
  en: 'en-US',
  es: 'es-MX',
  fr: 'fr-FR',
};

export function useLocaleFormat() {
  const { i18n } = useTranslation();
  const locale = localeMap[i18n.language] ?? 'en-US';

  const formatDate = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    return (date: string | Date) => fmt.format(new Date(date));
  }, [locale]);

  const formatNumber = useMemo(() => {
    const fmt = new Intl.NumberFormat(locale);
    return (n: number) => fmt.format(n);
  }, [locale]);

  return { formatDate, formatNumber, locale };
}
