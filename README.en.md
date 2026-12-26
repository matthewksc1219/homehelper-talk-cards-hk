# HomeHelper Talk Cards HK

Picture cards with **Cantonese / Tagalog / Bahasa Indonesia** side by side, so employers and migrant domestic workers can talk **both ways**: either person can pick a card, show the big text, or have it read aloud.

**No ads · MIT open source · Free for anyone · No account · Data stays on your device**

Live: https://matthewksc1219.github.io/homehelper-talk-cards-hk/

A daily-communication bridge between official handbooks and translator apps: no teaching, no management, no monitoring — just helping people who share a home understand each other with respect.

- Two-way phrases: what the employer wants to say, and what the helper wants to say (rest, feeling unwell, contacting family, asking for help)
- Eight categories plus five scene packs (clinic visits, pick-up & walks, festivals & holidays, home repairs, market & groceries) — 105 cards, big icons and text, tap for full-screen
- Face-to-face split screen: top half upside down for the other person, bottom half for you, both can read aloud; ⚡ 10 quick replies, one tap to full-screen big text
- Sentence strip (Advanced): read several cards in order, save combos; 🐢 slow read-aloud for shadowing; translation reports stay on device, exportable as JSON
- Cantonese Jyutping with tone numbers on every card (toggle, Jyutping search, optional in print); NGO resource links (verified official URLs)
- Read aloud with built-in device voices (Cantonese zh-HK, Tagalog fil-PH, Bahasa id-ID; availability depends on the device)
- ✍️ Type it and show it: when no card fits, type your own phrase, show it full-screen, read aloud / slow; last 10 typed phrases, deletable; no translation, never uploaded, not in exports. Copy card / copy text (copy only, never auto-sends)
- Search, saved cards, recently used, custom cards (JSON export/import), print cards for the fridge door
- Simple mode (big text/buttons) + Advanced mode (custom cards, settings); large text, high contrast, reduce motion, speech rate
- Interface in Traditional Chinese / Simplified Chinese / English; first open needs a network, then works offline (PWA)
- No payroll, attendance, monitoring or scoring; no legal or medical advice

For rights, contracts and holidays, rely on the Labour Department:
[FDH portal](https://www.fdh.labour.gov.hk/tc/home.html) ·
[Cantonese handbook](https://www.fdh.labour.gov.hk/tc/clm.html)

## Privacy

No backend, no tracking, no ads. Saved/custom cards and settings live only in your device's localStorage. No API keys, no AI needed.

## Development

Single `index.html`, no build step.

```bash
node tests/run-tests.js
python3 tests/browser_test.py
```

## License

MIT. Icons are original to this project. Translations are for everyday communication and not yet fully native-speaker verified; uncertain cards are marked as such. Native-speaker corrections via GitHub Issues are welcome.
