// Lists every sentence the game can speak, in both languages, as voice/phrases.json.
// Usage:  node tools/list_phrases.js
// Then:   python tools/make_voices.py   (needs: pip install edge-tts)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

// the letters, texts and shop items block, marked in index.html
const data = html.split('/*VOICE-DATA-START*/')[1].split('/*VOICE-DATA-END*/')[0];
const { LETTERS_AR, LETTERS_EN, TX, ITEMS, SPOKEN: spokenForm } = new Function(data + '\nreturn {LETTERS_AR,LETTERS_EN,TX,ITEMS,SPOKEN};')();
// the play-time rest sentences (block marked in index.html)
const RTX = new Function(html.split('/*REST-DATA-START*/')[1].split('/*REST-DATA-END*/')[0] + '\nreturn RTX;')();

// same hash as vhash() in index.html
function vhash(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); }

const SPOKEN = ['shopOpen', 'needMoney', 'chooseGame', 'traceOff', 'traceMore', 'traceStart', 'memoryAsk', 'roundDone',
  'myLetters', 'locked', 'hello', 'welcomeBack', 'night', 'day', 'giftAsk', 'giftGot',
  'engineFirst', 'engineMax', 'say_plane', 'say_sub', 'say_army', 'say_zoo', 'say_garden', 'tap_plane', 'tap_sub'];
const PER_LETTER = ['isThis', 'tryAgain', 'listenAsk', 'pictureAsk', 'startsWith', 'balloonAsk', 'traceAsk', 'traceDone'];

const out = [];
for (const lang of ['ar', 'en']) {
  const T = TX[lang], set = new Set();
  T.praise.forEach(p => set.add(p));
  for (const k of ['restSay', 'restBack']) set.add(RTX[lang][k]); // play-time rest
  SPOKEN.forEach(k => { if (typeof T[k] !== 'string') throw new Error('missing text ' + lang + '.' + k); set.add(T[k]); });
  for (const L of lang === 'ar' ? LETTERS_AR : LETTERS_EN) {
    PER_LETTER.forEach(k => set.add(T[k](L)));
    set.add(T.letterCard(L, false)); set.add(T.letterCard(L, true));
    set.add(L.word);
  }
  // shop items: parts say their name and a message; things (animals, plants…) say "<word> starts with <letter>" (same as thingSay in index.html)
  const LS = lang === 'ar' ? LETTERS_AR : LETTERS_EN;
  for (const i of ITEMS) {
    const name = lang === 'en' ? i.en[0] : i.name;
    if (i.id.split('.')[1][0] === 't') {
      const ch = lang === 'en' ? name[0].toUpperCase() : (/[اأإآ]/.test(name[0]) ? 'أ' : name[0]), L = LS.find(x => x.ch === ch);
      set.add(T.startsWith({ word: name, ch, gen: L ? L.gen : ch }));
    } else { set.add(name); set.add(lang === 'en' ? i.en[1] : i.msg); }
  }
  // record exactly what say() reads (see SPOKEN in index.html)
  for (const text of new Set([...set].map(spokenForm))) out.push({ lang, text, file: vhash(text) });
}
// kid cheers, used in both languages
for (const text of ['Yay!', 'Hooray!', 'Wow!']) out.push({ lang: 'cheer', text, file: vhash(text) });

fs.mkdirSync(path.join(root, 'voice'), { recursive: true });
fs.writeFileSync(path.join(root, 'voice', 'phrases.json'), JSON.stringify(out, null, 1));
console.log(out.length + ' phrases', { ar: out.filter(o => o.lang === 'ar').length, en: out.filter(o => o.lang === 'en').length });
