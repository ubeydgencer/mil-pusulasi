import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { Window } from 'happy-dom';

const dist = new URL('../dist/', import.meta.url);
const html = await readFile(new URL('index.html', dist), 'utf8');
const storageKey = 'mil-pusulasi-v1';
const records = [
  { id: 'credited', label: 'IST–LHR', date: '2025-02-01', statusMiles: 1500, flights: 1, state: 'credited' },
  { id: 'planned', label: 'FRA–JFK', date: '2025-06-01', statusMiles: 3000, flights: 0, state: 'planned', operator: 'LH', bookingClass: 'K' },
];

test('app restores and resaves valid status records alongside damaged preferences', async t => {
  const window = new Window({
    url: 'https://mil.test/',
    settings: { disableJavaScriptEvaluation: true, disableCSSFileLoading: true },
  });
  t.after(() => window.happyDOM.close());
  const { document, localStorage } = window;
  document.write(html);
  t.mock.method(globalThis, 'fetch', async path => {
    const value = await readFile(new URL(path, dist), 'utf8');
    return new Response(value);
  });
  for (const [name, value] of Object.entries({ window, document, localStorage })) {
    const original = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, value });
    t.after(() => {
      if (original) Object.defineProperty(globalThis, name, original);
      else delete globalThis[name];
    });
  }
  localStorage.setItem(storageKey, JSON.stringify({
    lang: 'invalid',
    balance: -1,
    cabin: 'business',
    compare: { currency: 'invalid' },
    status: { asOf: '2025-03-01', forecast: '2025-02-01' },
    goal: { region: 'removed-region' },
    records: [records[0], { id: 'broken', date: 'bad-date' }, records[1]],
  }));

  await import('../dist/app.js');
  const selectPage = page => document.querySelector(`[data-page="${page}"]`).click();
  selectPage('status');
  assert.deepEqual(
    Array.from(document.querySelectorAll('#view tbody tr'), row => row.querySelector('td').firstChild.textContent),
    ['FRA–JFK', 'IST–LHR'],
  );
  assert.equal(document.querySelector('#asOf').value, '2025-03-01');
  assert.equal(document.querySelector('#forecast').value, '2025-05-30');

  selectPage('compare');
  assert(document.querySelector('#compare-form'));
  selectPage('goal');
  assert(document.querySelector('#goal-form'));

  document.querySelector('#language').click();
  const saved = JSON.parse(localStorage.getItem(storageKey));
  assert.deepEqual(saved.records, records);
  assert.equal(saved.cabin, 'business');
  assert.equal(saved.lang, 'en');
});
