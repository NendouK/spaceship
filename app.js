import { drawScene } from './scenery.js';
import { matchAnswer, markers, markerText, level, grade, gameName, shareText } from './game.js';
import { languages, prepareQuestions } from './language.js';
import { createEffects } from './sound.js';

const $ = selector => document.querySelector(selector);
const make = (tag, text, cls) => {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (cls) el.className = cls;
  return el;
};
function renderLogo(name) {
  const logo = $('h1');
  if (logo.childElementCount && logo.getAttribute('aria-label') === name) return;
  logo.setAttribute('aria-label', name);
  logo.replaceChildren(...[...name.toUpperCase()].map((letter, i) => {
    const span = make('span', letter);
    span.style.setProperty('--i', i);
    return span;
  }));
}
drawScene();

const app = $('#app');
const panel = $('#panel');
const field = $('#answer');
const send = $('#send');
const next = $('#next');
const prefs = { accessible: false, suggestions: true, clear: false, saver: false, skin: 0, sound: true };
const effects = createEffects('./assets/arcade.wav');
const soundButton = $('#sound');
let lang, ui, numbers;
let mode = 0;
let questions;
let phase = 'welcome';
let results = [];
let total = 0;
let pending = null;
let deadline, timer, checkTimer, flightFrame, shownHeight;

function cue(name) {
  if (prefs.sound) effects.play(name);
}

function renderSound() {
  const label = prefs.sound ? ui.mute : ui.unmute;
  soundButton.setAttribute('aria-label', label);
  soundButton.setAttribute('aria-pressed', prefs.sound);
  soundButton.title = label;
  $('#sound use').setAttribute('href', prefs.sound ? '#speaker' : '#muted');
}

soundButton.addEventListener('click', () => {
  prefs.sound = !prefs.sound;
  applyPrefs();
  renderSound();
  if (prefs.sound) cue('tap');
  else effects.stop();
  focusGame();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) effects.stop();
});

async function loadJSON(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(ui.error);
  return response.json();
}

async function loadQuestions() {
  const [bank, names] = await Promise.all([
    loadJSON('./data/questions.json'), loadJSON('./data/en-answers.json')
  ]);
  return prepareQuestions(bank, names);
}

const questionText = question => lang === 'en' ? question.en : question;
const answerName = answer => lang === 'en' && answer.en ? answer.en : answer.name;
const answerFact = (question, answer) => {
  if (!answer?.fact) return '';
  return lang === 'en' ? question.en.fact : answer.fact;
};

function renderLabels() {
  renderSound();
  document.documentElement.lang = lang;
  renderLogo(gameName(lang));
  document.title = gameName(lang) + ' · ' + ui.modes[mode];
  for (const button of document.querySelectorAll('header [data-panel]')) {
    button.setAttribute('aria-label', ui.panels[button.dataset.panel]);
  }
  $('#language span').textContent = lang.toUpperCase();
  $('#close').setAttribute('aria-label', ui.close);
  $('#home').setAttribute('aria-label', ui.home);
  $('#modeTitle').textContent = mode ? ui.unlimited : ui.daily;
  $('.intro p').textContent = ui.tagline;
  $('#start b').textContent = ui.start;
  $('nav').setAttribute('aria-label', ui.shortcuts);
  $('#flightNumber').textContent = ui.launch + (mode ? ' 1' : ' #161');
  $('nav [data-panel=rules] span').textContent = ui.rules;
  $('#mode span').textContent = mode ? ui.today : ui.unlimited;
  $('#mode use').setAttribute('href', mode ? '#calendar' : '#forever');
  $('.number use').setAttribute('href', mode ? '#forever' : '#calendar');
  $('#flight').setAttribute('aria-label', ui.launch);
  field.setAttribute('aria-label', ui.answer);
  $('#logTitle').textContent = ui.log;
  $('#chart').setAttribute('aria-label', ui.chart);
  $('.log-label h3').textContent = ui.key;
  $('#again').textContent = ui.again;
  $('#back').textContent = ui.back;
  if ($('#loadError').textContent) $('#loadError').textContent = ui.error;
}

function chooseLanguage(code) {
  if (panel.open) panel.close();
  lang = prefs.language = code;
  ui = languages[lang];
  numbers = new Intl.NumberFormat(lang);
  applyPrefs();
  if (phase === 'welcome') {
    home();
    return;
  }
  // Only repaint text. A switch must not restart the timer or the flight.
  renderLabels();
  if (phase === 'log') {
    const expanded = [...$('#review').children].findIndex(row => row.open);
    showLog();
    if (expanded >= 0) $('#review').children[expanded].open = true;
  } else if (phase !== 'home') {
    $('#score').textContent = shownHeight + ' ' + ui.pts;
    if ($('#prompt').hidden) renderOutcome();
    else renderQuestion();
    for (const node of $('#passages').children) {
      renderMarker(node, markers.find(m => m.km === Number(node.dataset.km)));
    }
  }
}

