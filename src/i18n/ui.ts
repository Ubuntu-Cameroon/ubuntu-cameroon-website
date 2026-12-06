import localeEn from './en';
import localeFr from './fr';

export const languages = {
  en: localeEn.localeName,
  fr: localeFr.localeName
};

export const defaultLang = 'en';

export const ui = {
  en: localeEn.locale,
  fr: localeFr.locale
} as const;

export const showDefaultLang = false;
