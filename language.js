// All interface text except the score levels and milestones, which live in game.js.
export const languages = {
  sv: {
    modes: ['Dagens uppskjutning · #161', 'Obegränsat · Uppskjutning 1'],
    daily: 'Dagens uppskjutning', unlimited: 'Obegränsat', today: 'Dagens',
    launch: 'Uppskjutning', home: 'Startskärm', shortcuts: 'Genvägar',
    tagline: 'Sju frågor. Ju ovanligare svar, desto högre når du.',
    start: 'Starta uppskjutningen', rules: 'Regler',
    mute: 'Stäng av ljud', unmute: 'Slå på ljud',
    error: 'Kunde inte läsa frågorna. Kontrollera servern och försök igen.',
    question: 'Fråga', of: 'av', ready: 'Gör dig redo…', answer: 'Ditt svar',
    placeholder: 'Skriv ditt svar…', send: 'Tänd', timeUp: 'Tiden är ute',
    suggestion: name => 'Menade du ' + name + '? Tryck Enter eller Tänd för att bekräfta.',
    wrong: 'Finns inte i facit. Försök igen!', next: 'Stig', orbit: 'Gå i omlopp',
    points: 'poäng', pts: 'p', log: 'Flyglogg', chart: 'Höjdvinst per fråga', key: 'Facit',
    hits: n => n + ' av 7 träffar', again: 'Spela igen', back: 'Till startskärmen',
    copy: 'Kopiera resultat', copied: '✓ Kopierat!', manualCopy: 'Markera och kopiera nedan',
    panels: {
      navigation: 'Meny', rules: 'Spelregler', settings: 'Inställningar', hangar: 'Hangar',
      milestones: 'Höjdmarkörer', leave: 'Avsluta färden?', language: 'Språk'
    },
    close: 'Stäng', resume: 'Fortsätt färden', leave: 'Du förlorar den pågående omgången om du går till startskärmen.',
    instructions: [
      'Svara på sju frågor. Ju ovanligare svar, desto högre stiger raketen. Varje poäng tar dig en kilometer uppåt. Målet är 700 km.',
      'Läs frågan i 3 sekunder. Sedan har du 25 sekunder på dig. Tryck Enter eller Tänd för att svara. Bekräfta ett rättningsförslag med ett tryck till.',
      'Du kan försöka igen tills tiden är ute. Då skickas ditt svar automatiskt. Ett tomt eller underkänt svar ger 0 poäng.'
    ],
    passed: n => n + ' av 21 passerade',
    settings: {
      accessible: 'Färgblindhetsläge', suggestions: 'Rättningsförslag',
      clear: 'Rensa underkända svar', saver: 'Energisparläge'
    },
    ships: ['Korall', 'Isblå', 'Violett'], gold: 'Raketen är gyllene tills färden är slut.',
    menuTimer: 'Klockan fortsätter när menyn är öppen.'
  },
  en: {
    modes: ['Daily Launch · #161', 'Unlimited · Launch 1'],
    daily: 'Daily Launch', unlimited: 'Unlimited', today: 'Daily',
    launch: 'Launch', home: 'Home screen', shortcuts: 'Shortcuts',
    tagline: 'Seven questions. The rarer your answer, the higher you fly.',
    start: 'Start launch', rules: 'Rules',
    mute: 'Mute sound', unmute: 'Enable sound',
    error: 'Couldn’t load the questions. Check the server and try again.',
    question: 'Question', of: 'of', ready: 'Get ready…', answer: 'Your answer',
    placeholder: 'Type your answer…', send: 'Send', timeUp: 'Time’s up',
    suggestion: name => 'Did you mean ' + name + '? Press Enter or Send to confirm.',
    wrong: 'That answer isn’t on the list. Try again!', next: 'Climb', orbit: 'Enter orbit',
    points: 'points', pts: 'pts', log: 'Flight log', chart: 'Altitude gained per question', key: 'Answer key',
    hits: n => n + ' of 7 correct', again: 'Play again', back: 'Back to start',
    copy: 'Copy results', copied: '✓ Copied!', manualCopy: 'Select and copy below',
    panels: {
      navigation: 'Menu', rules: 'How to play', settings: 'Settings', hangar: 'Hangar',
      milestones: 'Altitude markers', leave: 'End flight?', language: 'Language'
    },
    close: 'Close', resume: 'Resume flight', leave: 'Returning to the start screen will end this round and discard your progress.',
    instructions: [
      'Answer seven questions. The rarer your answer, the higher your rocket flies. Each point takes you one kilometer higher. Aim for 700 km.',
      'You have 3 seconds to read the question, then 25 seconds to answer. Press Enter or Send to submit. Press again to accept a spelling suggestion.',
      'You can try again until time runs out. The game then submits your answer automatically. A blank or incorrect answer scores 0 points.'
    ],
    passed: n => n + ' of 21 passed',
    settings: {
      accessible: 'Colorblind mode', suggestions: 'Spelling suggestions',
      clear: 'Clear incorrect answers', saver: 'Power saving mode'
    },
    ships: ['Coral', 'Ice blue', 'Violet'], gold: 'Your rocket stays golden for the rest of the flight.',
    menuTimer: 'The timer keeps running while the menu is open.'
  }
};

const englishQuestions = {
  1: {
    title: 'Noodle dish', question: 'Name a noodle dish.',
    fact: 'In northern Thailand, khao soi is topped with fried noodles. You get both soft and crispy noodles in the same bowl.'
  },
  2: {
    title: 'Great ape', question: 'Name a living or extinct great ape.',
    fact: 'The Tapanuli orangutan lives on Sumatra. Scientists first described it as a distinct species in 2017.'
  },
  3: {
    title: 'Fictional character', question: 'Name a character from a comic or TV series.',
    fact: 'In the original French Tintin comics, Professor Calculus is called Tournesol. His name means sunflower.'
  },
  4: {
    title: 'Hot drink', question: 'Name a drink usually served hot.',
    fact: 'Traditional sahlab gets its creamy texture from flour made from dried orchid tubers.'
  },
  5: {
    title: 'Wine', question: 'Name a type of wine or a wine grape.',
    fact: 'On Santorini, growers train vines into low baskets. The grapes grow inside, sheltered from the wind.'
  },
  6: {
    title: 'Exclamation', question: 'Name an exclamation in English or Swedish.',
    fact: 'Eureka means “I have found it” in Greek. Legend has it that Archimedes shouted it after taking a bath.'
  },
  7: {
    title: 'Coastal country', question: 'Name a country with a coastline.',
    fact: 'The islands of Kiribati lie on both sides of the equator and the 180th meridian. The country spans all four hemispheres.'
  }
};

// Keep one answer object per score so switching languages preserves the selection.
export function prepareQuestions(questions, translations) {
  for (const q of questions) {
    q.en = englishQuestions[q.id];
    for (const answer of q.answers) {
      const english = translations[q.id - 1][answer.name];
      if (!english) continue;
      answer.en = english;
      answer.aliases = [...new Set([...(answer.aliases ?? []), english])];
    }
  }
  return questions;
}
