# Audio credits

Short sound effects for the story. All are CC0 1.0 (public domain dedication) from Freesound.org.
Each file is the original preview cut to the part the story uses (cut at MP3 frame level, no re-encoding). Total about 110 KB.

| File | Source | Author | Licence | Original part used | Used for |
|---|---|---|---|---|---|
| `shutter.mp3` | https://freesound.org/people/yfjesse/sounds/579884/ | yfjesse | CC0 1.0 | 1.35 s to 2.00 s | camera shutter on the college photo |
| `applause-short.mp3` | https://freesound.org/people/bowlingballout/sounds/481646/ | bowlingballout | CC0 1.0 | 0.10 s to 2.70 s | small applause |

Removed on 2026-12-03 (not used by the story): bgm-light, bgm-lofi, bgm-mass, snore, sad-trombone, school-bell, kids-laugh, whistle.
The background music stays synthesised in the page (`buildMusic()`), so it always matches the mood and timing.

How the page uses them: `assets/audio/*.mp3` are fetched after the viewer turns sound on, each clip starts at its first loud moment and is normalised.
On file:// pages the clips do not load and the synthesised score plays alone.
