import { steps } from './steps.js';
import { renderOffers } from './offers.js';
import { getCheckResult } from './check-result.js';

const campaignImpulses = [
  {
    slug: 'gespraech-suchen',
    title: 'Gespräch suchen',
    action: 'Frag heute eine vertraute Person, ob sie Zeit für ein Gespräch hat.',
    detail: 'Geteiltes Leid ist halbes Leid. Geteilte Freude ist doppelte Freude. Sich mitteilen zu können und dabei verstanden und ernst genommen zu werden, wirkt entlastend und stärkt uns. Gespräche über unser Befinden helfen, unsere Gefühle einzuordnen und damit umzugehen. Für ein gelingendes Gespräch solltest du dir genügend Zeit nehmen und versuchen, deinem Gegenüber die volle Aufmerksamkeit zu schenken.',
    questions: [
      'Wenn du dich freust oder es dir schlecht geht: Mit wem sprichst du darüber? Wer hört dir zu?',
      'Wann hast du zuletzt jemanden aus deinem Freundeskreis oder deiner Familie gefragt, wie es ihr/ihm wirklich geht?',
      'Welche Gedanken drehen sich bei dir schon lange im Kreis und binden deine Energie? Redest du mit jemandem darüber, oder frisst du es eher in dich hinein?',
      'Hast du dir heute schon Zeit genommen, um mit jemandem ein ehrliches, tiefgründiges Gespräch zu führen?'
    ]
  },
  {
    slug: 'beziehungen-pflegen',
    title: 'Beziehungen pflegen',
    action: 'Schreib jemandem, von dem du länger nichts gehört hast.',
    detail: 'Gute, wertschätzende Beziehungen führen zu Sicherheit, Bestätigung, Hilfe und Orientierung. Nicht umsonst heisst es, dass man gemeinsam stark ist. Mit Freundinnen und Freunden kannst du streiten und dich versöhnen. Intimes wird vertraulich behandelt. Sie dürfen kritisieren und lassen dich dennoch sein, wie du bist. Da Beziehungen stets gegenseitig sind, muss man sie pflegen. Auch sich in einer Gruppe freiwillig für eine Aufgabe einzusetzen stärkt Beziehungen und erhöht nachweislich das Wohlbefinden.',
    questions: [
      'Mit wem willst du freie Zeit verbringen, mit wem nicht? Wer tut dir gut?',
      'Lässt dir deine Lebensgestaltung Zeit für deine Freunde und Familie?',
      'Wann hast du dich zuletzt bei deinem besten Freund oder deiner besten Freundin gemeldet?',
      'Wann und wo hast du zuletzt jemand Nettes kennengelernt? Lässt sich das wiederholen?',
      'In welcher Gruppe fühlst du dich wohl und wertgeschätzt?',
      'Wie kannst du dich in deiner Gemeinschaft engagieren?'
    ],
    suggestions: [
      'Führe gemeinsame Rituale ein, triff dich z. B. immer am ersten Montag im Monat mit deinen Freundinnen zum Kegeln, geh alle 14 Tage mit einem Freund oder einer Freundin ins Kino.',
      'Greife zum Telefon und rufe jemanden an, den du länger nicht gesehen hast.',
      'Bleibe im Kontakt mit deinen Freundinnen und Freunden, deiner Familie, über Gruppenchats, -videos oder SMS und frage, wie es ihnen geht.',
      'Führe Tagebuch über nette Begegnungen.',
      'Sprich es aus, wenn du über jemanden etwas Nettes denkst.',
      'Finde neue Kontakte, z. B. indem du dich in einer Gemeinschaft einbringst oder ein neues Hobby ausprobierst.',
      'Schau dich um, wer in der Familie oder Nachbarschaft sich über deine Hilfe freuen würde.',
      'Melde dich als freiwillige Helferin/freiwilliger Helfer bei einem Ortsverein, dem Blutspendedienst, dem Fussballclub oder dem Schulfest. Die Gemeindeverwaltung / das Quartierzentrum kann dir Auskunft über die Vereine in deiner Umgebung geben. Angebote für Freiwilligenarbeit findest du auch bei benevol-jobs.ch.'
    ]
  },
  {
    slug: 'lebensstil-beachten',
    title: 'Lebensstil beachten',
    action: 'Mach heute in einer Pause einen kurzen Spaziergang.',
    detail: 'Die Gesundheit von Psyche und Körper ist auch vom Lebensstil abhängig. Körperliche Bewegung und Aktivität machen Spass und sind ein notwendiger Gegenpol zur Überreizung durch Überinformation, Arbeitsstress und ein gesteigertes Lebenstempo. Auch Entspannung ist wichtig: Bewusstes Ein- und Ausatmen oder kurze Entspannungsphasen im Alltag wirken positiv auf Körper und Psyche. Zu einem gesunden Lebensstil gehören auch ausreichend Schlaf, eine ausgewogene Ernährung und ein massvoller Umgang mit Alkohol und anderen Suchtmitteln.',
    questions: [
      'Gibt es in deinem Alltag regelmässige Bewegungszeiten?',
      'Wie bewegst du dich gerne? Schwimmen, Wandern, Laufen, Tanzen, Yoga, Gymnastik, Velofahren oder ...?',
      'Hast du dich heute schon 30 Minuten am Stück bewegt?',
      'Bei welchen Tätigkeiten kannst du am besten «abschalten»?',
      'Gibt es in deinem Alltag Freiraum für bewusste Entspannungszeiten?',
      'Welche Aktivitäten, z. B. Schreiben, Laufen oder Basteln, geben dir Kraft und Schwung'
    ],
    suggestions: [
      'Steige eine Station früher aus dem Tram, benutze die Treppe statt des Lifts.',
      'Geh spazieren oder führ den Hund der Nachbarn aus.',
      'Verabrede dich zum Fussball- oder Boule-Spielen.',
      'Tanze zu deiner Lieblingsmusik im Wohnzimmer, bis du ausser Atem bist.',
      'Steh bei der Arbeit mindestens einmal pro Stunde auf. Telefoniere im Stehen.',
      'Mach, was immer dir Spass macht, aber mach es regelmässig, am besten dreimal pro Woche während 30 Minuten.',
      'Lausche am Morgen bewusst dem Gesang der Vögel.',
      'Versetze dich in deiner Vorstellung an deinen Lieblingsort.',
      'Nimm dir Zeit für Atem- und Entspannungsübungen, z. B. ganz früh am Morgen.',
      'Probiere eine Entspannungstechnik aus – autogenes Training, Yoga, Meditation, Qi Gong – und bau sie in deinen Alltag ein.',
      'Plane eine Bootstour am Wochenende, einen Trip in die Berge, einen Lese-Nachmittag im Liegestuhl oder auf dem Sofa.'
    ]
  },
  {
    slug: 'neues-entdecken',
    title: 'Neues entdecken',
    action: 'Nimm dir zehn Minuten, um etwas Neues auszuprobieren, etwa eine kleine Zeichnung.',
    detail: 'Neues lernen oder sich kreativ betätigen, ist eine Entdeckungsreise, die dich aus dem Alltag herausführt und neue Horizonte eröffnet. Indem du etwas Neues ausprobierst, entwickelst du dich weiter und stärkst dein Selbstwertgefühl. Durch kreative Aktivitäten lassen sich Gefühle und Erlebnisse ausdrücken und verarbeiten und Spannungen abbauen. Wir lernen nicht nur mit dem Hirn, sondern mit all unseren Sinnen.',
    questions: [
      'Wo kannst du dich kreativ ausleben?',
      'Was kannst du besonders gut? (z. B. Kochen, Singen, Malen, Reparieren, Gärtnern, Schreinern, Nähen, Gestalten)',
      'Wann und wie oft nimmst du dir Zeit für kreatives Gestalten?',
      'Was willst du gerne können?',
      'Was sind deine Talente/Fähigkeiten? Welche möchtest du nutzen?',
      'Kannst du etwas, das du gerne jemandem beibringen würdest?'
    ],
    suggestions: [
      'Gestalte deinen Balkon oder deine Wohnung um, indem du ausmistest, dekorierst, Dinge neu anordnest oder etwas Neues baust.',
      'Baue ein Vogelhäuschen oder einen neuen Küchentisch.',
      'Schreibe dein Leben auf oder mach etwas aus deinen vielen Fotografien.',
      'Besuche einen Mal-, Töpfer- oder Näh-Kurs.',
      'Lernen heisst nicht immer, die Schulbank drücken. Probiere aus, welches Wissen Videos aus dem Internet vermitteln. Auch Lernfestivals sind hervorragende Anlässe, um Neues auszuprobieren. Sicher entdeckst du an dir ganz neue Talente!',
      'Lerne online Italienisch, Schwedisch oder Vogelstimmen erkennen.',
      'Entdecke aktuelle Ausstellungen in Museen und plane deinen Besuch.',
      'Lass dich von Kursprogrammen inspirieren: deine Schule, die Migros-Klubschule oder die Volkshochschule, Pro Senectute oder andere Anbieter liefern Ideen.'
    ],
    closing: 'Deiner Fantasie sind keine Grenzen gesetzt!'
  },
  {
    slug: 'selbstwert-erkennen',
    title: 'Selbstwert erkennen',
    action: 'Notiere heute Abend eine Sache, die dir gelungen ist.',
    detail: 'Kennst du jemanden, der sich selbst für perfekt hält und es auch ist? Wohl kaum. Gerade deine Unvollkommenheit macht dich einzigartig. Je besser es dir gelingt, dich selbst mit allen Ecken und Kanten zu akzeptieren, desto wohler fühlst du dich. Kennst du deine Ressourcen? Dann kannst du auch deine Schwächen besser verstehen und akzeptieren. In deinem ganzen Leben verbringst du mit niemandem mehr Zeit als mit dir selbst. Sei nachsichtig und wohlwollend mir dir selbst. Mit anderen bist du es auch.',
    questions: [
      'Wie tröstest du dich nach einem Rückschlag?',
      'In welchem Bereich bist du mit dir selbst zufrieden?',
      'Was macht dich zufrieden in deinen Beziehungen?',
      'Was macht dich zufrieden in deinem Beruf?',
      'Was ist dir heute gelungen, worüber du dich freuen kannst?',
      'Über welche Fehler von heute kannst du lachen?'
    ],
    suggestions: [
      'Klopfe dir bei Belastungen innerlich aufmunternd auf die Schulter oder lächle dich im Spiegel an. Das löst positive Gefühle aus.',
      'Konzentriere dich auf deinen vitalen Rhythmus (Ernährung, Bewegung, Atmung, Schlaf).',
      'Schreibe deine Gedanken auf: Was ist momentan gut für mich? Was nicht? Was kann ich selbst anpassen?',
      'Verzeih dir und deinem Gegenüber, wenn du häufiger gereizt reagierst.',
      'Tröste dich und deine Nächsten, wenn nicht alles wie gewohnt rund läuft.',
      'Setze dir Tagesziele, die du einhalten kannst.'
    ]
  },
  {
    slug: 'unterstuetzung-annehmen',
    title: 'Unterstützung annehmen',
    action: 'Bitte jemanden um Hilfe bei einer konkreten Aufgabe, die dich gerade belastet.',
    detail: 'Hilfe anzunehmen ist ein Zeichen von Stärke. Jeder steht irgendwo im Leben mal an. Familie und Freunde können eine wichtige Stütze sein. Manchmal fällt es jedoch leichter, mit Aussenstehenden zu reden. Wenn die Belastungen gross werden, ist es wichtig, dass du professionelle Hilfe suchst. Denn je länger eine psychische Belastung andauert, um so grösser ist die Gefahr, dass sie noch grösser oder zu einer Erkrankung wird.',
    questions: [
      'Nimmst du deinen eigenen Körper und seine Signale wahr und hörst du rechtzeitig auf sie?',
      'Vertraust du darauf, dass es Hilfe gibt, wenn du danach fragst?',
      'Was hält dich davon ab, um Unterstützung zu bitten? Befürchtest du, abgelehnt zu werden oder jemandem etwas schuldig zu sein?',
      'Kannst du akzeptieren, dass Menschen Aufgaben anders lösen, als du es tun würdest?'
    ],
    suggestions: [
      'Krisen haben wir alle. Rückschläge, Schocks oder Trauer brauchen Zeit, bis du sie emotional verarbeitet hast. Nimm dir diese Zeit, wenn du sie brauchst!',
      'Konzentrier dich auf das, was du jetzt gut kannst. Alles, was dir im Moment schwerfällt oder nicht so wichtig ist, kannst du delegieren und dafür um Hilfe zu bitten.',
      'Verschaffe dir Abstand: Du bist nicht für alles verantwortlich.',
      'Menschen, die dir nahestehen, möchten wissen, wie sie für dich da sein können. Versuche zu benennen, was dir helfen könnte, und frage in deinem Umfeld nach konkreter Unterstützung.',
      'Für andere da zu sein und sich gegenseitig zu unterstützen gibt Sinn im Leben und stärkt die Beziehung zu den Mitmenschen. Du weisst bestimmt aus eigener Erfahrung, dass dir Geben ein gutes Gefühl gibt.'
    ]
  }
];