function show(page) {
  app.dataset.screen = page;
  for (const section of document.querySelectorAll('main > section')) {
    section.hidden = section.id !== page;
  }
}

function home(selected = mode) {
  clearInterval(timer);
  clearTimeout(checkTimer);
  cancelAnimationFrame(flightFrame);
  phase = 'home';
  mode = selected;
  results = [];
  total = 0;
  app.classList.remove('gold', 'shake', 'moving');
  $('#passages').replaceChildren();
  positionShip(0);
  show('home');
  renderLabels();
}

async function start() {
  if (!lang || $('#start').disabled) return;
  cue('launch');
  $('#start').disabled = true;
  $('#loadError').textContent = '';
  try {
    questions ??= await loadQuestions();
  } catch {
    $('#loadError').textContent = ui.error;
    return;
  } finally {
    $('#start').disabled = false;
  }
  home();
  show('flight');
  ask();
}

function updateProgress() {
  $('#progress').replaceChildren(...questions.map((_, i) => {
    return make('i', '', i < results.length ? 'done' : i === results.length ? 'current' : '');
  }));
}

function renderQuestion() {
  const index = results.length;
  $('#counter').textContent = [ui.question, index + 1, ui.of, questions.length].join(' ');
  $('#question').textContent = questionText(questions[index]).question;
  field.placeholder = phase === 'preview' ? ui.ready : ui.placeholder;
  send.textContent = phase === 'checking' ? '...' : ui.send;
  if ($('#feedback').textContent) {
    $('#feedback').textContent = pending ? ui.suggestion(answerName(pending)) : ui.wrong;
  }
}

function ask() {
  phase = 'preview';
  pending = null;
  $('#prompt').hidden = false;
  $('#outcome').hidden = true;
  $('#feedback').textContent = '';
  field.disabled = send.disabled = true;
  field.readOnly = false;
  field.value = '';
  renderQuestion();
  updateProgress();
  deadline = performance.now() + 28000;
  timer = setInterval(tick, 40);
  tick();
}

function focusGame() {
  if (panel.open) return;
  if (phase === 'answer') field.focus({ preventScroll: true });
  if (phase === 'result') next.focus({ preventScroll: true });
}

// Use a single deadline so slow frames and time in the menu still count.
function tick() {
  const left = Math.max(0, deadline - performance.now());
  if (phase === 'preview' && left <= 25000) {
    phase = 'answer';
    field.placeholder = ui.placeholder;
    field.disabled = false;
    focusGame();
  }
  const preview = phase === 'preview';
  const remaining = preview ? left - 25000 : left;
  $('#seconds').textContent = Math.ceil(remaining / 1000);
  const state = preview ? 'preview' : left <= 3000 ? 'urgent' : left <= 6000 ? 'warning' : 'active';
  if (state !== $('#form').dataset.state && phase === 'answer' && left > 0) {
    if (state === 'urgent' || state === 'warning') cue(state);
  }
  $('#form').dataset.state = state;
  $('#timeLeft').style.transform = 'scaleX(' + remaining / (preview ? 3000 : 25000) + ')';
  if (left === 0 && phase === 'answer') submit(true);
}

function submit(expired) {
  if (phase !== 'answer') return;
  const value = field.value.trim();
  if (!expired && !value) return;
  const question = questions[results.length];
  // A correction must have been confirmed before time expired.
  const match = pending && !expired
    ? { kind: 'exact', answer: pending }
    : matchAnswer(question, value, !expired && prefs.suggestions);
  phase = 'checking';
  send.disabled = true;
  field.readOnly = true;
  send.textContent = '...';
  document.querySelectorAll('header button').forEach(button => button.disabled = true);
  checkTimer = setTimeout(() => {
    document.querySelectorAll('header button').forEach(button => button.disabled = false);
    if (match.kind === 'exact' || expired || performance.now() >= deadline) {
      finish(match.kind === 'exact' ? match.answer : null);
      return;
    }
    phase = 'answer';
    field.readOnly = false;
    pending = match.answer;
    if (pending) {
      cue('tap');
      $('#feedback').textContent = ui.suggestion(answerName(pending));
    } else {
      cue('reject');
      $('#feedback').textContent = ui.wrong;
      if (prefs.clear) field.value = '';
    }
    $('#feedback').className = pending ? 'suggest' : 'wrong';
    send.disabled = !field.value.trim();
    send.textContent = ui.send;
    focusGame();
  }, expired ? 0 : 150);
}

