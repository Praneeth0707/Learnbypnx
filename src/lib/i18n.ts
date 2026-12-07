import en from '@messages/en.json';
import te from '@messages/te.json';
import hi from '@messages/hi.json';

export type Locale = 'en' | 'te' | 'hi';

export const MESSAGES = {
  en,
  te,
  hi,
} as const;

export type Messages = typeof en;

export function getMessages(locale: Locale = 'en'): Messages {
  return (MESSAGES[locale] ?? en) as Messages;
}