// Flüchtiger Zustand: keine Cookies, kein Local Storage, keine Übermittlung.
const answers = new Map();
let activePromise = 0;
let checkPage = 0;
const checkAnswers = [];
const content = document.querySelector('#content');
const links = document.querySelector('#step-links');

function element(tag, text, attributes = {}) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  const externalReference = tag === 'a' && attributes.href && !attributes.href.startsWith('#');
  for (const [name, value] of Object.entries(attributes)) {
    if (externalReference && ['href', 'target', 'rel'].includes(name)) continue;
    node.setAttribute(name, value);
  }
  if (externalReference) {
    node.setAttribute('aria-disabled', 'true');
    node.setAttribute('title', 'Beispiel im Prototyp – ohne externe Verlinkung');
  }
  return node;
}

function button(label, onClick) {
  const node = element('button', label, { type: 'button' });
  node.addEventListener('click', onClick);
  return node;
}

function route(id) {
  window.location.hash = id;
}

function renderSelfcheck(step, content) {
    const panel = element('section', undefined, { class: 'selfcheck' });
    content.append(panel);
    function drawCheck(focus = false) {
      panel.replaceChildren();
      if (checkPage === step.questions.length) {
        const result = getCheckResult(checkAnswers);
        const title = element('h2', result.title, { tabindex: '-1' });
        panel.append(element('p', 'Deine nächsten Schritte · Prototyp', { class: 'check-progress' }), title, element('p', result.text));
        const list = element('ul');
        result.bullets.forEach(text => list.append(element('li', text)));
        const ctas = element('div', undefined, { class: 'check-ctas' });
        result.ctas.forEach(cta => ctas.append(element('button', cta.label, { type: 'button', 'aria-label': `${cta.label} (Beispiel ohne Funktion)` })));
        panel.append(list, ctas, element('p', 'Research-Demo: Diese Handlungsoptionen folgen einer vereinfachten Regel anhand deiner fünf Stimmungsantworten. Sie sind keine Originalauswertung und keine Diagnose. Alter und Geschlecht werden nicht ausgewertet. Deine Angaben bleiben nur bis zum Neuladen im Browser. Die Buttons sind Beispiele ohne Verlinkung.', { class: 'check-note' }));
        const actions = element('div', undefined, { class: 'check-actions' });
        actions.append(button('Zurück zu meinen Antworten', () => { checkPage--; drawCheck(true); }), button('Erneut ausfüllen', () => {
          checkAnswers.length = 0; checkPage = 0; drawCheck(true);
        }));
        panel.append(actions);
        if (focus) title.focus();
        return;
      }
      const progress = element('p', `Schritt ${checkPage + 1} von ${step.questions.length}`, { class: 'check-progress' });
      const meter = element('progress', undefined, { max: String(step.questions.length), value: String(checkPage + 1), 'aria-label': 'Fortschritt im Selbstcheck' });
      const question = step.questions[checkPage];
      const options = question.options || step.options;
      const prompt = element('h2', question.text, { tabindex: '-1' });
      panel.append(progress, meter, prompt);
      const form = element('form');
      const fieldset = element('fieldset', undefined, { class: 'check-options' });
      fieldset.style.setProperty('--option-count', String(options.length));
      fieldset.append(element('legend', question.text));
      const next = element('button', checkPage === step.questions.length - 1 ? 'Zu deinen nächsten Schritten' : 'Weiter', { type: 'submit' });
      next.disabled = checkAnswers[checkPage] === undefined;
      options.forEach((option, position) => {
        const label = element('label');
        const input = element('input', undefined, { type: 'radio', name: 'check-answer', value: String(position), required: '' });
        input.checked = checkAnswers[checkPage] === position;
        input.addEventListener('change', () => { checkAnswers[checkPage] = position; next.disabled = false; });
        label.append(input, element('span', option));
        fieldset.append(label);
      });
      const actions = element('div', undefined, { class: 'check-actions' });
      if (checkPage > 0) actions.append(button('Zurück', () => { checkPage--; drawCheck(true); }));
      actions.append(next);
      form.append(fieldset, actions);
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (checkAnswers[checkPage] === undefined) return;
        checkPage++; drawCheck(true);
      });
      panel.append(form);
      if (focus) prompt.focus();
    }
    drawCheck();

}