field.addEventListener('input', () => {
  pending = null;
  $('#feedback').textContent = '';
  send.disabled = !field.value.trim();
});
$('#form').addEventListener('submit', event => {
  event.preventDefault();
  submit(performance.now() >= deadline);
});

function renderOutcome() {
  const answer = results.at(-1);
  const points = answer?.points ?? 0;
  $('#recorded').textContent = answer ? answerName(answer) : ui.timeUp;
  $('#level').textContent = level(points, lang);
  $('#level').style.color = color(points);
  $('#gain').replaceChildren(make('span', '+' + points + ' km'), make('span', '+' + points + ' ' + ui.points));
  $('#fact').textContent = answerFact(questions[results.length - 1], answer);
  next.textContent = results.length === questions.length ? ui.orbit : ui.next;
}

function finish(answer) {
  clearInterval(timer);
  const from = total;
  const points = answer?.points ?? 0;
  cue(points === 100 ? 'supernova' : points ? 'correct' : 'miss');
  results.push(answer);
  total += points;
  phase = 'climbing';
  field.disabled = true;
  $('#prompt').hidden = true;
  $('#outcome').hidden = false;
  updateProgress();
  renderOutcome();
  next.disabled = true;
  if (points === 100) {
    app.classList.add('gold', 'shake');
    setTimeout(() => app.classList.remove('shake'), 500);
  }
  climb(from, total);
}

function ready() {
  phase = 'result';
  app.classList.remove('moving');
  next.disabled = false;
  focusGame();
}

function advance() {
  if (phase !== 'result') return;
  cue(results.length === questions.length ? 'orbit' : 'tap');
  if (results.length === questions.length) return showLog();
  ask();
}

next.addEventListener('click', advance);
$('#mode').addEventListener('click', () => home(1 - mode));
$('#start').addEventListener('click', start);
$('#again').addEventListener('click', start);
$('#back').addEventListener('click', () => home());
document.addEventListener('keydown', event => {
  if (phase === 'welcome' || panel.open || event.isComposing) return;
  if (event.key === 'Escape' && phase !== 'checking') openPanel('navigation');
  if (event.key !== 'Enter') return;
  if (event.repeat) { event.preventDefault(); return; }
  if (event.target.closest('button, input, summary')) return;
  if (phase === 'result') advance();
  else if (phase === 'home') start();
});

const color = points => 'var(--p' + points + ')';
const km = value => numbers.format(value) + ' km';
const compact = window.matchMedia('(max-width: 930px), (max-height: 610px)');

for (let height = 0; height <= 700; height += 10) {
  const tick = make('span', String(height), height % 100 ? '' : 'major');
  tick.style.bottom = height * 20 + 'px';
  $('#scale').append(tick);
}

function positionShip(height) {
  const whole = Math.floor(height);
  if (whole !== shownHeight) {
    $('#height').textContent = km(whole);
    $('#score').textContent = whole + ' ' + ui.pts;
    shownHeight = whole;
  }
  const scene = $('#scene').style;
  scene.setProperty('--land', Math.min(1100, height * 20) + 'px');
  scene.setProperty('--sky', Math.min(65, height * .48) + '%');
  scene.setProperty('--scale', height * 20 + 'px');
  scene.setProperty('--rise', height / 700);
  scene.setProperty('--move', Math.min(1, height / 12));
}

function renderMarker(node, marker) {
  const data = markerText(marker, lang);
  node.dataset.km = marker.km;
  node.replaceChildren(make('b', km(marker.km)), make('strong', data.name), make('p', data.text));
}

function pass(marker) {
  const node = make('div', undefined, 'marker');
  renderMarker(node, marker);
  $('#passages').append(node);
  node.addEventListener('animationend', () => node.remove(), {once: true});
  setTimeout(() => node.remove(), 4800);
}

