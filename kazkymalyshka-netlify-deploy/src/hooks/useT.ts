import { useAuthStore } from '../stores';
import { t } from '../i18n';

export function useT() {
  const locale = useAuthStore((s) => s.locale);
  return (key: Parameters<typeof t>[1]) => t(locale, key);
}
