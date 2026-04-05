import en from "@/messages/en.json";
import ru from "@/messages/ru";
import uz from "@/messages/uz.json";

export const messages = { en, uz, ru } as const;

export type Locale = keyof typeof messages;

export function getMessages(lng: string) {
  return messages[lng as Locale];
}

export function isLocale(lng: string): lng is Locale {
  return lng in messages;
}

export const locales = Object.keys(messages) as Locale[];
