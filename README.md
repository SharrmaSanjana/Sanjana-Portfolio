# Sanjana Sharma: portfolio

![Learn + Build = Grow: the cover page of my career story](assets/meta/og.png)

**Live:** https://sharrmasanjana.github.io/Sanjana-Portfolio/

I am an Associate Developer (Automation) in Bengaluru. My portfolio is a short animated story called *Learn + Build = Grow*. It opens with what my tools do today, then rewinds to how I got here. If you only want the facts, there is a plain page for that too.

## Two ways to read it

**The story** is the default. It has 39 short scenes with captions and optional sound, and runs for about three and a half minutes. Press play, skip ahead, or click any bar at the bottom to jump to a scene.

**The plain page** has the same facts without the animation: about me, what my tools do (with an on/off switch that shows the same work done by hand), my journey, achievements, projects and skills. Open it with the "My page" button or by adding `?mode=direct` to the address. Visitors who ask their device for reduced motion get this page first.

A few more address options: `?mode=visual` starts the story, and `?t=62&pause=1` freezes it at second 62.

## Good to know

- My avatar is a painted picture. Small pieces of code make it blink and move its mouth while it talks.
- The people around me in the story are made-up characters. They are 3D renders, made with Three.js, and are not real people.
- The projects list loads from my GitHub. If GitHub cannot be reached, it shows a built-in list.
- No phone number or email address is published here. The best way to reach me is LinkedIn.

## How it is built

Plain HTML, CSS and JavaScript. No framework, no build step, no analytics, no external requests apart from the GitHub project list.

| File | What it does |
|---|---|
| `index.html` | The page: the story scenes, the sound and the plain page |
| `profile.js` | All my details: facts, links and the captions of the story |
| `assets/lead.js` | The avatar: blinking and mouth movement |
| `assets/photos/` | Photos and character renders |
| `assets/fonts/`, `assets/audio/` | The font and two sound clips |

To change something, edit `profile.js` and reload the page.

## Run it on your computer

```
git clone https://github.com/SharrmaSanjana/Sanjana-Portfolio
cd Sanjana-Portfolio
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly also works.

## Credits

- Font: Barlow Condensed, under the SIL Open Font License (`assets/fonts/Barlow-OFL.txt`).
- Sound: two CC0 clips, listed in `assets/audio/CREDITS.md`. The other sounds are made in the browser with the Web Audio API.
- Character renders: made with [Three.js](https://threejs.org) (MIT licence).
