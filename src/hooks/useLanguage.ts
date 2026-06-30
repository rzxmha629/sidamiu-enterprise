import { useMemo } from 'react';
import { useTranslation } from '../utils/translations';

export function useLanguage() {
  const { t, language, setLanguage, isId } = useTranslation();

  const translate = useMemo(() => t, [t]);
  const currentLanguage = useMemo(() => language, [language]);
  const changeLanguage = useMemo(() => setLanguage, [setLanguage]);
  const isIndonesian = useMemo(() => isId, [isId]);

  return {
    t: translate,
    language: currentLanguage,
    setLanguage: changeLanguage,
    isId: isIndonesian,
  };
}