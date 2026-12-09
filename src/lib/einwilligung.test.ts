// Anzeigen nur nach abgeschlossener Einwilligung und mit canRequestAds
// (seit 09.12.2026). Geprueft gegen ein nachgebautes Plugin.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { darfAnzeigenAnfragen, einwilligungUndStart, type EinwilligungsInfo } from './einwilligung.ts';

function plugin(info: EinwilligungsInfo | Error, formular: EinwilligungsInfo | Error) {
  const ablauf: string[] = [];
  return {
    ablauf,
    async requestConsentInfo() {
      ablauf.push('status');
      if (info instanceof Error) throw info;
      return info;
    },
    async showConsentForm() {
      ablauf.push('formular');
      if (formular instanceof Error) throw formular;
      return formular;
    },
    async initialize() {
      ablauf.push('start');
    },
  };
}

const NOETIG = { status: 'REQUIRED', isConsentFormAvailable: true, canRequestAds: false };
const ERTEILT = { status: 'OBTAINED', canRequestAds: true };

test('Android: Formular vor dem Start, danach Anzeigen erlaubt', async () => {
  const p = plugin(NOETIG, ERTEILT);
  const r = await einwilligungUndStart(p, false, false);
  assert.deepEqual(p.ablauf, ['status', 'formular', 'start']);
  assert.equal(r.darfAnfragen, true);
});

test('iOS: Status, Start, dann Formular (Plugin braucht initialize fuer den ViewController)', async () => {
  const p = plugin(NOETIG, ERTEILT);
  const r = await einwilligungUndStart(p, true, false);
  assert.deepEqual(p.ablauf, ['status', 'start', 'formular']);
  assert.equal(r.darfAnfragen, true);
});

test('canRequestAds=false: keine Anzeige', async () => {
  const p = plugin(NOETIG, { status: 'REQUIRED', canRequestAds: false });
  assert.equal((await einwilligungUndStart(p, false, false)).darfAnfragen, false);
});

test('Formular scheitert: keine Anzeige', async () => {
  const p = plugin(NOETIG, new Error('kein Formular'));
  assert.equal((await einwilligungUndStart(p, true, false)).darfAnfragen, false);
});

test('Abfrage scheitert (kein Netz): keine Anzeige, kein Formular', async () => {
  const p = plugin(new Error('offline'), ERTEILT);
  const r = await einwilligungUndStart(p, false, false);
  assert.equal(r.darfAnfragen, false);
  assert.ok(!p.ablauf.includes('formular'));
});

test('ausserhalb des EWR: kein Formular, Anzeigen erlaubt', async () => {
  const p = plugin({ status: 'NOT_REQUIRED', isConsentFormAvailable: false, canRequestAds: true }, ERTEILT);
  const r = await einwilligungUndStart(p, false, false);
  assert.deepEqual(p.ablauf, ['status', 'start']);
  assert.equal(r.darfAnfragen, true);
});

test('fehlende Angabe gilt als nicht erlaubt', () => {
  assert.equal(darfAnzeigenAnfragen(null), false);
  assert.equal(darfAnzeigenAnfragen({ status: 'OBTAINED' }), false);
});

test('iOS, Tracking abgelehnt: kein zweites Fenster, keine Anzeige (Apple 5.1.1(iv))', async () => {
  const p = plugin(NOETIG, ERTEILT);
  const r = await einwilligungUndStart(p, true, false, false);
  assert.deepEqual(p.ablauf, ['status', 'start']);
  assert.equal(r.darfAnfragen, false);
});
