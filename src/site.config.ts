/**
 * Alle klantgegevens op één plek.
 * Per klant: dit bestand invullen + src/styles/tokens.css aanpassen.
 */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://elstbouwwerken.be',
  /** workers.dev-adres van de Worker; de automatische klikronde test hier zolang de site niet live is */
  previewUrl: 'https://elst-bouwwerken.nick-c6f.workers.dev',
  name: 'Elst Bouwwerken',
  /** Standaard SEO-omschrijving, per pagina te overschrijven */
  description: 'Bouwbedrijf in Essen: ruwbouw van kelder tot dak voor particulieren en ontwikkelaars. Traditioneel metselwerk, gegoten betonnen trappen en kelders.',
  locale: 'nl-BE',
  /** Standaard deelafbeelding (1200×630) in /public */
  ogImage: '/og-image.jpg',

  contact: {
    email: 'info@elstbouwwerken.be',
    phone: '03 667 75 67',
    /** Laat leeg wat niet van toepassing is */
    address: {
      street: 'Kievitstraat 2',
      postalCode: '2910',
      city: 'Essen',
      country: 'BE',
    },
    vat: 'BE0461.413.756',
  },

  /** Hoofdmenu. Volgorde = volgorde in de header. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Particulieren', href: '/particulieren/' },
    { label: 'Ontwikkelaars', href: '/ontwikkelaars/' },
    { label: 'Vacatures', href: '/vacatures/' },
  ],

  /** Knop rechts in de header (optioneel, zet op null om te verbergen) */
  headerCta: { label: 'Contact', href: '/contact/' } as { label: string; href: string } | null,

  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },

  /**
   * Google Analytics 4. Leeg = geen tracking en geen cookiebanner.
   * Ingevuld = cookiebanner verschijnt, GA laadt pas na toestemming.
   */
  analytics: {
    ga4Id: '',
    /** Meta-pixel-id. Ook de CSP in public/_headers aanvullen (zie CookieBanner.astro). */
    metaPixelId: '',
  },

  /**
   * Privacyverklaring: wordt automatisch opgebouwd uit de instellingen hierboven.
   * Hier alleen aanvullen wat niet af te leiden is.
   */
  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-08',
    /** Ingesloten inhoud via <Embed> (laadt pas na een klik): 'youtube' en/of 'maps' */
    embeds: [] as ('youtube' | 'maps')[],
    /** Extra diensten die persoonsgegevens verwerken (bv. een boekingstool, ingesloten YouTube-video's) */
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
