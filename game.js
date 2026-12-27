const levels = {
  0:   { sv: 'Miss',        en: 'Miss',          symbol: '⬛' },
  10:  { sv: 'Stjärnstoft', en: 'Stardust',      symbol: '⬜' },
  15:  { sv: 'Stjärnfall',  en: 'Shooting Star', symbol: '🟧' },
  30:  { sv: 'Asteroid',    en: 'Asteroid',      symbol: '🟦' },
  60:  { sv: 'Komet',       en: 'Comet',         symbol: '🟥' },
  85:  { sv: 'Pulsar',      en: 'Pulsar',        symbol: '🟪' },
  100: { sv: 'Supernova',   en: 'Supernova',     symbol: '🟨' },
};

export function level(points, lang = 'sv') {
  return levels[points][lang === 'en' ? 'en' : 'sv'];
}

export function grade(total, lang = 'sv') {
  if (total <= 150) return level(10, lang);
  if (total <= 250) return level(30, lang);
  if (total <= 350) return level(60, lang);
  if (total < 450) return level(85, lang);
  return level(100, lang);
}

export function gameName(lang) {
  return lang === 'en' ? 'Spaceship' : 'Rymdfärd';
}

export function shareText(mode, pointsArray, lang = 'sv') {
  const score = pointsArray.reduce((sum, points) => sum + points, 0);
  const row = pointsArray.map(points => levels[points].symbol).join('');
  const unit = lang === 'en' ? 'points' : 'poäng';
  return `${gameName(lang)} · ${mode}\n${score}/700 ${unit}\n${row}`;
}

function clean(text) {
  return text.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
}

function fold(text) {
  return text.normalize('NFD').replace(/\p{M}/gu, '');
}

// Edit distance with a single operation for swapping two adjacent letters.
function distance(a, b) {
  let previous;
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      const replace = a[i - 1] === b[j - 1] ? 0 : 1;
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + replace);
      if (i > 1 && j > 1 && a[i - 2] === b[j - 1] && a[i - 1] === b[j - 2]) {
        next[j] = Math.min(next[j], previous[j - 2] + 1);
      }
    }
    previous = row;
    row = next;
  }
  return row[b.length];
}

export function matchAnswer(question, input, suggestionsEnabled = true) {
  const key = clean(input);
  const miss = { kind: 'miss', answer: null };
  if (!key) return miss;

  const plain = fold(key);
  const candidates = [];
  let unaccented;
  for (const answer of question.answers) {
    for (const name of [answer.name, ...(answer.aliases ?? [])]) {
      const spelling = clean(name);
      if (spelling === key) return { kind: 'exact', answer };
      const simplified = fold(spelling);
      if (simplified === plain) unaccented ??= answer;
      candidates.push({ answer, simplified });
    }
  }
  if (unaccented) return { kind: 'exact', answer: unaccented };
  if (!suggestionsEnabled) return miss;

  const suggested = question.answers.find(answer =>
    answer.suggestions?.some(name => fold(clean(name)) === plain)
  );
  if (suggested) return { kind: 'suggestion', answer: suggested };

  // Keep short words strict. Longer answers allow up to three edits.
  let maxEdits = Math.min(3, Math.floor(plain.length / 4));
  let closest;
  for (const { answer, simplified } of candidates) {
    if (maxEdits === 0) break;
    if (Math.abs(plain.length - simplified.length) > maxEdits) continue;
    const edits = distance(plain, simplified);
    if (edits <= maxEdits) {
      closest = answer;
      maxEdits = edits - 1;
    }
  }
  return closest ? { kind: 'suggestion', answer: closest } : miss;
}

