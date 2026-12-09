# Keyboard &amp; Typing Lab

A small static website with two tools:

1. **Keyboard tester** — draws an on-screen keyboard in the browser. Press a key on your real keyboard and the same key lights up on the screen. The page shows the key name and its key code, and every key you test turns green so you can see what is still untested.
2. **Typing test** — a typing speed practice tool with live words per minute (WPM), accuracy and mistake count. Choose 15, 30 or 60 seconds and see your result when the time is up.

No build step, no frameworks, no tracking. Plain HTML, CSS and vanilla JavaScript.

## Run it

Open `index.html` in a browser. That is all.

Or start a local server:

```bash
python3 -m http.server 3000
```

Then open <http://localhost:3000>.

## Keyboard tester

- Choose a layout: **60%**, **75%**, **TKL**, **Full size (with numpad)** or **Laptop**.
- Move the **Key size** slider to scale the on-screen keys.
- Press a key: it lights up blue while you hold it and turns green when it works.
- The top bar shows the key name and the `KeyboardEvent.code`, for example `KeyA`.
- **Reset tested keys** clears the green marks and the counter.
- You can also click or tap a key to mark it as tested. This is useful on a phone or to test a key you cannot press easily.
- The `Fn` key does not send a key event from the operating system, so mark it by clicking it.

## Typing test

- Pick a duration: 15s, 30s or 60s.
- Click the text area and start typing. The timer starts on your first character.
- The timer, WPM, accuracy and mistakes update live. Wrong characters show in red.
- When the time is up you get the final WPM, accuracy, mistakes and correct character count.
- **Restart** gives you new text and a fresh timer.

WPM is gross speed: `(correct characters / 5) / minutes`. Accuracy is `correct characters / typed characters`.

## Files

```
index.html    page and both tool layouts
styles.css    dark theme, responsive rules
keyboard.js   keyboard layouts, key highlighting, tested-key tracking
typing.js     typing test, WPM and accuracy maths
```

## GitHub Pages

The site is published from the `main` branch root, so the live URL is:

`https://spark0410.github.io/keyboard-typing-lab/`
