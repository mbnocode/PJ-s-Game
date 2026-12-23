# PJ's Game

Nature vs. Robots: a tower defense game PJ designed. Robots roll out of the factory and march toward the grand tree; animal towers stop them.

## Play
- Sign in with your PJ's Game account, then pick a game: **PJ's Game**, **Dragon Isle** (`dragon-isle.html`, the 3D island adventure) or **Flip Fighters** (`flip-fighters.html`, the 3D fighting game: train in the gym, flip for damage boosts, beat bosses, hatch pets, battle friends online) or **Riftwild** (`riftwild.html`, the first-person survival game: explore biomes and caves, craft gear, purify water, beat the Rift Titan in another dimension, or open your world to friends with a 4-number code). **Aurakin** (`aurakin.html`) is a third-person creature adventure: you play as the creature, rescue others with lanterns, evolve, and beat Zenithrax. All its creatures, names and art are original. Switch any time with 🎮 Switch game.
- Flip Fighters' numbers are in the `TUNE`, `ATTACKS`, `BOSSES`, `PETS` and `EGGS` lists near the top of `flip-fighters.html`. Its saves go to your account once `supabase/012_flip_fighters_saves.sql` has been run (until then they stay on that computer). Three.js lives in `lib/three.min.js`.
- Riftwild's blocks, items, recipes and trades are in the lists near the top of its script. Worlds save to your account once `supabase/014_riftwild_saves.sql` has been run (until then they stay on that computer).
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
- Aurakin's numbers, creatures, attacks and places are in the lists at the top of its script. Games save to your account once `supabase/015_aurakin_saves.sql` has been run (until then they stay on that computer).
