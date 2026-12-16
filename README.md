# Morning Train — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/rohmansyah123/spot-the-difference-2-makefun/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/rohmansyah123/spot-the-difference-2-makefun/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A spot-the-difference game along one railway line: four hand-drawn canvas scenes
(dawn platform, carriage interior, mountain viaduct, night depot) with 8, 8, 9
and 10 hidden differences — 35 in all. Every picture is drawn in code; there are
no image, font or audio assets and the game makes no network requests.

## How to play

- Click where the two pictures differ — on either picture. Found differences get
  a green marker on **both** pictures, and the counter at the top tracks how many remain.
- A magnifier lens follows your mouse for a 1.9× zoomed view.
- Streaks score more (+25 per consecutive find); a wrong click costs a heart
  (3 per scene) and 50 points. Two hints per scene pulse a ring around a hiding
  difference. Each scene is timed, and leftover time becomes bonus points.
- Keyboard: arrow keys move the crosshair, Enter guesses, H hint, P pause,
  R restart scene, M mute. Sound is a small WebAudio synth (chimes, whistle,
  clickety-clack ambience).

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

The game is the static `game/` folder (plain HTML/CSS/JS modules, no build step);
`main.ts` hands it in by copying `game/` and `screenshots/` to the output
directory and writing `dossier.json`.

Built for the make.fun bounty
[best-spot-the-difference-game-20261216-0400](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