function climb(from, to) {
  if (from === to) return ready();
  app.classList.add('moving');
  const crossed = markers.filter(m => from < m.km && m.km <= to);
  // Leave enough time between nearby markers for their labels to pass separately.
  const stops = [...crossed];
  if (stops.at(-1)?.km !== to) stops.push({ km: to });
  const pace = compact.matches ? 1400 : 870;
  let startTime = performance.now();
  let previous = from;
  let index = 0;
  function frame() {
    const now = performance.now();
    while (index < stops.length) {
      const stop = stops[index];
      const duration = Math.max(index === 0 ? 410 : pace, (stop.km - previous) * 34);
      const t = (now - startTime) / duration;
      if (t < 1) {
        positionShip(previous + t * (stop.km - previous));
        flightFrame = requestAnimationFrame(frame);
        return;
      }
      if (stop.name) pass(stop);
      index++;
      previous = stop.km;
      startTime += duration;
    }
    positionShip(to);
    ready();
  }
  flightFrame = requestAnimationFrame(frame);
}

function colorForGrade(name) {
  return color([10, 30, 60, 85, 100].find(points => level(points, lang) === name));
}

function showLog() {
  phase = 'log';
  show('log');
  $('#passages').replaceChildren();
  $('#log').scrollTop = 0;
  $('#logMode').textContent = ui.modes[mode];
  $('#logKm').textContent = km(total);
  $('#logPoints').textContent = total + ' / 700 ' + ui.pts;
  $('#grade').textContent = grade(total, lang);
  $('#grade').style.color = colorForGrade(grade(total, lang));
  $('#grades').replaceChildren(...[0, 150, 250, 350, 450, 700].map(n => {
    const label = make('span', n);
    label.style.left = n / 7 + '%';
    return label;
  }));
  $('#grades').style.setProperty('--pos', total / 7 + '%');
  $('#hits').textContent = ui.hits(results.filter(Boolean).length);
  $('#review').replaceChildren();
  $('#chart').replaceChildren();
  results.forEach((answer, i) => {
    const points = answer?.points ?? 0;
    const bar = make('div', undefined, 'column');
    bar.style.setProperty('--bar', color(points));
    bar.style.setProperty('--gain', points + '%');
    bar.style.animationDelay = i * 70 + 'ms';
    bar.setAttribute('aria-label', ui.question + ' ' + (i + 1) + ', ' + km(points));
    const ship = make('img', undefined, 'ship');
    ship.src = 'assets/rocket.svg';
    ship.alt = '';
    bar.append(ship, make('small', i + 1));
    $('#chart').append(bar);
    $('#review').append(reviewRow(questions[i], answer, points));
  });
  $('#copy').textContent = ui.copy;
  $('#copyFallback').hidden = true;
  $('#logTitle').tabIndex = -1;
  $('#logTitle').focus({preventScroll:true});
}

function reviewRow(question, answer, points) {
  const row = make('details');
  row.name = 'facit';
  const summary = make('summary');
  const score = make('b', points + ' ' + ui.pts);
  score.style.color = color(points);
  summary.append(make('i', question.id), make('span', questionText(question).title), make('span', answer ? answerName(answer) : level(0, lang)), score);
  row.append(summary);
  row.addEventListener('toggle', () => {
    if (!row.open) return;
    for (const other of document.querySelectorAll('#review details[open]')) {
      if (other !== row) other.open = false;
    }
    if (!row.querySelector('.answers')) {
      const list = make('div', undefined, 'answers');
      list.tabIndex = 0;
      list.append(make('h3', questionText(question).question));
      const sorted = [...question.answers].sort((a, b) => b.points - a.points || answerName(a).localeCompare(answerName(b), lang));
      for (const item of sorted) {
        const entry = make('div', undefined, answer === item ? 'chosen' : '');
        const value = make('b', item.points + ' ' + ui.pts);
        value.style.color = color(item.points);
        entry.append(make('span', answerName(item)), value);
        if (item.fact) entry.append(make('p', answerFact(question, item)));
        list.append(entry);
      }
      row.append(list);
    }
    row.scrollIntoView({block: 'nearest'});
  });
  return row;
}

let copiedTimer;
$('#copy').addEventListener('click', async () => {
  const text = shareText(ui.modes[mode], results.map(answer => answer?.points ?? 0), lang);
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const box = $('#copyFallback');
    box.textContent = text;
    box.hidden = false;
    window.getSelection().selectAllChildren(box);
    if (!document.execCommand('copy')) {
      $('#copy').textContent = ui.manualCopy;
      return;
    }
    box.hidden = true;
  }
  $('#copy').textContent = ui.copied;
  clearTimeout(copiedTimer);
  copiedTimer = setTimeout(() => $('#copy').textContent = ui.copy, 2400);
});

