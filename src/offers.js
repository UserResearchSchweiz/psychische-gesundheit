// Redaktionell gekürzte Auswahl aus wie-gehts-dir.ch, keine vollständige Angebotsdatenbank.
export const offers = [
  { title: 'psy.ch – Wegweiser im Kanton Bern', region: 'BE', types: ['orientierung', 'therapie', 'selbsthilfe'], groups: ['erwachsene', 'angehoerige', 'fachpersonen'], text: 'Beratung, Therapie und Selbsthilfe im Kanton Bern finden.', url: 'https://www.psy.ch/' },
  { title: 'Pro Mente Sana Beratung', region: 'CH', types: ['beratung'], groups: ['erwachsene', 'angehoerige'], text: 'Psychosoziale und rechtliche Beratung für Betroffene und Angehörige.', url: 'https://www.promentesana.ch/' },
  { title: 'Psychotherapie-Suche FSP', region: 'CH', types: ['therapie'], groups: ['erwachsene', 'jugendliche', 'angehoerige'], text: 'Verzeichnis für die Suche nach psychologischer Psychotherapie.', url: 'https://www.psychologie.ch/' },
  { title: 'Psychiaterinnen und Psychiater finden', region: 'CH', types: ['therapie'], groups: ['erwachsene', 'angehoerige'], text: 'Ärztliche Psychotherapie über die Fachgesellschaft SGPP suchen.', url: 'https://www.psychiatrie.ch/' },
  { title: 'Psychosoziale Beratung SGfB', region: 'CH', types: ['beratung'], groups: ['erwachsene', 'angehoerige'], text: 'Verzeichnis mit Anlaufstellen für verschiedene Lebensfragen.', url: 'https://sgfb.ch/' },
  { title: 'Pro Senectute', region: 'CH', types: ['beratung', 'alltag'], groups: ['aeltere', 'angehoerige'], text: 'Information und Beratung rund um Gesundheit und Alltag im Alter.', url: 'https://www.prosenectute.ch/' },
  { title: 'Schweizerisches Rotes Kreuz', region: 'CH', types: ['alltag'], groups: ['erwachsene', 'aeltere', 'angehoerige'], text: 'Entlastung, Begleitung und Unterstützung im Alltag kennenlernen.', url: 'https://www.redcross.ch/' },
  { title: 'Feel-ok.ch', region: 'CH', types: ['orientierung'], groups: ['jugendliche', 'fachpersonen'], text: 'Informationen und Anregungen zu Fragen, die junge Menschen beschäftigen.', url: 'https://www.feel-ok.ch/' },
  { title: 'Zentrum Selbsthilfe beider Basel', region: 'BS', types: ['selbsthilfe'], groups: ['erwachsene', 'angehoerige'], text: 'Selbsthilfegruppen und Unterstützung beim Aufbau einer Gruppe.', url: 'https://www.zentrumselbsthilfe.ch/' },
  { title: 'Sanität – medizinischer Notfall', region: 'CH', types: ['notfall'], groups: ['alle'], emergency: true, text: 'Bei unmittelbarer Gefahr oder einem medizinischen Notfall: 144 anrufen.', url: 'tel:144', action: '144 anrufen' }
];
export function filterOffers(items, state) {
  const normalize = value => value.toLocaleLowerCase('de-CH').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const words = normalize(state.query || '').trim().split(/\s+/).filter(Boolean);
  return items.filter(item => {
    const region = !state.canton || item.region === state.canton || (state.national && item.region === 'CH');
    const type = !state.type || item.types.includes(state.type);
    const group = !state.group || item.groups.includes(state.group) || item.groups.includes('alle');
    const emergency = !state.emergency || item.emergency;
    const text = normalize([item.title, item.text, item.region, item.region === 'BE' ? 'Bern' : '', ...item.types, ...item.groups].join(' '));
    return region && type && group && emergency && words.every(word => text.includes(word));
  }).sort((a, b) => Number(b.region === state.canton) - Number(a.region === state.canton));
}
export function renderOffers(host) {
  function el(tag, text, attrs = {}) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    Object.entries(attrs).forEach(([name, value]) => node.setAttribute(name, value));
    return node;
  }
  const state = { query: '', canton: '', type: '', group: '', national: true, emergency: false };
  const intro = el('p', 'Du musst noch nicht genau wissen, welche Hilfe passt. Suche nach einem Stichwort oder grenze die Angebote ein.');
  const urgent = el('details', undefined, { class: 'offers-urgent' });
  urgent.append(el('summary', 'Ich brauche sofort Hilfe'));
  const urgentText = el('p', 'Bei unmittelbarer Gefahr oder einem medizinischen Notfall wähle die Sanität: ');
  urgentText.append(el('a', '144 anrufen', { href: 'tel:144' }));
  urgent.append(urgentText);
  const form = el('form', undefined, { class: 'offers-filters', role: 'search', 'aria-label': 'Unterstützungsangebote filtern' });
  form.addEventListener('submit', event => event.preventDefault());
  const mainFilters = el('div', undefined, { class: 'offers-main-filters' });
  const searchLabel = el('label', 'Wonach suchst du?');
  const search = el('input', undefined, { type: 'search', placeholder: 'z. B. Beratung, Therapie, Angehörige', autocomplete: 'off' });
  searchLabel.append(search);
  search.addEventListener('input', () => { state.query = search.value; update(); });
  function select(labelText, key, options) {
    const label = el('label', labelText);
    const input = el('select');
    options.forEach(([value, text]) => input.append(el('option', text, { value })));
    input.addEventListener('change', () => { state[key] = input.value; update(); });
    label.append(input);
    return label;
  }
  const cantons = [['', 'Alle Kantone'], ['AG','Aargau'], ['AR','Appenzell Ausserrhoden'], ['AI','Appenzell Innerrhoden'], ['BL','Basel-Landschaft'], ['BS','Basel-Stadt'], ['BE','Bern'], ['FR','Freiburg'], ['GE','Genf'], ['GL','Glarus'], ['GR','Graubünden'], ['JU','Jura'], ['LU','Luzern'], ['NE','Neuenburg'], ['NW','Nidwalden'], ['OW','Obwalden'], ['SG','St. Gallen'], ['SH','Schaffhausen'], ['SZ','Schwyz'], ['SO','Solothurn'], ['TG','Thurgau'], ['TI','Tessin'], ['UR','Uri'], ['VD','Waadt'], ['VS','Wallis'], ['ZG','Zug'], ['ZH','Zürich']];
  mainFilters.append(searchLabel, select('In welchem Kanton?', 'canton', cantons), select('Welche Hilfe suchst du?', 'type', [['','Alle Arten'], ['orientierung','Erste Orientierung'], ['beratung','Beratung und Gespräch'], ['therapie','Therapie finden'], ['selbsthilfe','Austausch und Selbsthilfe'], ['alltag','Entlastung im Alltag'], ['notfall','Hilfe im Notfall']]));
  const more = el('details', undefined, { class: 'offers-more' });
  more.append(el('summary', 'Weitere Filter: Zielgruppe und Notfallhilfe'));
  const extra = el('div', undefined, { class: 'offers-extra' });
  extra.append(select('Für wen suchst du?', 'group', [['','Alle Zielgruppen'], ['erwachsene','Erwachsene'], ['jugendliche','Kinder und Jugendliche'], ['aeltere','Ältere Menschen'], ['angehoerige','Angehörige und Bezugspersonen'], ['fachpersonen','Fachpersonen']]));
  function checkbox(text, key) {
    const label = el('label', undefined, { class: 'offers-checkbox' });
    const input = el('input', undefined, { type: 'checkbox' });
    input.checked = state[key];
    input.defaultChecked = state[key];
    input.addEventListener('change', () => { state[key] = input.checked; update(); });
    label.append(input, document.createTextNode(text));
    return label;
  }
  extra.append(checkbox('Nur Hilfe im Notfall anzeigen', 'emergency'));
  more.append(extra);
  const national = checkbox('Schweizweite Angebote mitanzeigen', 'national');
  const reset = el('button', 'Filter zurücksetzen', { type: 'reset', class: 'offers-reset' });
  form.addEventListener('reset', () => {
    Object.assign(state, { query: '', canton: '', type: '', group: '', national: true, emergency: false });
    update();
  });
  form.append(mainFilters, national, more, reset);
  const count = el('p', '', { role: 'status', class: 'offers-count' });
  const results = el('div', undefined, { class: 'offers-results' });
  function update() {
    const matches = filterOffers(offers, state);
    count.textContent = `${matches.length} ${matches.length === 1 ? 'Angebot' : 'Angebote'}${state.canton ? ' für ' + cantons.find(c => c[0] === state.canton)[1] + (state.national ? ' und schweizweit' : '') : ''}`;
    results.replaceChildren();
    if (!matches.length) results.append(el('p', 'In dieser Beispielauswahl gibt es dafür keine Treffer. Versuche weniger Filter oder schalte schweizweite Angebote dazu.'));
    matches.forEach(item => {
      const row = el('article', undefined, { class: 'offers-result' });
      const copy = el('div');
      copy.append(el('span', item.region === 'CH' ? 'Schweizweit' : item.region === 'BE' ? 'Bern' : 'Basel-Stadt / Basel-Landschaft', { class: 'offers-region' }), el('h3', item.title), el('p', item.text));
      const attrs = item.url.startsWith('tel:') ? { href: item.url } : { href: item.url, target: '_blank', rel: 'noopener noreferrer' };
      row.append(copy, el('a', item.action || 'Zum Angebot ↗', attrs));
      results.append(row);
    });
  }
  host.append(intro, urgent, form, count, results, el('p', 'Prototyp mit einer Auswahl aus wie-gehts-dir.ch. Keine vollständige Liste. Kontakt, Erreichbarkeit und Bedingungen bitte direkt beim Anbieter prüfen. Deine Suche wird nicht gespeichert oder übermittelt.', { class: 'offers-note' }));
  update();
}