function render() {
  const id = window.location.hash.slice(1);
  const [stepId, variantId = 'a', cardId] = id.split('/');
  const found = steps.findIndex(step => step.id === stepId);
  const index = found >= 0 ? found : 0;
  const step = steps[index];
  if (found < 0 || (!['entry', 'website'].includes(step.type) && id !== step.id)) history.replaceState(null, '', `#${step.id}`);
  document.title = `${step.title} – Research-Prototyp`;
  links.replaceChildren(...steps.map((item, position) => {
    const li = element('li');
    const link = element('a', undefined, { href: `#${item.id}` });
    link.append(
      element('span', String(position), { class: 'step-number' }),
      element('span', item.title, { class: 'step-title' })
    );
    if (position === index) link.setAttribute('aria-current', 'step');
    li.append(link);
    return li;
  }));
  document.body.classList.remove('overlay-open');
  content.replaceChildren();
  content.classList.remove('compact-entry', 'uniform-entry', 'start-page', 'promises-page', 'qa-page', 'website-page');
  const browserBar = element('div', undefined, { class: 'browser-bar', 'aria-hidden': 'true' });
  for (let dot = 0; dot < 3; dot++) browserBar.append(element('span'));
  content.append(browserBar);
  if (step.id === 'willkommen') {
    content.classList.add('start-page');
    const title = element('h1', 'www.wie-gehts-dir.ch', { tabindex: '-1' });
    content.append(title);
    title.focus();
    return;
  }
  if (!['promises', 'entry', 'selfcheck', 'qa', 'website'].includes(step.type)) content.append(element('p', `Schritt ${index} von ${steps.length - 1}`));
  const heading = element('h1', step.title, { tabindex: '-1' });
  if (['promises', 'entry', 'selfcheck', 'qa', 'website'].includes(step.type)) heading.className = 'visually-hidden';
  content.append(heading);
  if (step.description) content.append(element('p', step.description));
  if (step.body) content.append(element('p', step.body));

  if (step.type === 'promises') {
    content.classList.add('promises-page');
    const controls = element('div', undefined, { class: 'promise-controls', role: 'group', 'aria-label': 'Nutzungsversprechen auswählen' });
    const preview = element('section', undefined, { class: 'promise-preview', 'aria-live': 'polite', 'aria-atomic': 'true' });
    const labels = step.variants.map((_, position) => String.fromCharCode(65 + position));
    const buttons = [...labels, 'Alle'].map((label, position) => {
      const control = button(label, () => {
        activePromise = position;
        updatePromise();
      });
      control.setAttribute('aria-controls', 'promise-preview');
      return control;
    });
    function updatePromise() {
      buttons.forEach((control, position) => control.setAttribute('aria-pressed', String(position === activePromise)));
      const showAll = activePromise === step.variants.length;
      preview.classList.toggle('promise-comparison', showAll);
      const variants = showAll ? step.variants : [step.variants[activePromise]];
      preview.replaceChildren(...variants.map((variant, position) => {
        const site = element('article', undefined, { class: 'promise-site' });
        if (showAll) site.append(element('p', labels[position], { class: 'comparison-label' }));
        const header = element('div', undefined, { class: 'wire-header', 'aria-hidden': 'true' });
        header.append(element('span', undefined, { class: 'wire-logo' }));
        const menu = element('div', undefined, { class: 'wire-menu' });
        for (let i = 0; i < 3; i++) menu.append(element('span'));
        header.append(menu);
        const hero = element('div', undefined, { class: 'promise-hero' });
        hero.append(element('h2', variant.title), element('p', variant.subtitle));
        const blocks = element('div', undefined, { class: 'wire-blocks', 'aria-hidden': 'true' });
        for (let i = 0; i < 3; i++) {
          const block = element('div');
          block.append(element('span'), element('span'));
          blocks.append(block);
        }
        site.append(header, hero, blocks);
        return site;
      }));
    }
    preview.id = 'promise-preview';
    controls.append(...buttons);
    content.append(controls, preview);
    updatePromise();
  }

  if (step.type === 'entry') {
    const variantKeys = step.variants.map((_, position) => String.fromCharCode(97 + position));
    const variantIndex = Math.max(0, variantKeys.indexOf(variantId));
    const variant = step.variants[variantIndex];
    if (variant.compact) content.classList.add('uniform-entry');
    const variantKey = variantKeys[variantIndex];
    const base = `${step.id}/${variantKey}`;
    const controls = element('div', undefined, { class: 'promise-controls', role: 'group', 'aria-label': 'Einstiegsvariante auswählen' });
    variantKeys.forEach((key, position) => {
      const control = button(key.toUpperCase(), () => route(`${step.id}/${key}`));
      control.setAttribute('aria-pressed', String(position === variantIndex));
      controls.append(control);
    });
    content.append(controls);
    const panel = element('section', undefined, { class: 'entry-panel' });
    const card = cardId && variant.cards.find(item => item.id === cardId);
    if (variant.groups && !card) panel.classList.add('grouped-entry');
    if ((variant.groups || variant.compact) && !card) content.classList.add('compact-entry');
    else content.classList.remove('compact-entry', 'uniform-entry');
    if (card) {
      panel.append(button('← Zurück zur Übersicht', () => route(base)));
      panel.append(element('h2', card.title), element('p', card.detail));
      const list = element('ul', undefined, { class: 'entry-options' });
      card.items.forEach(text => list.append(element('li', text)));
      panel.append(list);
    } else {
      panel.append(element('h2', variant.title));
      if (variant.subtitle) panel.append(element('p', variant.subtitle));
      const groups = variant.groups || [{ id: null }];
      groups.forEach(group => {
        const section = element('section', undefined, { class: 'entry-group' });
        if (group.title) section.append(element('h3', group.title));
        const grid = element('div', undefined, { class: 'entry-grid' });
        variant.cards.filter(item => !group.id || item.group === group.id).forEach(item => {
          const link = element('a', undefined, { class: 'entry-card', href: item.href ?? `#${base}/${item.id}` });
          link.append(element(group.title ? 'h4' : 'h3', item.label ?? item.title));
          if (item.text) link.append(element('p', item.text));
          link.append(element('span', '→', { class: 'entry-card-action', 'aria-hidden': 'true' }));
          grid.append(link);
        });
        section.append(grid);
        panel.append(section);
      });
    }
    content.append(panel);
  }

  if (step.type === 'selfcheck') {
    heading.classList.remove('visually-hidden');
    renderSelfcheck(step, content);
  }

  const status = element('p', '', { role: 'status' });
  function select(value) {
    answers.set(step.id, value);
    status.textContent = `Ausgewählt: ${value.label}`;
  }

  if (step.type === 'qa') {
    content.classList.add('qa-page');
    heading.classList.remove('visually-hidden');
    heading.textContent = 'Eine Frage. Ein neuer Impuls.';
    const grid = element('div', undefined, { class: 'qa-grid' });
    const layer = element('div', undefined, { class: 'qa-overlay-layer', hidden: '' });
    const overlay = element('dialog', undefined, { class: 'qa-overlay', 'aria-labelledby': 'qa-overlay-title', 'aria-modal': 'true' });
    let opener;
    function closeOverlay() {
      overlay.close();
      layer.hidden = true;
      [...content.children].forEach(node => { if (node !== layer) node.inert = false; });
      opener?.focus();
    }
    const close = button('Schliessen ×', closeOverlay);
    close.className = 'qa-close';
    const body = element('article', undefined, { class: 'qa-overlay-body' });
    overlay.append(close, body);
    layer.append(overlay);
    layer.addEventListener('click', event => { if (event.target === layer) closeOverlay(); });
    overlay.addEventListener('keydown', event => {
      if (event.key === 'Escape') { event.preventDefault(); closeOverlay(); }
      if (event.key === 'Tab') { event.preventDefault(); close.focus(); }
    });
    step.cards.forEach((card, index) => {
      const tile = button('', () => {
        overlay.className = `qa-overlay qa-color-${index % 6}`;
        body.replaceChildren(
          element('p', card.category, { class: 'qa-category' }),
          element('span', card.symbol, { class: 'qa-symbol', 'aria-hidden': 'true' }),
          element('h2', card.question, { id: 'qa-overlay-title' }),
          ...card.paragraphs.map(text => element('p', text))
        );
        opener = tile;
        layer.hidden = false;
        [...content.children].forEach(node => { if (node !== layer) node.inert = true; });
        overlay.show();
        close.focus({ preventScroll: true });
      });
      tile.className = `qa-card qa-color-${index % 6}`;
      tile.setAttribute('aria-haspopup', 'dialog');
      tile.append(
        element('span', card.category, { class: 'qa-category' }),
        element('span', card.symbol, { class: 'qa-symbol', 'aria-hidden': 'true' }),
        element('span', card.question, { class: 'qa-question' })
      );
      grid.append(tile);
    });
    content.append(layer);
    content.append(grid);
  }

  if (step.type === 'website') {
    content.classList.add('website-page');
    const page = element('div', undefined, { class: 'website-home' });
    const siteHeader = element('header', undefined, { class: 'website-header' });
    const brand = element('a', undefined, { href: '#konzept', 'aria-label': 'Wie geht’s dir? Startseite' });
    brand.append(element('img', undefined, { src: './public/images/wie-gehts-dir-logo.svg', alt: 'Wie geht’s dir?', class: 'website-logo' }));
    const menu = element('details', undefined, { class: 'website-menu' });
    menu.append(element('summary', 'Menü ☰'));
    const menuNav = element('nav', undefined, { 'aria-label': 'Website-Navigation', class: 'website-menu-panel' });
    const menuGroups = [
      { title: 'Für mich', links: [
        ['Meine Psyche stärken', '#konzept/gesund', '6 Impulse · Tipps für den Alltag · Wie-geht’s-dir-App'],
        ['Verstehen, wie es mir geht', '#konzept/verstehen', 'Gefühle und Belastungen · Emotionen ABC'],
        ['Selbstcheck', '#konzept/selbstcheck'],
        ['Unterstützung finden', '#konzept/hilfe', 'Adressen und Angebote · Orientierung für nächste Schritte']
      ] },
      { title: 'Für jemanden', links: [
        ['Verstehen, was los ist', '#konzept/verstehen', 'Veränderungen wahrnehmen · Belastungen verstehen'],
        ['Ein Gespräch führen', '#konzept/gespraeche', 'Gesprächstipps · Gesprächseinstiege · Bänkli für Gespräche'],
        ['Unterstützen und Grenzen erkennen', '#konzept/begleiten', 'Für andere da sein · Eigene Entlastung · Weiterführende Hilfe']
      ] },
      { title: 'Für meine Arbeit', links: [
        ['Psychische Gesundheit fördern', '#konzept/institutionen', 'Schule · Jugendarbeit · Arbeitswelt · Gemeinden'],
        ['Material finden und einsetzen', '#konzept/institutionen', 'Toolkits für Schulen und Arbeitgebende · Unterrichtsmaterial · Broschüren und Kampagnenmaterial · Impulse in vielen Sprachen'],
        ['Angebote und Fachinputs finden', '#konzept/angebote', 'Schulungen · Beratung · Unterstützungsangebote']
      ] },
      { title: 'Mehr zur Kampagne', links: [
        ['Warum diese Kampagne', 'https://www.wie-gehts-dir.ch/warum-diese-kampagne'],
        ['Trägerschaft', 'https://www.wie-gehts-dir.ch/traegerschaft'],
        ['Aktuelles', 'https://www.wie-gehts-dir.ch/aktuelles'],
        ['Kontakt', 'https://www.wie-gehts-dir.ch/kontakt'],
        ['Newsletter', 'https://www.wie-gehts-dir.ch/newsletter']
      ] }
    ];
    // Bestehende Angebote bleiben unter der neuen rollenbezogenen Struktur auffindbar.
    const originalOffers = {
      'Meine Psyche stärken': [
        ['Impulse für die Psyche', '#konzept/impulse'],
        ['Tipps für den Alltag', '/tipps'],
        ['App', '/wie-gehts-dir-app']
      ],
      'Verstehen, wie es mir geht': [['Emotionen ABC', '/emotionen-abc']],
      'Unterstützung finden': [['Adressen & Angebote', '/adressen-und-angebote/ich-suche-unterstuetzung']],
      'Verstehen, was los ist': [['Emotionen ABC', '/emotionen-abc']],
      'Ein Gespräch führen': [
        ['Gesprächstipps', '/gespraechstipps'],
        ['Bänkli für Gespräche', '/baenkli']
      ],
      'Unterstützen und Grenzen erkennen': [['Adressen & Angebote', '/adressen-und-angebote/ich-suche-unterstuetzung']],
      'Psychische Gesundheit fördern': [
        ['Toolkit für die Schule', '/toolkit-fuer-die-schule'],
        ['Toolkit für Arbeitgebende', '/toolkit-fuer-arbeitgebende']
      ],
      'Material finden und einsetzen': [
        ['Unterrichtsmaterial', '/unterrichtsmaterial'],
        ['Broschüren & Kampagnenmaterial', '/downloads-broschueren/broschueren'],
        ['Impulse in vielen Sprachen', '/in-vielen-sprachen']
      ],
      'Angebote und Fachinputs finden': [['Adressen & Angebote', '/adressen-und-angebote/ich-suche-unterstuetzung']]
    };
    const menuOverview = element('div', undefined, { class: 'website-menu-overview' });
    const menuLevel = element('div', undefined, { class: 'website-menu-level', hidden: '' });
    function showMenuOverview() {
      menuLevel.hidden = true;
      menuOverview.hidden = false;
    }
    menuGroups.forEach(group => {
      const section = element('section');
      section.append(element('h2', group.title));
      group.links.forEach(([label, href]) => {
        const item = element('div', undefined, { class: 'website-menu-item' });
        const offers = originalOffers[label];
        if (offers) {
          const openLevel = button(label, () => {
            const back = button('← Zurück', () => {
              showMenuOverview();
              openLevel.focus();
            });
            back.className = 'website-menu-back';
            const list = element('ul');
            const overview = element('li');
            overview.append(element('a', 'Überblick', { href }));
            list.append(overview);
            offers.forEach(([offer, path]) => {
              const entry = element('li');
              const link = path.startsWith('#')
                ? element('a', offer, { href: path })
                : element('a', offer, { href: `https://www.wie-gehts-dir.ch${path}`, target: '_blank', rel: 'noopener noreferrer' });
              link.addEventListener('click', () => {
                if (window.location.hash === path) render();
              });
              entry.append(link);
              list.append(entry);
            });
            menuLevel.replaceChildren(back, element('h2', label), list);
            menuOverview.hidden = true;
            menuLevel.hidden = false;
            menuNav.scrollTop = 0;
            back.focus();
          });
          openLevel.className = 'website-menu-next';
          item.append(openLevel);
        } else {
          const link = element('a', label, { href });
          if (href.startsWith('https://')) {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
          }
          item.append(link);
        }
        section.append(item);
      });
      menuOverview.append(section);
    });
    const menuClose = button('Schliessen ×', () => { menu.open = false; menu.querySelector('summary').focus(); });
    menuClose.className = 'website-menu-close';
    menuNav.append(menuClose, menuOverview, menuLevel);
    menu.append(menuNav);
    const shade = element('div', undefined, { class: 'website-menu-shade', 'aria-hidden': 'true', hidden: '' });
    shade.addEventListener('click', () => { menu.open = false; menu.querySelector('summary').focus(); });
    menu.addEventListener('toggle', () => {
      if (!menu.open) showMenuOverview();
      shade.hidden = !menu.open;
      page.classList.toggle('website-menu-open', menu.open);
      brand.inert = menu.open;
      [...page.children].forEach(node => {
        if (node !== siteHeader && node !== shade) node.inert = menu.open;
      });
    });
    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape') { menu.open = false; menu.querySelector('summary').focus(); }
    });
    siteHeader.append(brand, menu);
    // Website-Unterseiten behalten Schritt 5 und den simulierten Browserrahmen.
    const subpage = id.split('/')[1] || step.defaultPage;
    const topics = steps.find(item => item.type === 'entry').variants[2].cards;
    const topic = topics.find(item => item.id === subpage);
    const impulseSlug = subpage === 'impulse' ? cardId : undefined;
    if (impulseSlug) {
      const impulse = campaignImpulses.find(item => item.slug === impulseSlug);
      const sub = element('section', undefined, { class: 'website-subpage' });
      const title = element('h2', impulse?.title ?? 'Impuls nicht gefunden', { tabindex: '-1' });
      sub.append(element('a', 'Zurück zu den Impulsen', { href: '#konzept/impulse', class: 'website-back' }), title);
      if (impulse) {
        sub.append(element('p', impulse.detail));
        if (impulse.questions) {
          const list = element('ul');
          impulse.questions.forEach(question => list.append(element('li', question)));
          sub.append(element('p', 'Wie steht es um dich?'), list);
          if (impulse.suggestions) {
            const suggestions = element('ul');
            impulse.suggestions.forEach(text => suggestions.append(element('li', text)));
            sub.append(element('p', 'Einige Anregungen:'), suggestions);
          }
          if (impulse.slug === 'gespraech-suchen') {
            const tips = element('p', 'Viele Anregungen findest du in unseren ');
            tips.append(element('a', 'Gesprächstipps', { href: '#konzept/gespraeche' }), document.createTextNode('.'));
            sub.append(tips);
          }
          if (impulse.slug === 'selbstwert-erkennen') {
            const resources = element('p', 'Finde mehr heraus über das Zusammenspiel von ');
            resources.append(element('a', 'Ressourcen und Belastungen', { href: '#konzept/verstehen' }), document.createTextNode('.'));
            sub.append(resources);
          }
          if (impulse.closing) sub.append(element('p', impulse.closing));
          if (impulse.slug === 'unterstuetzung-annehmen') {
            const offers = element('p', 'Falls es dir nicht gut geht und du ein offenes Ohr oder Hilfe suchst, findest du hier ');
            offers.append(element('a', 'Adressen und Angebote', { href: '#konzept/angebote' }), document.createTextNode('.'));
            sub.append(offers);
          }
          const overview = element('p', 'Zu allen ');
          overview.append(element('a', '6 Impulsen für die psychische Gesundheit', { href: '#konzept/impulse' }), document.createTextNode('.'));
          sub.append(overview);
        } else {
          sub.append(element('h3', 'Das kannst du heute ausprobieren'), element('p', impulse.action));
        }
      }
      page.append(siteHeader, sub, shade);
      content.append(page);
      document.title = `${title.textContent} – Website-Prototyp`;
      title.focus();
      return;
    }
    if (subpage && subpage !== 'impulse') {
      if (subpage === 'ki-coach') page.classList.add('website-coach-page');
      const colorIndex = subpage === 'angebote' ? 3 : Math.max(0, topics.indexOf(topic)) % 6;
      const colorClass = `qa-color-${colorIndex}`;
      siteHeader.classList.add(colorClass, 'website-subpage-header');
      const sub = element('section', undefined, { class: `website-subpage ${colorClass}` });
      sub.append(element('a', 'Zurück', { href: '#konzept', class: 'website-back' }));
      const subTitle = subpage === 'selbstcheck' ? 'Selbstcheck' : subpage === 'ki-coach' ? 'Chatte mit KI-Coach' : subpage === 'angebote' ? 'Adressen und Angebote' : topic?.title || 'Seite nicht gefunden';
      const title = element('h2', subTitle, { tabindex: '-1' });
      sub.append(title);
      document.title = `${subTitle} – Website-Prototyp`;
      if (subpage === 'selbstcheck') {
        renderSelfcheck(steps.find(item => item.type === 'selfcheck'), sub);
      } else if (subpage === 'angebote') {
        renderOffers(sub);
      } else if (subpage === 'ki-coach') {
        const chat = element('section', undefined, { class: 'coach-chat', 'aria-label': 'Beispielgespräch mit KI-Coach' });
        const chatHeader = element('div', undefined, { class: 'coach-chat-header' });
        chatHeader.append(element('span', '✦', { class: 'coach-avatar', 'aria-hidden': 'true' }), element('strong', 'KI-Coach'), element('span', 'Demo · Beispielgespräch', { class: 'coach-demo' }));
        const messages = element('ol', undefined, { class: 'coach-messages' });
        [
          ['coach', 'Hallo! Was beschäftigt dich gerade? Wir können gemeinsam einen kleinen nächsten Schritt für deinen Alltag überlegen.'],
          ['user', 'Mein Alltag ist gerade ziemlich voll. Ich möchte zwischendurch besser abschalten.'],
          ['coach', 'Was hat dir bisher geholfen, eine Pause zu finden – zum Beispiel kurz nach draussen gehen oder jemandem erzählen, was dich beschäftigt?']
        ].forEach(([role, text]) => {
          const message = element('li', undefined, { class: `coach-message coach-message-${role}` });
          message.append(element('span', role === 'coach' ? 'KI-Coach' : 'Du', { class: 'coach-message-label' }), element('p', text));
          messages.append(message);
        });
        const composer = element('div', undefined, { class: 'coach-composer' });
        const input = element('input', undefined, { type: 'text', placeholder: 'Deine Nachricht …', 'aria-label': 'Nachricht (Demo, ohne Versand)', 'aria-describedby': 'coach-demo-note', autocomplete: 'off' });
        const send = element('button', '↑', { type: 'button', disabled: '', 'aria-label': 'Senden in dieser Demo nicht verfügbar' });
        composer.append(input, send);
        chat.append(chatHeader, messages, composer, element('p', 'Vorgefertigtes Beispiel, keine aktive KI. Deine Eingabe wird nicht gesendet oder gespeichert.', { id: 'coach-demo-note', class: 'coach-demo-note' }));
        sub.append(chat);
      } else {
        const text = subpage === 'ki-coach'
          ? 'Hier könnte dich ein KI-Coach dabei unterstützen, deine Gedanken zu sortieren und passende Inhalte zu entdecken. Diese Seite zeigt nur das Konzept; es gibt keinen aktiven Chat.'
          : subpage === 'angebote'
          ? 'Finde einen Einstieg zu Beratung und Unterstützung – für dich oder für jemanden, den du begleitest.'
          : topic ? 'Entdecke erste Anregungen und mögliche nächste Schritte zu diesem Thema.' : 'Diese Unterseite ist im Prototyp noch nicht vorhanden.';
        sub.append(element('p', text));
        const points = subpage === 'ki-coach' ? ['Fragen zur psychischen Gesundheit stellen', 'Gedanken und Bedürfnisse reflektieren', 'Passende Informationen und Angebote entdecken']
          : subpage === 'angebote' ? ['Persönliche Beratung vor Ort kennenlernen', 'Online-Angebote entdecken', 'Auch als Angehörige Unterstützung suchen'] : topic?.items || [];
        const list = element('ul');
        if (subpage === 'gesund') {
          const impulses = element('section', undefined, { 'aria-labelledby': 'website-impulses-title' });
          impulses.append(element('h3', 'Entdecke 6 Impulse', { id: 'website-impulses-title' }));
          sub.append(impulses);
        }
        points.filter(item => subpage !== 'gesund' || item !== 'Stärkende Gewohnheiten entdecken')
          .forEach(item => list.append(element('li', item)));
        sub.append(list);
        const related = element('div', undefined, { class: 'website-related' });
        related.append(element('a', 'Fragen und Antworten entdecken', { href: '#tree-testing' }), element('a', 'Zum Selbstcheck', { href: '#konzept/selbstcheck' }));
        if (subpage !== 'angebote') related.append(element('a', 'Adressen und Angebote', { href: '#konzept/angebote' }));
        else related.append(element('a', 'Anlaufstellen auf wie-gehts-dir.ch ansehen ↗', { href: 'https://www.wie-gehts-dir.ch/adressen-und-angebote/ich-suche-unterstuetzung', target: '_blank', rel: 'noopener noreferrer' }));
        sub.append(related);
      }
      page.append(siteHeader, sub, shade);
      content.append(page);
      title.focus();
      return;
    }

    const hero = element('section', undefined, { class: 'website-hero', 'aria-labelledby': 'website-hero-title' });
    const image = element('img', undefined, { src: './public/images/sujet-spiegel.png', alt: 'Herzförmiger Spiegel vor einem roten Stern', class: 'website-hero-image', width: '340', height: '340' });
    const heroText = element('div');
    const promise = steps.find(item => item.type === 'promises').variants[0];
    const heroActions = element('div', undefined, { class: 'website-hero-actions' });
    const coachNote = element('p', 'Der KI-Coach ist in diesem Prototyp noch nicht verfügbar.', { class: 'website-coach-note', role: 'status', hidden: '' });
    const coach = button('', () => route('konzept/ki-coach'));
    coach.className = 'website-cta website-coach';
    coach.append(element('span', '✦', { 'aria-hidden': 'true', class: 'website-ai-icon' }), document.createTextNode('Chatte mit KI-Coach'));
    heroActions.append(element('a', 'Zum Selbstcheck →', { href: '#konzept/selbstcheck', class: 'website-cta' }), coach);
    heroText.append(element('h2', promise.title, { id: 'website-hero-title' }), element('p', promise.subtitle), heroActions, coachNote);
    hero.append(image, heroText);
    const situations = element('section', undefined, { class: 'website-situations', 'aria-labelledby': 'website-situations-title' });
    situations.append(element('h2', 'Was möchtest du für die psychische Gesundheit tun?', { id: 'website-situations-title' }));
    const cards = element('div', undefined, { class: 'website-card-grid' });
    steps.find(item => item.type === 'entry').variants[2].cards.forEach((card, index) => {
      const link = element('a', undefined, { href: `#konzept/${card.id === 'hilfe' ? 'angebote' : card.id}`, class: `website-topic qa-color-${index % 6}` });
      link.append(element('h3', card.id === 'hilfe' ? 'Ich suche Hilfe und Unterstützung in meiner Gegend' : card.title), element('span', '↗', { 'aria-hidden': 'true' }));
      cards.append(link);
    });
    situations.append(cards);
    const offers = element('section', undefined, { class: 'website-offers', 'aria-labelledby': 'website-offers-title' });
    offers.append(element('img', undefined, { src: './public/images/sujet-beziehungen.png', alt: 'Zwei Tassen vor einem gelben Herz', loading: 'lazy', width: '280', height: '280' }));
    const offersText = element('div');
    offersText.append(element('h2', 'Adressen und Angebote', { id: 'website-offers-title' }), element('p', 'Du möchtest mit jemandem sprechen oder suchst Unterstützung? Entdecke passende Anlaufstellen und Angebote – für dich oder für jemanden in deinem Umfeld.'), element('a', 'Unterstützung finden →', { href: '#konzept/angebote', class: 'website-cta' }));
    offers.append(offersText);
    const impulses = element('section', undefined, { class: 'website-impulses', 'aria-labelledby': 'website-home-impulses-title' });
    const impulseTitle = element('h2', 'Entdecke 6 Impulse', { id: 'website-home-impulses-title', tabindex: '-1' });
    impulses.append(impulseTitle);
    const impulseGrid = element('div', undefined, { class: 'website-impulse-grid' });
    campaignImpulses.forEach(({ title, action, slug }) => {
      const impulse = element('a', undefined, { class: 'website-impulse', href: `#konzept/impulse/${slug}` });
      impulse.append(
        element('span', undefined, { class: 'website-impulse-icon', 'aria-hidden': 'true' }),
        element('h3', title),
        element('p', action)
      );
      impulseGrid.append(impulse);
    });
    impulses.append(impulseGrid);
    const news = element('section', undefined, { class: 'website-news', 'aria-labelledby': 'website-news-title' });
    const newsHeader = element('div', undefined, { class: 'website-section-heading' });
    newsHeader.append(element('h2', 'Aktuelles', { id: 'website-news-title' }), element('a', 'Alle Beiträge →', { href: 'https://www.wie-gehts-dir.ch/aktuelles', target: '_blank', rel: 'noopener noreferrer' }));
    const newsGrid = element('div', undefined, { class: 'website-news-grid' });
    [
      { tag: 'Kantonale Aktionen', title: 'Aktionstage für psychische Gesundheit 2026', text: 'Einblicke in die kantonalen Aktionen rund um den Tag der psychischen Gesundheit.', href: 'https://www.wie-gehts-dir.ch/aktuelles/kantonale-aktionstage-2026', image: './public/images/aktuelles-aktionstage.jpg' },
      { tag: 'Pro Mente Sana', title: 'Psychische Gesundheit kennenlernen', text: 'Mehr über den Tag der offenen Tür und die Arbeit von Pro Mente Sana erfahren.', href: 'https://www.wie-gehts-dir.ch/aktuelles/tag-der-psychischen-gesundheit-lernen-sie-pro-mente-sana-kennen', image: './public/images/aktuelles-pro-mente-sana.jpg' }
    ].forEach(item => {
      const article = element('article', undefined, { class: 'website-news-card' });
      const link = element('a', undefined, { href: item.href, target: '_blank', rel: 'noopener noreferrer' });
      link.append(element('img', undefined, { src: item.image, alt: '', loading: 'lazy', width: '180', height: '180' }), element('span', item.tag, { class: 'website-news-tag' }), element('h3', item.title), element('p', item.text), element('span', 'Mehr erfahren →'));
      article.append(link);
      newsGrid.append(article);
    });
    news.append(newsHeader, newsGrid);
    const footer = element('footer', undefined, { class: 'website-footer' });
    footer.append(element('p', 'Wie geht’s dir? · Psychische Gesundheit stärken'), element('a', 'Fragen und Antworten entdecken →', { href: '#tree-testing' }));
    page.append(siteHeader, hero, situations, offers, impulses, news, footer, shade);
    content.append(page);
    if (subpage === 'impulse') {
      impulseTitle.focus({ preventScroll: true });
      impulseTitle.scrollIntoView();
      return;
    }
  }

  if (step.type === 'choice') {
    const fieldset = element('fieldset');
    fieldset.append(element('legend', 'Bitte eine Option auswählen'));
    for (const option of step.options) {
      const label = element('label');
      const input = element('input', undefined, {
        type: 'radio', name: step.id, value: option.id
      });
      input.checked = answers.get(step.id)?.id === option.id;
      input.addEventListener('change', () => select(option));
      label.append(input, document.createTextNode(` ${option.label}`));
      fieldset.append(label);
    }
    content.append(fieldset);
  }

  if (step.type === 'tree') {
    const tree = element('div');
    function branch(nodes, parent = []) {
      const list = element('ul');
      for (const node of nodes) {
        const li = element('li');
        const path = [...parent, node.label];
        if (node.children) {
          const details = element('details');
          details.append(element('summary', node.label), branch(node.children, path));
          li.append(details);
        } else {
          li.append(button(node.label, () => select({ id: node.id, label: path.join(' → ') })));
        }
        list.append(li);
      }
      return list;
    }
    tree.append(branch(step.tree));
    content.append(tree);
  }
  if (answers.has(step.id)) status.textContent = `Ausgewählt: ${answers.get(step.id).label}`;
  content.append(status);

  const navigation = element('nav', undefined, { 'aria-label': 'Schrittnavigation' });
  if (index > 0) navigation.append(button('Zurück', () => route(steps[index - 1].id)));
  if (index < steps.length - 1) navigation.append(button('Weiter', () => route(steps[index + 1].id)));
  if (step.type === 'complete') navigation.append(button('Neu starten', () => {
    answers.clear();
    activePromise = 0;
    checkPage = 0;
    checkAnswers.length = 0;
    route(steps[0].id);
  }));
  if (!['promises', 'entry', 'selfcheck', 'qa', 'website'].includes(step.type)) content.append(navigation);
  heading.focus();
}

window.addEventListener('hashchange', render);
render();
