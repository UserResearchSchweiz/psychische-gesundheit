// Ausschliesslich Research-Demo, keine Originalauswertung oder diagnostischen Grenzwerte.
// Alter und Geschlecht beeinflussen die Empfehlung nicht.
export function getCheckResult(answers) {
  if (answers.length < 5 || !Array.from({ length: 5 }, (_, i) => answers[i]).every(value => Number.isInteger(value) && value >= 0 && value <= 4)) {
    throw new Error('Fünf vollständige Stimmungsantworten erforderlich.');
  }
  const frequentStrain = [0, 1, 3].filter(index => answers[index] <= 1).length;
  const rarePositive = [2, 4].filter(index => answers[index] >= 3).length;
  if (frequentStrain + rarePositive >= 3) return {
    id: 'support', title: 'Unterstützung kennenlernen',
    text: 'Du hast mehrfach häufige Belastungen oder seltene positive Gefühle angegeben. Entdecke Möglichkeiten, mit jemandem zu sprechen und Unterstützung zu finden.',
    bullets: ['Du kannst dich jemandem anvertrauen.', 'Beratungsangebote helfen dir, mögliche nächste Schritte zu besprechen.'],
    ctas: [{ label: 'Beratungsangebote finden', href: 'https://www.wie-gehts-dir.ch/adressen-und-angebote/ich-suche-unterstuetzung' }, { label: 'Ein Gespräch vorbereiten', href: 'https://www.wie-gehts-dir.ch/gespraechstipps' }]
  };
  if (frequentStrain + rarePositive > 0 || [0, 1, 3].some(index => answers[index] === 2)) return {
    id: 'conversation', title: 'Dir und deinen Gefühlen Raum geben',
    text: 'Du hast auch belastende Gefühle angegeben. Vielleicht möchtest du genauer hinschauen oder mit jemandem darüber sprechen.',
    bullets: ['Nimm wahr, was dich im Alltag beschäftigt.', 'Ein Gespräch kann helfen, Gedanken zu ordnen.'],
    ctas: [{ label: 'Gesprächstipps entdecken', href: 'https://www.wie-gehts-dir.ch/gespraechstipps' }, { label: 'Alltagsimpulse finden', href: 'https://www.wie-gehts-dir.ch/tipps' }]
  };
  return {
    id: 'everyday', title: 'Was dir guttut, weiter pflegen',
    text: 'Du hast eher selten belastende Gefühle angegeben. Entdecke Anregungen, wie du im Alltag für deine Psyche sorgen kannst.',
    bullets: ['Pflege Beziehungen und stärkende Gewohnheiten.', 'Bleib aufmerksam dafür, wie es dir geht.'],
    ctas: [{ label: 'Impulse für die Psyche entdecken', href: 'https://www.wie-gehts-dir.ch/impulse-fuer-die-psyche' }, { label: 'Tipps für den Alltag ansehen', href: 'https://www.wie-gehts-dir.ch/tipps' }]
  };
}
