import { defaultLocale, type Locale } from './config';

const en = {
  'flux.available': 'Available now',
  'flux.crews': '3 crews on call',
  'flux.emergencyLine': 'Emergency line, 24/7',
  'flux.call': 'Call now',
  'flux.quote': 'Get a quote',
  'flux.hours': 'Opening hours',
  'flux.address': 'Office',
  'flux.from': 'from',
  'flux.duration': 'Takes',
  'contact.callUs': 'Call us',
  'contact.writeEmail': 'Write an email',
  'cookieConsent.accept': 'Accept',
  'cookieConsent.descriptionIntro': 'We use cookies to improve your browsing experience. By using this site you agree to our',
  'cookieConsent.essential': 'Essential',
  'cookieConsent.policyLink': 'privacy policy',
  'cookieConsent.settings': 'Cookie settings',
  'cookieConsent.title': 'Privacy and cookies',
  'pageHero.breadcrumbs': 'Breadcrumb',
  'pageHero.scrollToContent': 'Scroll to content',
  'serviceSidebar.contactText': 'Call us and describe what you need. We will tell you which service fits.',
  'serviceSidebar.contactTitle': 'Not sure which service you need?',
  'serviceSidebar.navLabel': 'Our services',
  'serviceSidebar.title': 'Our services',
};

type UiKey = keyof typeof en;

const dictionaries: Record<Locale, Partial<Record<UiKey, string>>> = {
  en,
  pl: {
    'flux.available': 'Dostępni teraz',
    'flux.crews': '3 ekipy w gotowości',
    'flux.emergencyLine': 'Pogotowie, całą dobę',
    'flux.call': 'Zadzwoń',
    'flux.quote': 'Wycena',
    'flux.hours': 'Godziny pracy',
    'flux.address': 'Biuro',
    'flux.from': 'od',
    'flux.duration': 'Czas',
    'contact.callUs': 'Zadzwoń',
    'contact.writeEmail': 'Napisz e-mail',
    'cookieConsent.accept': 'Akceptuję',
    'cookieConsent.descriptionIntro': 'Używamy plików cookie, aby poprawić wygodę przeglądania. Korzystając ze strony, zgadzasz się na naszą',
    'cookieConsent.essential': 'Niezbędne',
    'cookieConsent.policyLink': 'politykę prywatności',
    'cookieConsent.settings': 'Ustawienia cookies',
    'cookieConsent.title': 'Prywatność i cookies',
    'pageHero.breadcrumbs': 'Ścieżka nawigacji',
    'pageHero.scrollToContent': 'Przewiń do treści',
    'serviceSidebar.contactText': 'Zadzwoń i opisz, czego potrzebujesz. Podpowiemy, która usługa będzie najlepsza.',
    'serviceSidebar.contactTitle': 'Nie wiesz, której usługi potrzebujesz?',
    'serviceSidebar.navLabel': 'Nasze usługi',
    'serviceSidebar.title': 'Nasze usługi',
  },
};

/** Słownik krótkich tekstów interfejsu. Brakujący klucz bierze z angielskiego. */
export function useTranslations(locale: Locale) {
  return (key: UiKey): string => dictionaries[locale]?.[key] ?? dictionaries[defaultLocale]?.[key] ?? en[key];
}
