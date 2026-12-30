# PJ's Game

Nature vs. Robots: a tower defense game PJ designed. Robots roll out of the factory and march toward the grand tree; animal towers stop them.

## Play
- Sign in with your PJ's Game account, then pick a game: **PJ's Game**, **Dragon Isle** (`dragon-isle.html`, the 3D island adventure), **Civil Construction** (`civil-construction.html`, in beta, lead 5 people from their first fire to a civilization) or **Aurakin** (`aurakin.html`, only for the `preston` account for now), a third-person creature adventure: you play as the creature, rescue others with lanterns, evolve, and beat Zenithrax. All its creatures, names and art are original. Switch any time with 🎮 Switch game.
- Online: the Vercel link for this project.
- On a computer: double-click `pjs-game.html`.

## Change the game
All the numbers live in **`settings.js`**: tower damage and prices, robot health and speed, the waves, difficulty, the paths, and where the trees, mushrooms and tall grass go. Change a number, save, and reload the game.

## Design notes
- `GAME-SUMMARY.md`: the whole plan on one page
- `GLOSSARY.md`: what every word in the game means
- `LATER.md`: ideas saved for later
- `docs/adr/`: big decisions and why we made them
- `concept-art/`: the first sample pictures
- Civil Construction's rules, buildings, inventions and recipes are in the lists at the top of its script. Games save to your account once `supabase/016_civil_construction_saves.sql` has been run (until then they stay on that computer).
- Aurakin's numbers, creatures, attacks and places are in the lists at the top of its script. Games save to your account once `supabase/015_aurakin_saves.sql` has been run (until then they stay on that computer).
- **Parked games:** Flip Fighters and Riftwild are off the site (Dec 28, 2026) but kept in `parked/`, which `.vercelignore` keeps from being published. Saves are untouched. To bring one back: move its page to the top folder and its card to `games/`, put its card back in the picker in `pjs-game.html`, and remove its line under `redirects` in `vercel.json`. Three.js lives in `lib/three.min.js`.
