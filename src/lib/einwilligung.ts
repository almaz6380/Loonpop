// Einwilligung (Google UMP) vor jeder Anzeige — seit 09.12.2026.
//
// Vorher startete das SDK VOR dem Einwilligungsformular, und Anzeigen wurden
// angefragt, auch wenn die Abfrage scheiterte (kein Netz) oder das Formular
// nicht aufging. Jetzt gilt: Anzeigen erst nach abgeschlossener Abfrage und
// nur, wenn UMP sie erlaubt (`canRequestAds`). Sonst keine Anzeige.
//
// ⚠ iOS-Falle im Plugin @capacitor-community/admob: `showConsentForm` braucht
// die ViewController-Referenz, die das Plugin AUSSCHLIESSLICH in
// `initialize()` setzt (sonst „No ViewController"). Deshalb auf iOS:
// Status holen → initialize → Formular. Auf Android kommt das Formular vor
// dem Start. `initialize()` selbst fragt keine Anzeige an.
//
// Reine Funktion mit eingereichtem Plugin, damit sie ohne Geraet pruefbar ist
// (einwilligung.test.ts). Das Plugin wird nur als Argument gereicht, nie aus
// einer async-Funktion zurueckgegeben (Thenable-Falle, siehe werbung.ts).

export interface EinwilligungsInfo {
  status?: string;
  isConsentFormAvailable?: boolean;
  canRequestAds?: boolean;
  privacyOptionsRequirementStatus?: string;
}

export interface EinwilligungsPlugin {
  requestConsentInfo(): Promise<EinwilligungsInfo>;
  showConsentForm(): Promise<EinwilligungsInfo | void>;
  initialize(optionen: { initializeForTesting?: boolean }): Promise<void>;
}

export interface EinwilligungsErgebnis {
  /** Darf eine Anzeige angefragt werden? */
  darfAnfragen: boolean;
  /** Verlangt UMP einen Weg, die Wahl zu aendern (EWR, UK)? */
  datenschutzOptionen: string | null;
}

export function darfAnzeigenAnfragen(info: EinwilligungsInfo | null | undefined): boolean {
  return info?.canRequestAds === true;
}

async function infoHolen(plugin: EinwilligungsPlugin): Promise<EinwilligungsInfo | null> {
  try {
    return await plugin.requestConsentInfo();
  } catch (e) {
    console.warn('Einwilligungsstatus nicht lesbar:', e);
    return null;
  }
}

async function formularZeigen(plugin: EinwilligungsPlugin, info: EinwilligungsInfo | null) {
  try {
    const ergebnis = await plugin.showConsentForm();
    return { ...info, ...ergebnis };
  } catch (e) {
    // Formular ging nicht auf: Stand bleibt, also keine Anzeige.
    console.warn('Einwilligungsformular fehlgeschlagen:', e);
    return info;
  }
}

/**
 * Einwilligung einholen und das SDK starten. Wirft nur, wenn `initialize`
 * scheitert — dann gibt es in dieser Sitzung gar keine Werbung.
 */
export async function einwilligungUndStart(
  plugin: EinwilligungsPlugin,
  ios: boolean,
  testanzeigen: boolean,
  // Apple 5.1.1(iv): Wer auf iOS die Tracking-Frage abgelehnt hat, bekommt kein
  // zweites Einwilligungsfenster (Weltgeschichte, Ablehnung 01.12.2026). Der
  // Status bleibt dann REQUIRED -> keine Anzeige, bis er selbst zustimmt.
  formularErlaubt = true,
): Promise<EinwilligungsErgebnis> {
  let info = await infoHolen(plugin);
  const formularNoetig = Boolean(info?.isConsentFormAvailable && info?.status === 'REQUIRED');
  if (formularNoetig && !ios) info = await formularZeigen(plugin, info);
  await plugin.initialize({ initializeForTesting: testanzeigen });
  if (formularNoetig && ios && formularErlaubt) info = await formularZeigen(plugin, info);
  const darfAnfragen = darfAnzeigenAnfragen(info);
  if (!darfAnfragen) console.warn('UMP erlaubt (noch) keine Anzeigen — Werbung bleibt aus.');
  return { darfAnfragen, datenschutzOptionen: info?.privacyOptionsRequirementStatus ?? null };
}
