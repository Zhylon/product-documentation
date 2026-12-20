import type { DefaultTheme } from 'vitepress'
import type { Lang } from './products'

/** Interface texts. The guides themselves live in sites/. */
export const labels = {
  de: {
    products: 'Produkte',
    overview: 'Produktübersicht',
    apiReference: 'API-Referenz',
    toGuides: 'Zur Dokumentation',
    footer: {
      product: 'Produkt',
      ecosystem: 'Ökosystem',
      resources: 'Ressourcen',
      legal: 'Rechtliches',
      website: 'Website',
      guides: 'Dokumentation',
      allGuides: 'Alle Dokumentationen',
      support: 'Support',
      imprint: 'Impressum',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen'
    }
  },
  en: {
    products: 'Products',
    overview: 'All products',
    apiReference: 'API reference',
    toGuides: 'Open the docs',
    footer: {
      product: 'Product',
      ecosystem: 'Ecosystem',
      resources: 'Resources',
      legal: 'Legal',
      website: 'Website',
      guides: 'Documentation',
      allGuides: 'All documentation',
      support: 'Support',
      imprint: 'Imprint',
      privacy: 'Privacy',
      terms: 'Terms'
    }
  }
}

export const themeLabels: Record<Lang, DefaultTheme.Config> = {
  de: {
    outline: { level: [2, 3], label: 'Auf dieser Seite' },
    docFooter: { prev: 'Vorherige Seite', next: 'Nächste Seite' },
    langMenuLabel: 'Sprachen',
    sidebarMenuLabel: 'Menü',
    returnToTopLabel: 'Nach oben',
    skipToContentLabel: 'Zum Inhalt springen',
    darkModeSwitchLabel: 'Darstellung',
    lightModeSwitchTitle: 'Zum hellen Design wechseln',
    darkModeSwitchTitle: 'Zum dunklen Design wechseln',
    notFound: {
      title: 'Seite nicht gefunden',
      quote: 'Diese Seite gibt es nicht oder sie wurde verschoben.',
      linkLabel: 'Zur Startseite',
      linkText: 'Zur Startseite'
    }
  },
  en: {
    outline: { level: [2, 3], label: 'On this page' },
    docFooter: { prev: 'Previous page', next: 'Next page' },
    langMenuLabel: 'Languages',
    notFound: {
      title: 'Page not found',
      quote: 'This page does not exist or has been moved.',
      linkLabel: 'Go to the start page',
      linkText: 'Go to the start page'
    }
  }
}

export const searchLabels: DefaultTheme.LocalSearchOptions['locales'] = {
  root: {
    translations: {
      button: { buttonText: 'Suchen', buttonAriaLabel: 'Suchen' },
      modal: {
        displayDetails: 'Details anzeigen',
        resetButtonTitle: 'Suche zurücksetzen',
        backButtonTitle: 'Suche schließen',
        noResultsText: 'Keine Ergebnisse für',
        footer: {
          selectText: 'auswählen',
          selectKeyAriaLabel: 'Eingabetaste',
          navigateText: 'navigieren',
          navigateUpKeyAriaLabel: 'Pfeil nach oben',
          navigateDownKeyAriaLabel: 'Pfeil nach unten',
          closeText: 'schließen',
          closeKeyAriaLabel: 'Escape'
        }
      }
    }
  }
}
