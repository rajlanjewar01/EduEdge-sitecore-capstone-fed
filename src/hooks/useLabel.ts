import { useI18n } from 'next-localization';

type LabelParams = Record<string, string | number>;

export const useLabel = (): ((key: string, params?: LabelParams) => string) => {
  const { t } = useI18n();

  return (key, params) => String(t(key, params) || key);
};