export const markers = [
  { km: 2, name: 'Molngränsen', text: 'Starttornet försvinner bland molnen.' },
  { km: 10, name: 'Trafikflyg', text: 'Ett flygplan ritar ett vitt streck över himlen.' },
  { km: 20, name: 'Stratosfären', text: 'Ovanför molnen mörknar det blå.' },
  { km: 33.2, name: 'Väderballong', text: 'En liten mätsond dinglar under ballongen.' },
  { km: 50, name: 'Mesosfären', text: 'Här börjar nästa lager av atmosfären.' },
  { km: 70, name: 'Meteorspår', text: 'Ett ljusstreck glöder till och slocknar.' },
  { km: 82, name: 'Nattlysande moln', text: 'Solen lyser ännu på tunna slöjor av is.' },
  { km: 100, name: 'Kármán-linjen', text: 'Du passerar gränsen till rymden!' },
  { km: 140, name: 'Norrsken', text: 'Ett band av ljus vecklar ut sig över jordens pol.' },
  { km: 180, name: 'Låg omloppsbana', text: 'Här går några av de lägsta satellitbanorna.' },
  { km: 200, name: 'Jordens nattsida', text: 'Städerna lyser som stjärnor under dig.' },
  { km: 260, name: 'Forskningssatellit', text: 'Två solpaneler fälls ut som vingar.' },
  { km: 300, name: 'Gryningslinjen', text: 'En smal solrand följer jordens krökning.' },
  { km: 380, name: 'Lastkapsel', text: 'En leverans är på väg till rymdstationen.' },
  { km: 400, name: 'Internationella rymdstationen (ISS)', text: 'Stationens långa solpaneler glänser i solen.' },
  { km: 450, name: 'Polarbana', text: 'En satellit korsar din kurs på väg mot nordpolen.' },
  { km: 483, name: 'Rymdteleskopet Hubble', text: 'Hubble har blicken riktad mot en fjärran galax.' },
  { km: 550, name: 'Satellittåg', text: 'En rad ljuspunkter rör sig i samma takt.' },
  { km: 600, name: 'Signal från geostationär bana', text: 'En satellit högt över ekvatorn svarar.' },
  { km: 650, name: 'Månen i sikte', text: 'Månskäran stiger över jordens kant.' },
  { km: 700, name: 'Mot djuprymden', text: 'Perfekt färd! Djuprymden breder ut sig framför dig.' },
];

const englishMarkers = {
  2: { name: 'Cloud base', text: 'The launch tower disappears into the clouds.' },
  10: { name: 'Airliner', text: 'A jet leaves a white trail across the sky.' },
  20: { name: 'Stratosphere', text: 'Above the clouds, the sky turns a deeper blue.' },
  33.2: { name: 'Weather balloon', text: 'A small probe dangles beneath the balloon.' },
  50: { name: 'Mesosphere', text: 'The next layer of the atmosphere begins here.' },
  70: { name: 'Meteor trail', text: 'A streak of light flares up and fades away.' },
  82: { name: 'Noctilucent clouds', text: 'Sunlight still catches these thin veils of ice.' },
  100: { name: 'Kármán line', text: 'You’ve crossed the boundary into space!' },
  140: { name: 'Northern lights', text: 'A ribbon of light unfurls over the North Pole.' },
  180: { name: 'Low Earth orbit', text: 'Some of the lowest satellites orbit Earth here.' },
  200: { name: 'Earth at night', text: 'Cities shine like stars below you.' },
  260: { name: 'Research satellite', text: 'Two solar panels unfold like wings.' },
  300: { name: 'Dawn line', text: 'A sliver of sunlight traces the curve of Earth.' },
  380: { name: 'Cargo capsule', text: 'Supplies are on their way to the space station.' },
  400: { name: 'International Space Station (ISS)', text: 'The station’s long solar panels glint in the sun.' },
  450: { name: 'Polar orbit', text: 'A satellite crosses your path on its way to the North Pole.' },
  483: { name: 'Hubble Space Telescope', text: 'Hubble is looking at a distant galaxy.' },
  550: { name: 'Satellite train', text: 'A row of lights moves across the sky in unison.' },
  600: { name: 'Signal from geostationary orbit', text: 'A satellite high above the equator answers your call.' },
  650: { name: 'Moon in sight', text: 'A crescent moon rises over Earth’s horizon.' },
  700: { name: 'Into deep space', text: 'Perfect flight! Deep space stretches out before you.' },
};

export function markerText(marker, lang = 'sv') {
  if (lang !== 'en') return marker;
  return { km: marker.km, ...englishMarkers[marker.km] };
}
