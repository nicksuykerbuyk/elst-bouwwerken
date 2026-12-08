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

  /** Contactformulier */
  form: {
    /** Waar de aanvragen naartoe gaan */
    to: 'info@elstbouwwerken.be',
    /**
     * Hoe de mail verstuurd wordt:
     * - 'smtp':  via de eigen mailbox van de klant (bv. MXroute). Wachtwoord = Secret SMTP_PASSWORD.
     * - 'brevo': via Brevo. API-sleutel = Secret BREVO_API_KEY.
     */
    provider: 'smtp' as 'smtp' | 'brevo',
    /**
     * Afzender. Bij smtp: het adres van de mailbox zelf (anders faalt SPF/DKIM).
     * Bij brevo: een geverifieerde afzender in Brevo.
     */
    from: { email: 'info@elstbouwwerken.be', name: 'Website Elst Bouwwerken' },
    smtp: {
      /** Mail van Elst Bouwwerken staat bij Microsoft 365 (MX = outlook.com). SMTP AUTH moet aan staan voor deze mailbox. */
      host: 'smtp.office365.com',
      /** 465 = TLS, 587 = STARTTLS (Microsoft 365 gebruikt 587) */
      port: 587,
      username: 'info@elstbouwwerken.be',
      /** Naam van de mailprovider voor de privacyverklaring (bv. 'MXroute') */
      providerName: 'Microsoft 365',
    },
    /**
     * Turnstile site key (publiek). Dit is de testsleutel van Cloudflare,
     * die altijd slaagt: vervangen door de echte sleutel per site.
     */
    turnstileSiteKey: '1x00000000000000000000AA',
  },

  /**
   * Google Analytics 4. Leeg = geen tracking en geen cookiebanner.
   * Ingevuld = cookiebanner verschijnt, GA laadt pas na toestemming.
   */
  analytics: {
    ga4Id: '',
  },

  /**
   * Privacyverklaring: wordt automatisch opgebouwd uit de instellingen hierboven.
   * Hier alleen aanvullen wat niet af te leiden is.
   */
  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-08',
    /** Hoe lang berichten via het formulier bewaard worden. Afstemmen met de klant. */
    retention: 'zolang nodig is om je vraag te behandelen en eventuele opvolging te verzorgen',
    /** Extra diensten die persoonsgegevens verwerken (bv. een boekingstool, ingesloten YouTube-video's) */
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
