import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { grade, level, markers, markerText, matchAnswer, shareText } from '../game.js';
import { prepareQuestions } from '../language.js';

const questions = JSON.parse(readFileSync(new URL('../data/questions.json', import.meta.url), 'utf8'));

test('English display names resolve to the same answers as their Swedish equivalents', () => {
  const translations = JSON.parse(readFileSync(new URL('../data/en-answers.json', import.meta.url), 'utf8'));
  const bank = prepareQuestions(structuredClone(questions), translations);
  for (const q of bank) {
    assert.ok(q.en.title && q.en.question && q.en.fact);
    for (const [swedish, english] of Object.entries(translations[q.id - 1])) {
      const expected = q.answers.find(answer => answer.name === swedish);
      assert.ok(expected, swedish);
      assert.equal(expected.en, english);
      assert.equal(matchAnswer(q, english, false).answer, expected, english);
      assert.equal(matchAnswer(q, swedish, false).answer, expected, swedish);
    }
  }
  const typo = matchAnswer(bank[1], 'chimpanzeee');
  assert.equal(typo.kind, 'suggestion');
  assert.equal(typo.answer.en, 'Chimpanzee');
});

test('Each question has six scoring levels and exactly one Supernova with a fact', () => {
  assert.equal(questions.length, 7);
  for (const question of questions) {
    const { answers } = question;
    assert.ok(answers.length >= 20);
    assert.deepEqual(new Set(answers.map(a => a.points)), new Set([10, 15, 30, 60, 85, 100]));
    const top = answers.filter(a => a.points === 100);
    assert.equal(top.length, 1);
    assert.ok(top[0].fact.trim());
    for (const answer of answers) {
      for (const spelling of [answer.name, ...(answer.aliases ?? [])]) {
        assert.deepEqual(matchAnswer(question, spelling), { kind: 'exact', answer }, spelling);
      }
    }
  }
});

test('The reference flight reaches 345 km and passes 13 markers', () => {
  assert.equal(matchAnswer(questions[1], 'panda').kind, 'miss');
  assert.equal(matchAnswer(questions[1], 'människa').answer.points, 15);
  const inputs = ['ramen', 'bonoboo', '', 'salep', 'gewurztraminer', 'Zounds!', 'Guinea-Bissau'];
  const results = questions.map((question, i) => matchAnswer(question, inputs[i]));
  assert.deepEqual(results.map(r => r.kind), [
    'exact', 'suggestion', 'miss', 'suggestion', 'exact', 'exact', 'exact',
  ]);
  assert.deepEqual(results.map(r => r.answer?.name ?? ''), [
    'Ramen', 'Bonobo', '', 'Sahlab', 'Gewürztraminer', 'Zounds', 'Guinea-Bissau',
  ]);
  let altitude = 0;
  assert.deepEqual(results.map(r => altitude += r.answer?.points ?? 0), [10, 40, 40, 140, 200, 260, 345]);
  assert.equal(grade(altitude), 'Komet');
  assert.equal(markers.filter(m => m.km <= altitude).length, 13);
});

test('An exact spelling wins over folded variants and fuzzy suggestions', () => {
  const first = { name: 'Bar', aliases: ['Bären'] };
  const second = { name: 'Bär' };
  const question = { answers: [first, second] };
  assert.equal(matchAnswer(question, ' BA\u0308R! ').answer, second);
  assert.equal(matchAnswer(question, 'baren', false).answer, first);
  assert.deepEqual(matchAnswer(question, '!!!'), { kind: 'miss', answer: null });
  assert.equal(matchAnswer(question, 'brr').kind, 'miss');
});

test('Typos yield the closest suggestion, unless suggestions are off', () => {
  const question = { answers: [{ name: 'Rymdfärja' }, { name: 'Rymdfärd' }] };
  for (const typo of ['Rymdfärdd', 'Rymdfär', 'Rymdfärs', 'Rymdfädr', 'Ryymdfardd']) {
    assert.deepEqual(matchAnswer(question, typo), { kind: 'suggestion', answer: question.answers[1] });
    assert.equal(matchAnswer(question, typo, false).kind, 'miss');
  }
});

test('Question levels include Stjärnfall but final grades do not', () => {
  assert.deepEqual([0, 10, 15, 30, 60, 85, 100].map(level), [
    'Miss', 'Stjärnstoft', 'Stjärnfall', 'Asteroid', 'Komet', 'Pulsar', 'Supernova',
  ]);
  for (const [low, high, name] of [
    [0, 150, 'Stjärnstoft'], [151, 250, 'Asteroid'], [251, 350, 'Komet'],
    [351, 449, 'Pulsar'], [450, 700, 'Supernova'],
  ]) {
    assert.equal(grade(low), name);
    assert.equal(grade(high), name);
  }
});

test('Altitude markers include every checkpoint in flight order', () => {
  assert.deepEqual(markers.map(m => m.km), [
    2, 10, 20, 33.2, 50, 70, 82, 100, 140, 180, 200, 260, 300, 380, 400, 450, 483, 550, 600, 650, 700,
  ]);
  assert.deepEqual(markers.filter(m => m.km > 40 && m.km <= 140).map(m => m.name), [
    'Mesosfären', 'Meteorspår', 'Nattlysande moln', 'Kármán-linjen', 'Norrsken',
  ]);
});

test('Share text preserves question order without revealing the answers', () => {
  const text = shareText('Obegränsat · Uppskjutning 1', [10, 30, 0, 100, 60, 60, 85]);
  assert.equal(text, 'Rymdfärd · Obegränsat · Uppskjutning 1\n345/700 poäng\n⬜🟦⬛🟨🟥🟥🟪');
});

test('English levels, grades and share text use the same scoring rules', () => {
  const points = [0, 10, 15, 30, 60, 85, 100];
  assert.deepEqual(points.map(p => level(p, 'en')), [
    'Miss', 'Stardust', 'Shooting Star', 'Asteroid', 'Comet', 'Pulsar', 'Supernova',
  ]);
  assert.deepEqual([150, 151, 345, 351, 450].map(p => grade(p, 'en')), [
    'Stardust', 'Asteroid', 'Comet', 'Pulsar', 'Supernova',
  ]);
  assert.equal(shareText('Unlimited · Launch 1', points, 'en'),
    'Spaceship · Unlimited · Launch 1\n300/700 points\n⬛⬜🟧🟦🟥🟪🟨');
  assert.equal(grade(345, 'sv'), 'Komet');
});

test('English markers keep all altitudes and leave the Swedish originals intact', () => {
  const translated = markers.map(marker => markerText(marker, 'en'));
  assert.deepEqual(translated.map(m => m.km), markers.map(m => m.km));
  assert.deepEqual(translated.map(m => m.name), [
    'Cloud base', 'Airliner', 'Stratosphere', 'Weather balloon', 'Mesosphere', 'Meteor trail',
    'Noctilucent clouds', 'Kármán line', 'Northern lights', 'Low Earth orbit', 'Earth at night',
    'Research satellite', 'Dawn line', 'Cargo capsule', 'International Space Station (ISS)',
    'Polar orbit', 'Hubble Space Telescope', 'Satellite train', 'Signal from geostationary orbit',
    'Moon in sight', 'Into deep space',
  ]);
  for (const [i, marker] of markers.entries()) {
    assert.ok(translated[i].text.trim());
    assert.notEqual(translated[i].text, marker.text);
    assert.equal(markerText(marker), marker);
    assert.equal(markerText(marker, 'sv'), marker);
  }
});
