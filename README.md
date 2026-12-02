# عالم الحروف — Letter World

لعبة لتعليم الأطفال (حوالي ٥ سنوات) الحروف العربية والإنجليزية. يلعب الطفل ألعاب الحروف، ويجمع القطع النقدية، ويطوّر بها خمسة عوالم: طائرة، وغوّاصة، ومعسكر الجيش، وحديقة الحيوانات، وحديقة النباتات.

A game for children around age 5 to learn the Arabic and English alphabets. They play short letter games, earn coins and build up five worlds: an airplane, a submarine, an army camp, an animal park and a plant garden.

🤍 تصميم: نور الدين صلاح — صدقة جارية عن والديه، غفر الله لهما
Designed by Nour Eldin Salah — a sadaqah jariyah for his parents, may God forgive them.

## العب / Play

▶️ **العب مباشرة في المتصفح / Play in the browser:** https://nourmarzouka.github.io/letter-world-game/
🎮 **كل الألعاب / All the games:** https://nourmarzouka.github.io/kids-learning-games/

⬇️ **تحميل للعب بدون إنترنت / Download for offline play:** https://nourmarzouka.github.io/letter-world-game/portable/LetterWorld.html

بدون إنترنت: افتح الملف [`portable/LetterWorld.html`](portable/LetterWorld.html) في أي متصفح.
Offline: open [`portable/LetterWorld.html`](portable/LetterWorld.html) in any browser.

## ما في اللعبة / What's inside

- **✈️ Airplane:** 2 shapes (propeller and jet), 8 colours, stripes, a tail letter, stars, lights, rainbow smoke, a letter banner and 4 stronger engines.
- **🌊 Submarine:** 2 shapes, 8 colours, a periscope, a searchlight, a letter, stripes, a robot arm, 4 engines, and 8 sea friends (fish, crab, octopus, dolphin, whale…).
- **🎖️ Army camp:** a friendly camp with no weapons: a tent, flag, guard, drum, trumpet, medal, jeep, ambulance, parachute, helicopter and plane.
- **🐾 Animals:** 18 animals.
- **🌻 Plants:** 18 flowers, trees, vegetables and fruits. Tap a plant to water it.
- **Every animal, plant and thing says its word and first letter**, for example «كلمة أسد تبدأ بحرف الألف».
- **Letter games:** 👂 Listen & choose, 🖼️ Picture & letter, 🎈 Balloons, ✏️ Trace the letter, 🃏 Memory.
- **Voices:** every sentence is spoken in children's voices, with full harakat. Praise uses only أحسنت، بارع، مجتهد.
- **Parents area:** in the letters book, press and hold «للأهل» to back up, restore or erase progress.

## للمطوّرين / For developers

- Everything that can be bought is in `ITEMS` in `index.html`. The airplane and submarine are drawn by `planeSVG()` and `subSVG()`.
- `node tools/list_phrases.js`, then `python tools/make_voices.py`, record new sentences. `node tools/build_single.js` builds the offline file (it needs ffmpeg).

The voices were generated with Microsoft neural text-to-speech, and the font is Baloo Bhaijaan 2 (SIL Open Font License).
