# HomeHelper Talk Cards HK

Picture cards with **Cantonese / Tagalog / Bahasa Indonesia** side by side, so employers and migrant domestic workers can talk **both ways**: either person can pick a card, show the big text, or have it read aloud.

**No ads · MIT open source · Free for anyone · No account · Data stays on your device**

Live: https://matthewksc1219.github.io/homehelper-talk-cards-hk/

A daily-communication bridge between official handbooks and translator apps: no teaching, no management, no monitoring — just helping people who share a home understand each other with respect.

- Two-way phrases: what the employer wants to say, and what the helper wants to say (rest, feeling unwell, contacting family, asking for help)
- Eight card categories, big icons and text, tap for full-screen
- Read aloud with built-in device voices (Cantonese zh-HK, Tagalog fil-PH, Bahasa id-ID; availability depends on the device)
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

MIT. Icons are original to this project. Translations are for everyday communication; native-speaker corrections via GitHub Issues are welcome.