// Settings are local to this browser. The game also works without storage.
function applyPrefs() {
  for (const name of ['accessible', 'saver']) {
    document.documentElement.classList.toggle(name, !!prefs[name]);
  }
  app.dataset.skin = prefs.skin;
  try { localStorage.setItem('rymdfard-preferences', JSON.stringify(prefs)); } catch {}
}
try { Object.assign(prefs, JSON.parse(localStorage.getItem('rymdfard-preferences'))); } catch {}
const body = $('#panelBody');
function option(text, fn, active = false) {
  const button = make('button', text, active ? 'option active' : 'option');
  button.addEventListener('click', fn);
  body.append(button);
  return button;
}

function openPanel(name, target = mode) {
  if (phase === 'checking' || phase === 'welcome') return;
  const flying = !$('#flight').hidden;
  $('#panelTitle').textContent = ui.panels[name];
  body.replaceChildren();
  const close = () => panel.close();
  const leave = index => { close(); home(index); };
  const choose = index => flying ? openPanel('leave', index) : leave(index);
  if (name === 'language') {
    const choices = make('div', undefined, 'languages');
    for (const original of document.querySelectorAll('#languageChoices button')) {
      const button = original.cloneNode(true);
      button.setAttribute('aria-pressed', button.lang === lang);
      button.addEventListener('click', () => chooseLanguage(button.lang));
      choices.append(button);
    }
    body.append(choices);
  }
  if (name === 'navigation') {
    if (flying) option(ui.resume, close);
    option(ui.daily, () => choose(0), mode === 0);
    option(ui.modes[1], () => choose(1), mode === 1);
    for (const key of ['rules', 'milestones', 'settings', 'hangar']) {
      option(ui.panels[key], () => openPanel(key));
    }
  }
  if (name === 'leave') {
    body.append(make('p', ui.leave));
    option(ui.resume, close);
    option(ui.back, () => leave(target));
  }
  if (name === 'rules') {
    body.append(...ui.instructions.map(text => make('p', text)));
    const table = make('div', undefined, 'levels');
    for (const points of [10, 15, 30, 60, 85, 100]) {
      const line = make('div');
      line.style.color = color(points);
      line.append(make('span', level(points, lang)), make('b', points + ' ' + ui.pts));
      table.append(line);
    }
    body.append(table);
    option(ui.panels.milestones, () => openPanel('milestones'));
  }
  if (name === 'milestones') {
    body.append(make('p', ui.passed(markers.filter(m => m.km <= total).length)));
    for (const marker of markers) {
      const row = make('div', undefined, 'checkpoint');
      renderMarker(row, marker);
      if (marker.km <= total) row.classList.add('passed');
      body.append(row);
    }
  }
  if (name === 'settings') {
    option(ui.panels.language + ' · ' + (lang === 'sv' ? 'Svenska' : 'English'), () => openPanel('language'));
    for (const [key, title] of Object.entries(ui.settings)) {
      const label = make('label', title);
      const input = make('input');
      input.type = 'checkbox';
      input.checked = !!prefs[key];
      input.addEventListener('change', () => {
        prefs[key] = input.checked;
        if (key === 'suggestions' && !input.checked && pending) {
          pending = null;
          $('#feedback').textContent = '';
        }
        applyPrefs();
      });
      label.append(input);
      body.append(label);
    }
  }
  if (name === 'hangar') {
    const ships = make('div', undefined, 'fleet');
    ui.ships.forEach((label, index) => {
      const button = make('button', label, 'option');
      const image = make('img', undefined, 'ship');
      image.src = 'assets/rocket.svg';
      image.alt = '';
      button.dataset.skin = index;
      button.setAttribute('aria-pressed', prefs.skin === index);
      button.prepend(image);
      button.addEventListener('click', () => {
        prefs.skin = index;
        applyPrefs();
        close();
      });
      ships.append(button);
    });
    body.append(ships);
    if (app.classList.contains('gold')) body.append(make('p', ui.gold));
  }
  if (flying) body.prepend(make('small', ui.menuTimer));
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  $('#close').focus();
}

document.querySelectorAll('[data-panel]').forEach(button => {
  button.addEventListener('click', () => openPanel(button.dataset.panel));
});
$('#close').addEventListener('click', () => panel.close());
panel.addEventListener('close', focusGame);
panel.addEventListener('click', event => {
  const box = panel.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) panel.close();
});
for (const button of document.querySelectorAll('#languageChoices button')) {
  button.addEventListener('click', () => {
    chooseLanguage(button.lang);
    $('#start').focus({ preventScroll: true });
  });
}
if (prefs.language === 'sv' || prefs.language === 'en') chooseLanguage(prefs.language);
else {
  renderLogo(gameName('sv'));
  applyPrefs();
}
