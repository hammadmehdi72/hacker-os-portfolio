# HAMMAD-OS

An interactive portfolio disguised as a hacking terminal. You play the hacker breaking into **Hammad Mehdi's personal computer system** — intercept the signal, crack the login, and land on a fully working fake desktop OS built entirely with vanilla HTML, CSS, and JavaScript.

**[Live Demo](https://hammadmehdi.site)**

![status](https://img.shields.io/badge/status-online-22c55e) ![stack](https://img.shields.io/badge/stack-HTML%20%2F%20CSS%20%2F%20JS-00d4ff)

![HAMMAD-OS desktop](screenshots/hero.png)

---

## What it is

No frameworks, no build step, no external JS libraries — just four files:

- `index.html` — markup + all styles
- `scene.js` — canvas graphics: vehicles, the Lahore skyline, project covers
- `extras.js` — Beat the AI game, guided tour, traffic cam
- `app.js` — boot sequence, window manager, and the apps

Open `index.html` in a browser (served over `http`, not `file://` — see [Running locally](#running-locally)) and the story plays out in three acts:

### Act 1 — Intercepted Signal
A radar sweep locks onto a target, a terminal-style panel types out a fake breach sequence (firewall bypass, tunnel, decryption), and the security bar climbs from red to green. A **Skip intro** button goes straight to the desktop.

### Act 2 — HAMMAD-OS boots
A BIOS-style POST screen leads into a full desktop: a hand-drawn Lahore skyline with Minar-e-Pakistan and Badshahi Mosque, moving traffic you can click to detect, four sky themes, draggable desktop icons, and a live taskbar.

### The OS itself
A hand-built window manager (drag, resize, minimize, maximize, close, z-index stacking) powers a set of fake apps:

| App | What it does |
|---|---|
| `ABOUT_ME.exe` | Bio, stats, and a "personality_test.exe" mini-gag |
| `SKILLS_DATABASE.db` | Table + animated radar-chart skill viewer with live search |
| `PROJECTS_LAB/` | File-manager-style browser through project folders, `ideas.txt`, `TODO.md` |
| `CAREER_HISTORY.pdf` | Timeline of experience |
| `RESUME.pdf` | Opens the one-page resume |
| `BEAT_THE_AI.exe` | Count drawn traffic in 4 seconds, then compare your score with the real PK-Traffic results |
| `INBOX` | Fake email client (compose actually opens your mail client) |
| `now_playing.mp3` | Music player with a spinning vinyl and real lofi ambience generated via the Web Audio API |
| Terminal | `help`, `neofetch`, `matrix`, `git log`, `hire me` (confetti), and more |

Plus easter eggs: `TRASH`, a password-locked `CLASSIFIED/` folder, a `PHOTOS/` gallery, and a "decrypting" `passwords.txt`. Random system notifications (resume and project shortcuts, low-motivation battery warnings) fire every 30-60 seconds while you explore.

Clicking the HAMMAD-OS logo opens an exit-stats modal, and closing the OS plays a CRT power-off animation before showing contact links.

## Running locally

Loading `index.html` directly via `file://` will silently fail to load `app.js` in some browsers due to local-file script restrictions. Serve it over HTTP instead:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Tech notes

- Pure HTML / CSS / JavaScript — no build tools, no frameworks
- [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), [Orbitron](https://fonts.google.com/specimen/Orbitron), and [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts
- Icons via [Font Awesome](https://fontawesome.com/) CDN
- Rain/skyline background rendered on `<canvas>`; everything else is DOM + CSS
- Ambient music generated live with the Web Audio API (oscillators + a slow LFO on a lowpass filter) — no audio files
- Window dragging/resizing built on Pointer Events, no libraries

## Customizing

Before deploying as your own portfolio, replace my details in `app.js` and `index.html`:

- Contact info (`mailto:`, GitHub, LinkedIn links) — search for `mailto:` and `hammadmehdi`
- `SKILLS`, `PROJECTS`, `EMAILS`, and `ICONS` arrays — swap in your own data
- `Hammad_Mehdi_Resume.pdf`

## License

Personal portfolio project — feel free to fork the structure for your own, but the content is Hammad Mehdi's.