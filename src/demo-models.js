const history = Object.freeze([82, 91, 88, 102, 96, 112, 108, 118, 111, 115, 116, 112]);
const multipliers = Object.freeze({ quiet: 0.8, typical: 1, busy: 1.25 });

export function inventoryForecast(scenario, leadWeeks) {
  const multiplier = multipliers[scenario];
  if (
    !Object.hasOwn(multipliers, scenario) ||
    !Number.isInteger(leadWeeks) ||
    leadWeeks < 2 ||
    leadWeeks > 6
  ) {
    throw new RangeError('Unsupported demand scenario or lead time.');
  }

  const recent = history.slice(-4);
  const typical = recent.reduce((sum, units) => sum + units, 0) / recent.length;
  const central = Math.round(typical * multiplier);
  const onHand = 310;
  const reorder = Math.max(0, central * (leadWeeks + 1) - onHand);
  return {
    history,
    onHand,
    leadWeeks,
    central,
    low: Math.round(central * 0.8),
    high: Math.round(central * 1.2),
    reorder,
  };
}

const stopWords = new Set([
  'a',
  'an',
  'about',
  'and',
  'can',
  'do',
  'for',
  'i',
  'in',
  'is',
  'of',
  'on',
  'should',
  'the',
  'to',
  'we',
  'what',
  'when',
  'with',
]);

export function searchTerms(text) {
  const words = text.toLowerCase().match(/[a-z]+/gu) ?? [];
  return [
    ...new Set(
      words
        .filter((word) => word.length > 2 && !stopWords.has(word))
        .map((word) => (word.length > 4 ? word.replace(/ies$/u, 'y').replace(/s$/u, '') : word)),
    ),
  ];
}

export function rankPassages(passages, query) {
  const queryWords = searchTerms(query);
  return passages
    .map((passage) => {
      const text = new Set(searchTerms(passage.text));
      const heading = new Set(searchTerms(passage.title + ' ' + passage.reference));
      const score = queryWords.reduce(
        (total, word) => total + (text.has(word) ? 1 : 0) + (heading.has(word) ? 2 : 0),
        0,
      );
      return { passage, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ passage }) => passage);
}
