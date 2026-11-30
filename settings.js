/* =====================================================================
   HOW TO EDIT
   1. Change a number below and save this file.
   2. Open pjs-game.html in Chrome (double-click it) to try your change.
   Keep the commas, brackets [ ] and braces { } where they are.
   ===================================================================== */

/* =====================================================================
   GAME SETTINGS — PJ, this part is yours!
   Change any number here to make the game easier, harder or weirder.
   ===================================================================== */
const SETTINGS = {
  baseHealth: 100,                // how much health your Base starts with
  quicksandSlow: 0.5,             // robots in quicksand move this much slower (0.5 = half speed)
  minHealthTimes: 0.5,            // the score is multiplied by your Base health (30 health = x0.30), but never by less than this (even when you lose)
  factorySquares: 100,            // how many squares of land the Robots can take over
  robotHitRatio: 0.1,             // a Robot that reaches the Base hits it for this much of the health it has left (0.1 = 10%)
  maxHitPerRobot: 40,             // no single Robot can hit the Base harder than this
  robotHealthBoost: 1.1,          // every Robot has this much more health than its number below (1.1 = 10% more). Robots with fixedHealth don't get it.
  factoryWeakness: 2,             // Towers standing on Factory do this much less damage
  waveBonusLeaves: 20,            // Maple Leaves you get for clearing a Wave (plus 2 more per Wave number)
  // During a Wave, a bonus Maple Leaf pops up on an empty square every few seconds. Tap it before it disappears!
  bonusLeaf: { leaves: 20, everySecondsMin: 6, everySecondsMax: 8, staySeconds: 5 },

  difficulties: {
    easy:      { name: "Easy",      robotHealth: 0.75, robotSpeed: 0.9,  startLeaves: 220, scoreTimes: 1,   baseHealsPerWave: 1, auraChance: 0,    strongestAura: 0 },
    normal:    { name: "Normal",    robotHealth: 1,    robotSpeed: 1,    startLeaves: 180, scoreTimes: 1.5, baseHealsPerWave: 0, auraChance: 0.15, strongestAura: 2 },
    hard:      { name: "Hard",      robotHealth: 1.35, robotSpeed: 1.12, startLeaves: 170, scoreTimes: 2,   baseHealsPerWave: 0, auraChance: 0.25, strongestAura: 3 },
    nightmare: { name: "Nightmare", robotHealth: 1.6,  robotSpeed: 1.3,  startLeaves: 160, scoreTimes: 3,   baseHealsPerWave: 0, auraChance: 0.4,  strongestAura: 3 },
  },

  // Glowing Robots are tougher. Index 1 = blue, 2 = purple, 3 = orange.
  auras: [
    null,
    { name: "Blue",   color: "#4aa8ff", health: 1.7, leaves: 1.5, points: 1.5 },
    { name: "Purple", color: "#b46cff", health: 2.6, leaves: 2,   points: 2 },
    { name: "Orange", color: "#ff8a1f", health: 4,   leaves: 3,   points: 3 },
  ],

  towers: {
    fire:   { name: "Fire Dragon", cost: 60,  range: 2.3, damage: 9,  attacksPerSecond: 2.4, burnDamagePerSecond: 5, burnSeconds: 2,
              // On snowy levels you can pay to turn a Fire Dragon into an Ice Dragon: its icy blasts slow robots like a Water Frog (instead of burning them).
              iceDragon: { cost: 150, slowBy: 0.45, slowSeconds: 1.6, damageTimes: 1.25, themes: ["tundra", "glacier", "blizzard"] },   // damageTimes: Ice Dragons hit this many times harder
              about: "Shoots fireballs that keep burning.",
              // Pick ONE choice at each upgrade. Same kinds of choices as the Water Frog, plus
              // burnPlus (extra burn damage per second) and burnSecondsPlus (burns for longer).
              upgradeChoices: [
                [ { name: "Splash Fireball", about: "Fireballs also burn robots within 1 square.", splash: 1 },
                  { name: "Long Flame",      about: "Reaches 1 more square.", rangePlus: 1 } ],
                [ { name: "Hotter Flames",   about: "Burns twice as hot, for 1 second longer.", burnPlus: 5, burnSecondsPlus: 1 },
                  { name: "Rapid Fire",      about: "Attacks 50% faster.", speedTimes: 1.5 } ],
                [ { name: "Inferno",         about: "Hits twice as hard.", damageTimes: 2 },
                  { name: "Dragon Eyes",     about: "Can see Hiders and reaches a bit farther.", vision: true, rangePlus: 0.5 } ],
              ] },
    water:  { name: "Water Frog",  cost: 55,  range: 2.5, damage: 5,  attacksPerSecond: 2, slowBy: 0.45, slowSeconds: 1.6,
              about: "Rusts Robots so they slow down.",
              // Each upgrade lets you pick ONE of these. You can add more choices, or give other towers choices too.
              // What a choice can do: damageTimes (2 = double damage), rangePlus (extra squares), speedTimes (1.5 = 50% faster),
              // slowPlus (slows robots this much more), slowSecondsPlus, splash (also hits robots within this many squares), vision (can hit Hiders)
              upgradeChoices: [
                [ { name: "Double Damage", about: "Hits twice as hard.", damageTimes: 2 },
                  { name: "Long Tongue",   about: "Reaches 1 more square.", rangePlus: 1 } ],
                [ { name: "Fast Spit",     about: "Attacks 50% faster.", speedTimes: 1.5 },
                  { name: "Deep Freeze",   about: "Slows robots way more, for longer.", slowPlus: 0.25, slowSecondsPlus: 1 } ],
                [ { name: "Big Splash",    about: "Also soaks robots within 1 square.", splash: 1 },
                  { name: "Rust Vision",   about: "Can see Hiders and hits 50% harder.", vision: true, damageTimes: 1.5 } ],
              ] },
    plant:  { name: "Tree Giant",  cost: 75,  range: 1.9, damage: 12, attacksPerSecond: 1.4, holdSeconds: 0.7,
              about: "Vines grab Robots and hold them still.",
              // At Upgrade 3 the giant smashes its fists on the ground every few seconds, hitting every robot nearby.
              groundSmash: { everySeconds: 5, radius: 1.8, damage: 25, holdSeconds: 0.5 },
              // Pick ONE choice at each upgrade. Extra choice kinds for the Tree Giant:
              // targetsPlus (grab this many more robots at once), holdSecondsPlus (holds robots longer).
              upgradeChoices: [
                [ { name: "Ground Pound",  about: "Smashes robots within 1 square too.", splash: 1 },
                  { name: "Quick Fists",   about: "Attacks 50% faster.", speedTimes: 1.5 } ],
                [ { name: "Thorny Vines",  about: "Hits 60% harder.", damageTimes: 1.6 },
                  { name: "Strong Roots",  about: "Holds robots twice as long.", holdSecondsPlus: 0.7 } ],
                [ { name: "Earthquake",    about: "Smashes 1 more square around and hits 30% harder.", splash: 1, damageTimes: 1.3 },
                  { name: "Vine Storm",    about: "Grabs 3 more robots at once.", targetsPlus: 3 } ],
              ] },
    air:    { name: "Owl",         cost: 85,  range: 3.7, damage: 5,  attacksPerSecond: 1.6, pushBack: 0.7, vision: true,
              about: "Wind pushes Robots back. Can see Hiders.",
              // Pick ONE choice at each upgrade. Extra choice kinds for the Owl:
              // pushTimes (pushes robots back this many times farther), targetsPlus (blasts this many more robots at once).
              upgradeChoices: [
                [ { name: "Eagle Eyes",    about: "Reaches 1 more square.", rangePlus: 1 },
                  { name: "Twin Gusts",    about: "Blasts 2 robots at once.", targetsPlus: 1 } ],
                [ { name: "Sharp Talons",  about: "Hits twice as hard.", damageTimes: 2 },
                  { name: "Quick Wings",   about: "Attacks 50% faster.", speedTimes: 1.5 } ],
                [ { name: "Tornado",       about: "Each gust also blows back robots within 1 square.", splash: 1, pushTimes: 1.5 },
                  { name: "Feather Storm", about: "Blasts 2 more robots at once.", targetsPlus: 2 } ],
              ] },
    wizard: { name: "Wizard",      cost: 110, range: 2.2, speedBoost: 0.3,
              // Elemental Sphere (an Upgrade 3 choice): floats over the staff and zaps nearby robots every few seconds.
              elementalSphere: { everySeconds: 3, radius: 2.2, damage: 22, zaps: 3 },
              about: "Helper: nearby Towers attack faster.",
              // Pick ONE choice at each upgrade. Wizard choice kinds: speedBoostPlus (nearby towers attack even faster),
              // discount (every tower costs this much less: 0.1 = 10%), damageAura (nearby towers hit harder: 0.25 = 25%),
              // visionAura (nearby towers can see Hiders), sphere (Elemental Sphere), slowAura (nearby robots move slower: 0.4 = 40%).
              upgradeChoices: [
                [ { name: "Haste Spell",      about: "Nearby towers attack 25% faster on top of the normal boost.", speedBoostPlus: 0.25 },
                  { name: "Bargain Magic",    about: "Every tower you build or upgrade costs 10% less.", discount: 0.1 } ],
                [ { name: "Power Spell",      about: "Nearby towers hit 25% harder.", damageAura: 0.25 },
                  { name: "Far Sight",        about: "Reaches 1 more square, and nearby towers can see Hiders.", rangePlus: 1, visionAura: true } ],
                [ { name: "Elemental Sphere", about: "A swirling sphere over the staff zaps 3 nearby robots every 3 seconds.", sphere: true },
                  { name: "Time Warp",        about: "Robots near the Wizard move 40% slower.", slowAura: 0.4 } ],
              ] },
    healer: { name: "Healer Deer", cost: 300, healPerWave: 1, range: 2.6,
              about: "Heals your Base after every Wave.",
              // Antler Shot choices turn on this attack.
              antler: { damage: 30, attacksPerSecond: 0.7, range: 2.6 },
              // Deer choice kinds: healPlus (heals more after each wave), antlerShot (shoots antlers), damageAura (nearby towers
              // hit harder), regenEvery (during waves, heals 1 Base Health every this many seconds), plus damageTimes / targetsPlus / vision.
              upgradeChoices: [
                [ { name: "Healing Bloom",  about: "Heals 2 more Base Health after every wave.", healPlus: 2 },
                  { name: "Antler Shot",    about: "Shoots strong glowing antlers at robots.", antlerShot: true } ],
                [ { name: "Sacred Grove",   about: "Nearby towers hit 20% harder.", damageAura: 0.2 },
                  { name: "Antler Volley",  about: "Shoots antlers at 2 robots at once, 50% harder.", antlerShot: true, targetsPlus: 1, damageTimes: 1.5 } ],
                [ { name: "Spirit Glow",    about: "During waves, heals 1 Base Health every 6 seconds.", regenEvery: 6 },
                  { name: "Golden Antlers", about: "Antler shots hit twice as hard and can see Hiders.", antlerShot: true, damageTimes: 2, vision: true } ],
              ] },
    squirrel: { name: "Squirrel", cost: 120, leavesPerWave: 10,
              about: "Gathers Maple Leaves for you after every Wave.",
              // Pick one choice at each Upgrade. leavesPlus (more leaves after each wave), leafSpotter (bonus maple leaves
              // appear this much more often: 0.3 = 30%), leafValuePlus / leafStaySecondsPlus (bonus leaves worth more / stay longer),
              // nutWall (adds a button: the squirrel turns into a wall on the path that blocks robots until they break it).
              upgradeChoices: [
                [ { name: "Deep Pockets",   about: "Gathers 10 more leaves after every wave.", leavesPlus: 10 },
                  { name: "Leaf Spotter",   about: "Bonus maple leaves appear 30% more often.", leafSpotter: 0.3 } ],
                [ { name: "Treasure Hoard", about: "Gathers 15 more leaves after every wave.", leavesPlus: 15 },
                  { name: "Golden Leaves",  about: "Bonus maple leaves are worth 10 more and stay 2 seconds longer.", leafValuePlus: 10, leafStaySecondsPlus: 2 } ],
                [ { name: "Nut Wall",       about: "Can jump onto the path and become a wall of nuts that blocks robots. The squirrel is gone for good.", nutWall: { health: 600 } },
                  { name: "Leaf Whisperer", about: "Bonus maple leaves appear twice as often.", leafSpotter: 1 } ],
              ],
              // How fast robots chew through a Nut Wall (health per second). Tanks chew 2x, Bosses 5x.
              wallChewPerSecond: 25 },
    crab:   { name: "Crab",        cost: 85,  range: 2.0, damage: 14, attacksPerSecond: 1.2, splash: 1,
              about: "Hurls seashells that splash every robot within 1 square.",
              // Pick ONE choice at each upgrade (splash = how many squares around the hit robot also get hurt; they take half damage).
              upgradeChoices: [
                [ { name: "Big Claws",     about: "Hits 50% harder.", damageTimes: 1.5 },
                  { name: "Wide Splash",   about: "Splashes half a square farther.", splash: 0.5 } ],
                [ { name: "Quick Snips",   about: "Attacks 50% faster.", speedTimes: 1.5 },
                  { name: "Long Throw",    about: "Reaches 1 more square.", rangePlus: 1 } ],
                [ { name: "Tidal Slam",    about: "Splashes 1 more square and hits 30% harder.", splash: 1, damageTimes: 1.3 },
                  { name: "Double Pinch",  about: "Throws shells at 2 robots at once.", targetsPlus: 1 } ],
              ] },
    // The Super Tower. It only shows up in the shop after you buy it on the Upgrades page.
    pegasus:  { name: "Pegasus", cost: 350, range: 3.4, damage: 40, attacksPerSecond: 1.1, targets: 3, vision: true, superTower: true,
              about: "Super Tower: shoots golden stars at 3 robots at once. Can see Hiders.",
              // Pick ONE choice at each upgrade.
              upgradeChoices: [
                [ { name: "Starburst",      about: "Shoots stars at 1 more robot (4 at once).", targetsPlus: 1 },
                  { name: "Far Sight",      about: "Reaches 1 more square.", rangePlus: 1 } ],
                [ { name: "Shooting Stars", about: "Attacks 50% faster.", speedTimes: 1.5 },
                  { name: "Heavy Stars",    about: "Hits 60% harder.", damageTimes: 1.6 } ],
                [ { name: "Constellation",  about: "Shoots stars at 2 more robots.", targetsPlus: 2 },
                  { name: "Supernova",      about: "Hits twice as hard.", damageTimes: 2 } ],
              ] },
    // The Hydra: unlock it in the Serpent's Shop (on the save slot screen). Each of its 3 heads fires a venom laser at a different robot.
    // The Phoenix: the jackpot prize from the Mystery Box. Its fire feathers burn robots, and nothing can freeze, stun or trap it:
    // it bursts into flames instead ("rebirth") and scorches robots within rebirth.radius squares.
    phoenix:  { name: "Phoenix", cost: 220, range: 2.8, damage: 27, attacksPerSecond: 3, burnDamagePerSecond: 8, burnSeconds: 2.5, boxUnlock: "phoenix",
              rebirth: { radius: 1.5, damage: 40 },
              about: "Found in the Mystery Box. Shoots blazing feathers that burn robots. It can't be frozen or trapped: it bursts into flames instead.",
              upgradeChoices: [
                [ { name: "Blazing Feathers", about: "Burns 6 more damage a second.", burnPlus: 6 },
                  { name: "Wide Wings",       about: "Reaches 1 more square.", rangePlus: 1 } ],
                [ { name: "Firestorm",        about: "Attacks 50% faster.", speedTimes: 1.5 },
                  { name: "Twin Flames",      about: "Shoots 2 robots at once.", targetsPlus: 1 } ],
                [ { name: "Sun Fire",         about: "Hits twice as hard.", damageTimes: 2 },
                  { name: "Phoenix Eyes",     about: "Can see Hiders and reaches a bit farther.", vision: true, rangePlus: 0.5 } ],
              ] },
    // The Kraken: the second jackpot prize from the Mystery Box. Its tentacles slam targets robots at once. Every grabEvery seconds
    // it grabs a robot: on the sky levels, a robot (not a Boss) on a rope bridge gets pulled right off it; anywhere else it gets
    // squeezed and held still for squeezeSeconds.
    kraken:   { name: "Kraken", cost: 240, range: 3, damage: 50, attacksPerSecond: 1.5, targets: 2, boxUnlock: "kraken", grabEvery: 5, squeezeSeconds: 1.5,
              about: "Found in the Mystery Box. Its tentacles slam 2 robots at once. On the sky levels it grabs robots right off the rope bridges! Anywhere else it squeezes a robot and holds it still.",
              upgradeChoices: [
                [ { name: "Long Tentacles", about: "Reaches 1 more square.", rangePlus: 1 },
                  { name: "Suckers",        about: "Slams 50% harder.", damageTimes: 1.5 } ],
                [ { name: "Many Arms",      about: "Slams 1 more robot (3 at once).", targetsPlus: 1 },
                  { name: "Ink Cloud",      about: "Can see Hiders and slams 30% faster.", vision: true, speedTimes: 1.3 } ],
                [ { name: "Deep Sea Fury",  about: "Slams twice as hard.", damageTimes: 2 },
                  { name: "Hungry Kraken",  about: "Grabs robots twice as often.", grabTimes: 2 } ],
              ] },
    // The Wolf: unlock it in the Night Owl's shop. It hits like a Fire Dragon (without the burn, and it can't hit flying robots),
    // and packBonus = extra damage on every attack for each Wolf in the 8 squares around it.
    // The Night Owl tower: from the Night Owl's shop. It starts really weak, but every wave it gets stronger
    // (waveGrowth 0.1 = +10% damage for every wave so far), and its last upgrade is really, really strong.
    nightowl: { name: "Night Owl", cost: 110, range: 3.7, damage: 5, attacksPerSecond: 1.2, targets: 2, waveGrowth: 0.1, serpentUnlock: "nightowl",
              about: "Unlocked in the Night Owl's shop. It attacks 2 robots at once and hits flying robots. It starts out weak, but gets stronger every wave, and its last upgrade is really, really strong.",
              upgradeChoices: [
                [ { name: "Fluffy Feathers", about: "Attacks do 10% more damage.", damageTimes: 1.1 },
                  { name: "Keen Ears",       about: "Reaches 0.3 squares farther.", rangePlus: 0.3 } ],
                [ { name: "Night Vision",    about: "Attacks 10% faster and can see Hiders.", speedTimes: 1.1, vision: true },
                  { name: "Long Talons",     about: "Reaches 0.3 squares farther.", rangePlus: 0.3 } ],
                [ { name: "Midnight Hunter", about: "Attacks do 8x damage!", damageTimes: 8 },
                  { name: "Full Moon Fury",  about: "Attacks do 5x damage and come 60% faster!", damageTimes: 5, speedTimes: 1.6 } ],
              ] },
    // The Hacked Robot: from the Defector's shop. A reprogrammed Clanker with a laser.
    // hackChance: the chance a zap hacks the robot (not a Boss) so it walks backward hackSquares squares.
    hacked:   { name: "Hacked Robot", cost: 100, range: 2.6, damage: 13, attacksPerSecond: 1.6, hackChance: 0.2, hackSquares: 1.2, serpentUnlock: "hacked",
              about: "Unlocked in the Defector's shop. Its laser zaps robots, even flying ones, and some zaps make a robot walk backward.",
              upgradeChoices: [
                [ { name: "Faster Chips",   about: "Zaps 30% faster.", speedTimes: 1.3 },
                  { name: "Long Antenna",   about: "Reaches 0.6 squares farther.", rangePlus: 0.6 } ],
                [ { name: "Laser Upgrade",  about: "Zaps do 50% more damage.", damageTimes: 1.5 },
                  { name: "Computer Virus", about: "Hacks robots twice as often.", hackPlus: 0.2 } ],
                [ { name: "Mega Laser",     about: "Zaps do double damage.", damageTimes: 2 },
                  { name: "Robot Army",     about: "Zaps 2 robots at once.", targetsPlus: 1 } ],
              ] },
    wolf:     { name: "Wolf", cost: 120, range: 2.3, damage: 9, attacksPerSecond: 2.4, packBonus: 15, maxDamage: 250, serpentUnlock: "wolf",   // maxDamage: a Wolf's hit is never more than this (skins and Wizard/Deer "hit harder" boosts raise it: Galaxy x2 = 500)
              about: "Unlocked in the Night Owl's shop. Hits like a Fire Dragon, and gets stronger next to other Wolves.",
              upgradeChoices: [
                [ { name: "Sharp Fangs",  about: "Hits 50% harder.", damageTimes: 1.5 },
                  { name: "Swift Paws",   about: "Attacks 50% faster.", speedTimes: 1.5 } ],
                [ { name: "Keen Nose",    about: "Can sniff out Hiders and reaches a bit farther.", vision: true, rangePlus: 0.5 },
                  { name: "Long Leap",    about: "Reaches 1 more square.", rangePlus: 1 } ],
                [ { name: "Alpha Wolf",   about: "Hits twice as hard.", damageTimes: 2 },
                  { name: "Strength in Numbers", about: "Every other Wolf on the board, anywhere, adds 8 damage to its attacks (on top of the bonus for Wolves next to it).", wolfCount: 8 } ],
              ] },
    hydra:    { name: "Hydra", cost: 160, range: 3.7, damage: 24, attacksPerSecond: 1.67, targets: 3, serpentUnlock: "hydra",
              flyingDamageTimes: 0.5,   // its lasers can hit flying robots, but only do this much of their damage to them (0.5 = half)
              about: "Unlocked in the Serpent's Shop. Its three heads fire thick venom lasers at 3 different robots at once.",
              // Pick ONE choice at each upgrade.
              upgradeChoices: [
                [ { name: "Long Range Lasers", about: "Lasers reach 1 more square.", rangePlus: 1 },
                  { name: "Toxic Beams",       about: "Lasers hit 50% harder.", damageTimes: 1.5 } ],
                [ { name: "Rapid Fire",        about: "Fires lasers 50% faster.", speedTimes: 1.5 },
                  { name: "Serpent Eyes",      about: "Can see Hiders, reaches a bit farther, and its lasers hit flying robots for full damage.", vision: true, rangePlus: 0.5, fullFlying: true } ],
                [ { name: "Mega Lasers",       about: "Lasers hit twice as hard.", damageTimes: 2 },
                  { name: "Fourth Head",       about: "Grows a 4th head, so it fires at 1 more robot each time (4 at once).", targetsPlus: 1 } ],
              ] },
  },
  upgradeCost: [0.7, 1.0, 1.5],   // price of Upgrade 1, 2 and 3, times the Tower's price
  upgradeDamage: 0.45,            // each Upgrade adds this much damage (0.45 = +45%)
  upgradeRange: 0.25,             // each Upgrade adds this many squares of range
  upgradeSpeed: 0.15,             // each Upgrade makes attacks this much faster
  visionAtUpgrade: 3,             // at this Upgrade every Tower gets Vision (can hit Hiders)
  sellBack: 0.5,                  // selling gives back this much of what you spent

  robots: {
    clanker: { name: "Clanker", health: 30,  speed: 1.8,  leaves: 5,   points: 10 },
    scout:   { name: "Scout",   health: 28,  speed: 4.2,  leaves: 6,   points: 15 },
    walker:  { name: "Walker",  health: 75,  speed: 2.2,  leaves: 8,   points: 20 },
    tank:    { name: "Tank",    health: 240, speed: 1.2,  leaves: 16,  points: 45 },
    hider:   { name: "Hider",   health: 90,  speed: 2.4,  leaves: 12,  points: 35, hideSeconds: 3 },
    // Tesla Coil: robots within boostRadius squares of it move boostSpeed times faster. (Shows up on The Swamp from wave 16.)
    tesla:   { name: "Tesla Coil", health: 240, speed: 1.6, leaves: 14, points: 40, boostRadius: 2, boostSpeed: 2 },
    // Junk Splitter breaks into splitInto Mini-Clankers when destroyed. (Shows up on The Beach.)
    splitter: { name: "Junk Splitter", health: 120, speed: 1.4, leaves: 10, points: 30, splitInto: 3 },
    mini:     { name: "Mini-Clanker", health: 15, speed: 3, leaves: 2, points: 5 },   // speed = squares per second
    // Repair Bot heals robots within healRadius squares by healAmount every healEvery seconds. (Shows up on The Beach.)
    repair:   { name: "Repair Bot", health: 60, speed: 2.0, leaves: 12, points: 35, healRadius: 1.5, healAmount: 15, healEvery: 3 },
    // Mummy Bot unravels into splitInto robots of type splitType when destroyed. (Shows up on The Lost Pyramid.)
    mummy:    { name: "Mummy Bot", health: 160, speed: 1.3, leaves: 14, points: 35, splitInto: 2, splitType: "scout" },
    // Desert robots:
    // Sand Golem (a Boss): every sandstormEvery seconds, towers within sandstormRadius squares can't attack for sandstormSeconds.
    sandboss: { name: "Sand Golem", health: 1600, speed: 0.8, leaves: 150, points: 500, baseHit: 40, isBoss: true, sandstormEvery: 6, sandstormRadius: 2, sandstormSeconds: 2 },
    // Sky Drone flies straight to the treehouse instead of following the road. Only Owls, Dragons, the Pegasus and the
    // Wizard's Elemental Sphere can hit it. baseHit = how hard it hits your Base.
    drone:    { name: "Sky Drone", health: 45, speed: 2.8, leaves: 10, points: 30, flying: true, baseHit: 8 },
    boss:    { name: "Boss",    health: 900, speed: 0.9, leaves: 120, points: 400, maxHealth: 100000 },   // maxHealth: the most health a Boss can ever have, on any level or difficulty
    // Lava-level robots (The Basalt Delta, The Magma Fields and Inside the Volcano).
    // Magma Crawler: towers next to its burning trail can't attack for trailStopsTowers seconds.
    crawler:  { name: "Magma Crawler", health: 110, speed: 2.0, leaves: 12, points: 35, trailStopsTowers: 1 },
    // Obsidian Shell: takes half damage until one hit of crackHit or more cracks its shell.
    obsidian: { name: "Obsidian Shell", health: 260, speed: 1.0, leaves: 18, points: 50, crackHit: 40 },
    // Ember Bat: flies in swarms of swarm. Only Owls, Dragons, the Pegasus and the Wizard's Sphere can hit it.
    emberbat: { name: "Ember Bat", health: 30, speed: 3.6, leaves: 6, points: 20, flying: true, baseHit: 5, swarm: 5 },
    // Fire-Proof Bot: Fire Dragons do no damage, Water Frogs do waterTimes damage.
    fireproof: { name: "Fire-Proof Bot", health: 140, speed: 1.8, leaves: 12, points: 35, waterTimes: 2 },
    // Lava Diver: every diveEvery seconds it dives under the lava for diveSeconds and can't be hit.
    diver:    { name: "Lava Diver", health: 120, speed: 2.2, leaves: 14, points: 40, diveEvery: 4, diveSeconds: 2 },
    // Snow robots (The Frozen Tundra, the Glacier Caves and Blizzard Peak).
    snowplow:  { name: "Snowplow Bot", health: 220, speed: 1.4, leaves: 16, points: 45, frontArmor: 0.5 },   // takes half damage from towers in front of it
    snowball:  { name: "Snowball Roller", health: 40, speed: 2.0, leaves: 10, points: 30, growPerSquare: 3, baseHit: 8 },   // gains health for every square it rolls
    penguin:   { name: "Penguin Bot", health: 50, speed: 1.6, leaves: 8, points: 20, iceSpeed: 3 },   // slides this many times faster on ice
    snowdrone: { name: "Snow Drone", health: 55, speed: 2.6, leaves: 12, points: 30, flying: true, baseHit: 8, dropEvery: 5, freezeSeconds: 2 },
    yetimech:     { name: "Yeti Mech", health: 2600, speed: 0.7, leaves: 180, points: 650, baseHit: 50, isBoss: true, roarEvery: 7, freezeRadius: 1.5, freezeSeconds: 2 },
    glaciergolem: { name: "Glacier Golem", health: 2400, speed: 0.75, leaves: 170, points: 600, baseHit: 45, isBoss: true, chunkEvery: 400 },   // drops an Ice Chunk every chunkEvery damage
    // The Super Glacier Golem: three Glacier Golems merge into it on the last wave of The Glacier Caves.
    // fixedHealth: its health is exactly this on Normal (the level and late waves don't make it tougher; Easy/Hard/Nightmare still do).
    superglaciergolem: { name: "Super Glacier Golem", health: 6000, speed: 1, leaves: 400, points: 1800, baseHit: 80, isBoss: true, fixedHealth: true, chunkEvery: 500,
                         mergeIntro: { seconds: 5.5, atSquare: 6.5 } },   // the merge cutscene: how long the rest of the wave waits, and how many squares down the road they merge
    // The Universe Golem (Infinity): stronger than the Glacier Golem, and it drops no Maple Leaves (neither do its Star Chunks).
    universegolem: { name: "Universe Golem", health: 3600, speed: 0.8, leaves: 0, points: 1000, baseHit: 60, isBoss: true, chunkEvery: 450, chunkType: "starchunk" },
    // The Universe Titan: the final boss of Infinity (wave 45). fixedHealth: exactly this much health on Normal.
    superclanker: { name: "Super Clanker", health: 200000, speed: 1.0, leaves: 0, points: 30000, baseHit: 150, isBoss: true, fixedHealth: true },   // Infinity's wave 75 (and 100): a Clanker as big as the Universe Titan
    universetitan: { name: "Universe Titan", health: 75000, speed: 1.5, leaves: 0, points: 8000, baseHit: 100, isBoss: true, fixedHealth: true, chunkEvery: 2500, chunkType: "starchunk" },
    // ---- Eye of the Storm robots ----
    // Gust Runner: every dashEvery seconds a gust of wind pushes it dashSpeed times faster for dashSeconds.
    gustrunner:  { name: "Gust Runner", health: 70, speed: 3.0, leaves: 9, points: 30, dashEvery: 4, dashSeconds: 0.7, dashSpeed: 2.5 },
    // Static Bot: every zapEvery seconds it zaps the closest tower within zapRadius squares, stunning it for zapSeconds.
    staticbot:   { name: "Static Bot", health: 230, speed: 1.3, leaves: 16, points: 45, zapEvery: 6, zapRadius: 2, zapSeconds: 1.5 },
    // Thunderbird Drone: a fast flying robot that comes in flocks. Only towers that hit flying robots can hit it.
    thunderbird: { name: "Thunderbird Drone", health: 50, speed: 3.4, leaves: 8, points: 25, flying: true, baseHit: 6, swarm: 4 },
    // Cyclone Golem (a Boss): every spinEvery seconds it spins into a tornado for spinSeconds. Nothing can hurt it while it spins, and it moves spinSpeed times faster.
    cyclonegolem: { name: "Cyclone Golem", health: 3000, speed: 0.85, leaves: 180, points: 700, baseHit: 55, isBoss: true, spinEvery: 7, spinSeconds: 2, spinSpeed: 1.6 },
    // The Sludge Leviathan: the final boss of The Swamp (wave 20). Every diveEvery seconds it dives under the sludge for diveSeconds
    // (nothing can hit it, and it swims diveSpeed times faster). When it comes back up, towers within sludgeRadius squares attack sludgeSlow
    // (50%) slower for sludgeSeconds. Water Frogs do frogTimes damage to it. fixedHealth: exactly this much health on Normal.
    sludgeleviathan: { name: "Sludge Leviathan", health: 5000, speed: 0.95, leaves: 250, points: 2500, baseHit: 80, isBoss: true, fixedHealth: true,
                       diveEvery: 7, diveSeconds: 2.5, diveSpeed: 1.8, sludgeRadius: 2.5, sludgeSlow: 0.5, sludgeSeconds: 3, frogTimes: 2 },
    // The Pharaoh Machine: the final boss of The Lost Pyramid (wave 20). Every summonEvery seconds it raises summonCount Mummy Bots behind it.
    // Every shieldEvery seconds (after its last shield breaks) it gets a golden shield with shieldHp health that blocks all damage.
    // At half health it wraps up every tower within wrapRadius squares, so they can't attack for wrapSeconds.
    pharaohmachine: { name: "Pharaoh Machine", health: 7000, speed: 0.85, leaves: 300, points: 3000, baseHit: 90, isBoss: true, fixedHealth: true,
                      summonEvery: 8, summonCount: 2, summonType: "mummy", shieldEvery: 10, shieldHp: 800, wrapRadius: 3, wrapSeconds: 3 },
    // The Thunder Titan: the final boss of the Eye of the Storm (wave 30). Its storm armor: landTowerTimes / flyingTowerTimes (below). Every strikeEvery seconds it calls lightning
    // down on strikeTowers towers within strikeRadius squares, stunning them for strikeSeconds. fixedHealth: exactly this much health on Normal.
    thundertitan: { name: "Thunder Titan", health: 75000, speed: 0.9, leaves: 300, points: 4000, baseHit: 100, isBoss: true, fixedHealth: true, strikeEvery: 6, strikeTowers: 2, strikeRadius: 5, strikeSeconds: 2.5,
                    landTowerTimes: 0.5, flyingTowerTimes: 2 },   // land towers do half damage to it; flying towers (Owl, Night Owl, Dragon, Pegasus, Phoenix) do double
    // ---- more sky robots ----
    // Balloon Bot: floats over everything under a hot-air balloon (only towers that hit flying robots can reach it).
    // Pop the balloon and its pilot (dropType) crashes onto the closest bit of road and keeps walking.
    balloonbot:  { name: "Balloon Bot", health: 90, speed: 1.6, leaves: 8, points: 25, flying: true, baseHit: 8, dropType: "balloonpilot" },
    balloonpilot: { name: "Balloon Pilot", health: 70, speed: 2.2, leaves: 6, points: 20 },
    // Sky Blimp (a Boss): a huge armored airship. Every troopEvery seconds it drops troopCount Paratroopers onto random spots on the road.
    skyblimp:    { name: "Sky Blimp", health: 4200, speed: 0.55, leaves: 200, points: 800, baseHit: 60, isBoss: true, flying: true, troopEvery: 5, troopCount: 2, troopType: "paratrooper" },
    paratrooper: { name: "Paratrooper", health: 60, speed: 2.0, leaves: 2, points: 10 },
    // Plank Layer: carries a stack of planks. Where the road loops back close to itself (within bridgeReach squares), it builds a
    // shortcut bridge that skips bridgeMinSkip to bridgeMaxSkip squares of road. Every robot behind it uses the shortcut for bridgeSeconds.
    // ---- Sunken Kingdom robots (World 2) ----
    // Sub Bot: a little armored submarine. Its steel nose cone blocks frontArmor of the damage from towers in front of it.
    subbot:    { name: "Sub Bot", health: 260, speed: 1.3, leaves: 16, points: 45, frontArmor: 0.5 },
    // Jelly Drone: a glowing robot jellyfish that floats over everything (only towers that hit flying robots can reach it).
    // Every zapEvery seconds it zaps the closest tower within zapRadius squares, stunning it for zapSeconds.
    jellybot:  { name: "Jelly Drone", health: 60, speed: 2.2, leaves: 10, points: 30, flying: true, baseHit: 6, zapEvery: 5, zapRadius: 1.5, zapSeconds: 1.2 },
    // Torpedo Bot: every dashEvery seconds its propeller kicks in and it shoots forward dashSpeed times faster for dashSeconds.
    torpedo:   { name: "Torpedo Bot", health: 80, speed: 2.6, leaves: 9, points: 30, dashEvery: 3, dashSeconds: 0.6, dashSpeed: 3 },
    // Puffer Bot (Coral Reef miniboss): every time it loses puffEveryPart of its health, it puffs up for puffSeconds: it takes puffDamageTimes
    // damage and shoots spikes that stop towers within spikeRadius squares from attacking for spikeStun seconds.
    pufferbot: { name: "Puffer Bot", health: 2100, speed: 1.0, leaves: 160, points: 650, baseHit: 50, isBoss: true,
                 puffEveryPart: 0.15, puffSeconds: 3, puffDamageTimes: 0.5, spikeRadius: 2, spikeStun: 1.2 },
    // Sea Turtle Fortress (Kelp Forest miniboss): slow and huge. Every troopEvery seconds troopCount Clankers pop out of the factory on its shell.
    // Every time it loses shellEveryPart of its health, it hides in its shell for shellSeconds (it stops, and nothing can hurt it).
    seaturtle: { name: "Sea Turtle Fortress", health: 4200, speed: 0.55, leaves: 220, points: 900, baseHit: 70, isBoss: true,
                 shellEveryPart: 0.2, shellSeconds: 3, troopEvery: 6, troopCount: 2, troopType: "clanker", troopNear: true, troopText: "Clankers!" },
    // Titan Clam (the boss of the Giant Clam Bay): shuts its shell (can't be hurt), fires pearls that knock out towers, and spits out Clam Bots.
    clamtitan:   { name: "Titan Clam", health: 30000, speed: 0.5, leaves: 400, points: 5000, baseHit: 110, isBoss: true, fixedHealth: true,
                   shutEvery: 8, shutSeconds: 3, pearlEvery: 6, pearlRadius: 3, pearlCount: 2, pearlSeconds: 2.5,
                   troopEvery: 7, troopCount: 2, troopType: "clambot", troopNear: true, troopText: "Clam Bots!" },
    // ---- More Sunken Kingdom robots ----
    crabclaw:    { name: "Crab Claw Bot", health: 300, speed: 1.1, leaves: 18, points: 50, clawBlockEvery: 2.5 },   // its claws block one whole hit every clawBlockEvery seconds
    clambot:     { name: "Clam Bot", health: 380, speed: 1.0, leaves: 16, points: 50, shutEvery: 4, shutSeconds: 1.8, pearlLeaves: 20 },   // shuts tight (can't be hurt); its pearl gives bonus leaves
    starfish:    { name: "Starfish Bot", health: 300, speed: 1.1, leaves: 16, points: 45, splitInto: 5, splitType: "starlet", reformSeconds: 5 },   // splits; pieces left after reformSeconds come back together
    starlet:     { name: "Starfish Piece", health: 45, speed: 1.5, leaves: 3, points: 8 },
    // ---- Pirate Waters robots ----
    piratebot:   { name: "Pirate Bot", health: 420, speed: 1.3, leaves: 20, points: 55, stealLeaves: 40 },   // reaching the treehouse it also steals Maple Leaves
    kegbot:      { name: "Powder Keg Bot", health: 280, speed: 1.2, leaves: 18, points: 50, blastRadius: 1.6, blastSeconds: 2.5 },   // explodes when destroyed, knocking out towers near it
    parrotbot:   { name: "Parrot Drone", health: 160, speed: 1.8, leaves: 12, points: 40, flying: true, baseHit: 8 },
    skelebot:    { name: "Skeleton Bot", health: 360, speed: 1.4, leaves: 18, points: 50, rebuildPart: 0.5 },   // the first time it's destroyed it rebuilds itself with this much health
    ghostbot:    { name: "Ghost Bot", health: 340, speed: 1.35, leaves: 18, points: 50, shutEvery: 3.5, shutSeconds: 1.6, shutText: "Boo!" },   // fades away (can't be hit) every few seconds
    ghostcaptain: { name: "The Ghost Captain", health: 45000, speed: 0.55, leaves: 450, points: 7000, baseHit: 130, isBoss: true, fixedHealth: true,
                   shutEvery: 7, shutSeconds: 2.2, shutText: "BOO!", troopEvery: 6, troopCount: 3, troopType: "ghostbot", troopNear: true, troopText: "Ghost crew!" },
    // ---- Water bosses ----
    rayqueen:    { name: "Electric Ray Queen", health: 15000, speed: 0.9, leaves: 170, points: 700, baseHit: 50, isBoss: true, fixedHealth: true, zapEvery: 4, zapRadius: 2.5, zapSeconds: 1.8, zapChain: 4, chainReach: 2 },   // mini-boss: chain zaps towers
    captainbarnacle: { name: "Captain Barnacle", health: 35000, speed: 0.5, leaves: 420, points: 6000, baseHit: 120, isBoss: true, fixedHealth: true,
                   pearlEvery: 6, pearlRadius: 3, pearlCount: 3, pearlSeconds: 2, pearlText: "Cannon fire!", troopEvery: 7, troopCount: 2, troopType: "barnaclebot", troopNear: true, troopText: "Barnacles!" },
    // ---- The Abyss robots ----
    lanternbot:  { name: "Lantern Fish Bot", health: 650, speed: 1.15, leaves: 26, points: 70, zapEvery: 5, zapRadius: 2, zapSeconds: 1.5 },   // its lantern flashes and stuns a tower
    gulperbot:   { name: "Gulper Eel Bot", health: 700, speed: 1.2, leaves: 26, points: 70, dashEvery: 3.5, dashSeconds: 0.7, dashSpeed: 2.6 },   // lunges forward
    squidbot:    { name: "Giant Squid Bot", health: 950, speed: 0.9, leaves: 32, points: 85, inkEvery: 5, inkRadius: 2.2, inkSeconds: 2.5 },   // ink blinds towers
    isopodbot:   { name: "Isopod Bot", health: 1300, speed: 0.75, leaves: 36, points: 95, shutEvery: 4.5, shutSeconds: 1.8, shutText: "Roll up!" },   // rolls into an armored ball
    phantomjelly: { name: "Phantom Jelly", health: 320, speed: 1.5, leaves: 16, points: 45, flying: true, baseHit: 10, shutEvery: 4, shutSeconds: 1.2, shutText: "Fade!" },   // flies, and fades away
    leviathan:   { name: "The Abyssal Leviathan", health: 90000, speed: 0.45, leaves: 800, points: 16000, baseHit: 250, isBoss: true, fixedHealth: true,
                   burrowEvery: 9, burrowSeconds: 2.5, burrowText: "Into the dark!", inkEvery: 6, inkRadius: 3, inkSeconds: 3, inkText: "Ink storm!",
                   troopEvery: 8, troopCount: 2, troopType: "squidbot", troopNear: true, troopText: "Squids!" },
    // ---- Lost Atlantis robots ----
    guardbot:    { name: "Atlantean Guard", health: 600, speed: 1.1, leaves: 24, points: 65, clawBlockEvery: 2.5 },   // its shield blocks a whole hit every few seconds
    marblebot:   { name: "Marble Golem", health: 1100, speed: 0.7, leaves: 32, points: 85, shutEvery: 5, shutSeconds: 2, shutText: "Stone!" },   // turns to stone (can't be hurt) every few seconds
    crystalbot:  { name: "Crystal Bot", health: 520, speed: 1.15, leaves: 24, points: 65, splitInto: 3, splitType: "shardbot" },   // shatters into flying shards
    shardbot:    { name: "Crystal Shard", health: 120, speed: 2.2, leaves: 4, points: 12, flying: true, baseHit: 5 },
    seahorsebot: { name: "Seahorse Knight", health: 400, speed: 1.6, leaves: 22, points: 60, dashEvery: 3, dashSeconds: 0.8, dashSpeed: 2.4 },   // gallops forward in bursts
    tritonbot:   { name: "Trident Thrower", health: 560, speed: 1.1, leaves: 26, points: 70, pearlEvery: 7, pearlRadius: 2.2, pearlCount: 2, pearlSeconds: 1.5, pearlText: "Trident!" },   // knocks out towers near it
    sunkenking:  { name: "The Sunken King", health: 70000, speed: 0.5, leaves: 600, points: 12000, baseHit: 200, isBoss: true, fixedHealth: true,
                   shutEvery: 9, shutSeconds: 2.5, shutText: "Royal Shield!", troopEvery: 7, troopCount: 3, troopType: "guardbot", troopNear: true, troopText: "Guards!",
                   pearlEvery: 6, pearlRadius: 3, pearlCount: 4, pearlSeconds: 2, pearlText: "Trident storm!" },
    // ---- Volcanic Vents robots ----
    steambot:    { name: "Steam Bot", health: 400, speed: 1.25, leaves: 20, points: 55, inkEvery: 5, inkRadius: 1.8, inkSeconds: 2.5, inkText: "Steamed!", inkCols: ["#f0f4f8", "#c8d0d8"] },   // steam blinds towers near it
    wormbot:     { name: "Tube Worm Bot", health: 460, speed: 1.2, leaves: 20, points: 55, burrowEvery: 4, burrowSeconds: 1.8 },   // burrows into the sea floor (can't be hit)
    magmacrab:   { name: "Magma Crab", health: 540, speed: 1.0, leaves: 22, points: 60, waterTimes: 2, clawBlockEvery: 3 },   // fire-proof, frogs hit extra hard, claws block hits
    smokerbot:   { name: "Smokestack Bot", health: 500, speed: 1.05, leaves: 22, points: 60, smokeEvery: 6, smokeRadius: 2, smokeSeconds: 2.5 },   // its smoke hides the robots around it
    magmaserpent: { name: "The Magma Serpent", health: 60000, speed: 1.0, leaves: 500, points: 9000, baseHit: 150, isBoss: true, fixedHealth: true,
                   burrowEvery: 8, burrowSeconds: 2.5, pearlEvery: 6, pearlRadius: 2.5, pearlCount: 3, pearlSeconds: 2, pearlText: "Lava bomb!", splitInto: 4, splitType: "magmacube" },
    octobot:     { name: "Octo-Bot", health: 340, speed: 1.15, leaves: 20, points: 55, inkEvery: 6, inkRadius: 1.8, inkSeconds: 3 },   // ink blinds towers near it
    eelbot:      { name: "Electric Eel Bot", health: 260, speed: 1.6, leaves: 18, points: 50, zapEvery: 7, zapRadius: 2, zapSeconds: 1.5, zapChain: 4, chainReach: 1.6 },   // the zap jumps between towers that are close together
    hermitbot:   { name: "Hermit Bot", health: 240, speed: 1.0, leaves: 14, points: 40, splitInto: 1, splitType: "hermitkid" },
    hermitkid:   { name: "Hermit (no shell)", health: 90, speed: 2.0, leaves: 8, points: 20 },   // twice as fast as the Hermit Bot
    anglerbot:   { name: "Anglerfish Bot", health: 420, speed: 1.0, leaves: 22, points: 60, lure: true },   // towers that can reach it attack it first
    barnaclebot: { name: "Barnacle Bot", health: 280, speed: 1.0, leaves: 18, points: 50, barnacleEvery: 8, barnacleRadius: 1.5, barnacleHealth: 150, barnacleSlow: 0.5, barnacleSeconds: 12 },   // barnacles make towers attack slower
    mantabot:    { name: "Manta Ray Bot", health: 320, speed: 1.6, leaves: 18, points: 50, flying: true, baseHit: 10 },
    // Diver Bot (Shipwreck Cove): an old brass diving suit. Really tough and slow. Every anchorEvery seconds it throws its anchor onto the
    // closest tower within anchorRadius squares, pinning it so it can't attack for anchorSeconds.
    divebot:   { name: "Diver Bot", health: 520, speed: 0.95, leaves: 24, points: 70, anchorEvery: 7, anchorRadius: 1.6, anchorSeconds: 2.5 },
    // The Mecha Megalodon: the final boss of The Sunken City (wave 30). Every dashEvery seconds it charges forward, and every
    // troopEvery seconds it fires troopCount Torpedo Bots out of its mouth. fixedHealth: exactly this much health on Normal.
    megalodon: { name: "Mecha Megalodon", health: 80000, speed: 0.85, leaves: 400, points: 6000, baseHit: 120, isBoss: true, fixedHealth: true,
                 dashEvery: 6, dashSeconds: 1, dashSpeed: 2.5, troopEvery: 7, troopCount: 2, troopType: "torpedo", troopNear: true },
    planklayer:  { name: "Plank Layer", health: 180, speed: 1.5, leaves: 14, points: 40, bridgeReach: 3.3, bridgeMinSkip: 4, bridgeMaxSkip: 9, bridgeSeconds: 10 },
    starchunk:     { name: "Star Chunk", health: 110, speed: 1.8, leaves: 0, points: 20 },
    icechunk:     { name: "Ice Chunk", health: 90, speed: 1.6, leaves: 6, points: 15 },
    // The Blizzard King: the final boss of Blizzard Peak (the last wave is just him).
    // fixedHealth: his health is exactly this on Normal (the level and late waves don't make him tougher; Easy/Hard/Nightmare still do).
    blizzardking: { name: "Blizzard King", health: 15000, speed: 1, leaves: 260, points: 3000, baseHit: 100, isBoss: true, fixedHealth: true, rangeShrink: 0.3 },
    // Lava-level Bosses:
    pillartitan:  { name: "Pillar Titan", health: 2200, speed: 0.7, leaves: 170, points: 600, baseHit: 45, isBoss: true, slamEvery: 8 },
    magmaking:    { name: "Magma Cube King", health: 1800, speed: 0.8, leaves: 160, points: 550, baseHit: 40, isBoss: true, splitInto: 2, splitType: "magmacube" },
    magmacube:    { name: "Magma Cube", health: 300, speed: 1.2, leaves: 20, points: 60, baseHit: 15, splitInto: 2, splitType: "magmasmall" },   // what the King splits into
    magmasmall:   { name: "Small Magma Cube", health: 70, speed: 1.9, leaves: 5, points: 15 },
    volcanoheart: { name: "Volcano Heart", health: 10000, speed: 0.6, leaves: 250, points: 900, baseHit: 60, isBoss: true, healPerSecond: 25,   // heals on the lava squares of the road
                    noSlow: true,             // Wizard Time Warps and Water Frog slows don't affect it (Freeze still does)
                    finalQuakeSeconds: 1 },   // on the final wave, the screen shakes this long before it rises
  },

  // ---------------- ABILITIES ----------------
  // Special powers on the button beside the board. Tap the button, then tap where it should land.
  abilities: {
    // Add burnDamagePerSecond + burnSeconds to set robots on fire, or cooldownSeconds to make it wait between uses.
    fireball: { name: "Mega Fireball", cost: 300, damage: 500, radius: 1.6 },
    // Freeze: every robot in the circle (even Bosses and flying ones) stops moving for this many seconds.
    freeze:   { name: "Freeze", cost: 100, seconds: 5, radius: 1.6 },
  },

  // ---------------- COMING SOON LEVELS ----------------
  // These show on the level picker as locked "Coming soon" cards. They can't be played yet.
  comingSoon: [],

  // ---------------- THE SERPENT'S SHOP ----------------
  // The secret shop you reach by tapping the serpent hiding behind a tree on the save slot screen.
  // Each item costs Golden Acorns. Add items like this (they don't do anything in the game yet):
  //   dragonScale: { name: "Dragon Scale", cost: 50, about: "A shiny scale. Something might need it someday." },
  serpentShop: {
    // unlock: true = you buy it once and keep it. picture = which picture shows on the shelf. shelf = which shelf it sits on.
    // acornTimes: once you own it, every Golden Acorn that drops counts this many times.
    acorndoubler: { name: "Golden Acorn Doubler", cost: 150, unlock: true, shelf: 1, picture: "acorndoubler", acornTimes: 2, about: "Every Golden Acorn that drops counts twice: you get 2 instead of 1! Works on every level, for this save slot." },
    // maxHeld: you can carry up to this many at a time. Opening the Mystery Box uses one up, then you can buy another.
    mysterykey: { name: "Mystery Key", cost: 250, maxHeld: 30, bulk: 10, holdingText: "You have 30 keys: that's the most you can carry!", shelf: 2, picture: "mysterykey", about: "A glowing golden key. It opens the Mystery Box on the Upgrades page…",
                  holdingText: "You have one! Use it on the Mystery Box (Upgrades page)." },
    hydra: { name: "Hydra", cost: 300, unlock: true, shelf: 3, picture: "hydra", about: "A three-headed serpent tower! Unlock it and it joins your towers in every level. Each head fires a venom laser at a different robot." },
  },
  // The Mystery Box on the Upgrades page. It needs the Mystery Key from the Serpent's Shop.
  mysteryBox: { name: "Mystery Box", about: "Locked tight. Only a Mystery Key can open it. Maybe someone hiding nearby sells one…",
                openedAbout: "The box creaked open and light poured out! Buy another Mystery Key to open it again.",
                // What can come out of the box. chance = how likely each one is (they don't have to add up to 100).
                prizes: {
                  acorns:    { chance: 0, min: 200, max: 600 },    // Acorn Pouch: gone from the box. Once every Pet is found, the Pet chance goes to the tower jackpots (then to Tower Skins)
                  skin:      { chance: 16.5 },                      // Tower Skin: a new look for one of your towers (Candy, Lava, Metal, Crystal, Toxic, Golden, Shadow or the Mythic Galaxy: see goldSkinWeight and the skin weights)
                  pet:       { chance: 12 },                        // Pet: a little critter that follows you around the board and picks up maple leaves
                  mimic:     { chance: 8, taps: 12, seconds: 6, consolation: 50 },   // Box Mimic! Tap it taps times in seconds seconds to win 2 prizes (or it runs off and drops consolation Golden Acorns)
                  phoenix:   { chance: 15 },                        // JACKPOT: the Phoenix tower (only once)
                  kraken:    { chance: 15 },                        // JACKPOT #2: the Kraken tower (only once)
                },
                goldSkinWeight: 20 },   // how likely a Tower Skin is to be Golden (Rare) (the other skins: Candy 30, Lava 24, Metal 21, Crystal 10 (Epic), Toxic 12, Shadow 5, Galaxy 1.5 (Mythic))
  unlockAllPlayers: ["Ryan_Chang", "Dadbot"],   // these players get an "unlock all World 1 levels" screen after they lose a level
  sunkenKingdomStars: 90,   // stars you need in World 1 (all levels and difficulties added up) to travel to the Sunken Kingdom (and beat the Eye of the Storm on Normal or harder)
  // Skin buffs: the skin a tower is wearing makes it stronger. (Rarer skins get bigger buffs.)
  skinBuffs: {
    candy:   { name: "Sugar Rush", about: "Attacks 15% faster.", speedTimes: 1.15 },
    lava:    { name: "Burn", about: "Hits set robots on fire, burning for 40% more damage over 3 seconds.", burnSeconds: 3, burnPart: 0.4 },
    metal:   { name: "Steel Coat", about: "Can't be zapped, stunned, frozen, slimed, inked, barnacled or trapped by robots, and hits 15% harder.", steel: true, damageTimes: 1.15 },
    gold:    { name: "Lucky", about: "Robots it destroys drop 3 extra Maple Leaves, and Golden Acorns drop 35% more often.", bonusLeaves: 3, acornTimes: 1.35 },
    toxic:   { name: "Poison", about: "Hits 10% harder, poisons robots for 70% more damage over 4 seconds, and slows them 25%.", damageTimes: 1.1, poisonSeconds: 4, poisonPart: 0.7, slowBy: 0.25, slowSeconds: 2 },
    crystal: { name: "Crystal Lens", about: "Reaches 1.5 squares farther, can see Hiders, hits 25% harder and attacks 10% faster.", rangePlus: 1.5, vision: true, damageTimes: 1.25, speedTimes: 1.1 },
    shadow:  { name: "Shadow Strike", about: "Sees Hiders, hits 35% harder, attacks 10% faster, and slows robots 45%.", vision: true, damageTimes: 1.35, speedTimes: 1.1, slowBy: 0.45, slowSeconds: 2 },
    galaxy:  { name: "Cosmic Power", about: "Does double damage, attacks 15% faster, reaches half a square farther, and sees Hiders.", damageTimes: 2, speedTimes: 1.15, rangePlus: 0.5, vision: true },
  },

  // Team skin upgrades: when this skin is EQUIPPED on teamSkinCount (7) different towers, you get this for the whole level. (minTowers is no longer used.)
  mapPixelSize: 1,   // how chunky the world maps' pixels are (bigger = more pixelated, 1 = smooth)
  owlPushMax: 10,   // the most squares Owl wind can push one robot back in its whole life (so robots can't get stuck forever)
  world2BossHealth: 4,   // every boss and mini-boss in World 2 (underwater) has this many times its normal health
  teamSkinCount: 7,   // a team power is on (for the whole level) when this many DIFFERENT towers have that skin equipped
  skinSets: {
    candy:   { name: "Sugar Storm", icon: "🍬", color: "#ff9ad8", about: "Every wave starts with a candy shower that gives you 25 bonus Maple Leaves.", minTowers: 4, leaves: 25 },
    gold:    { name: "Treasure Rain", icon: "💰", color: "#ffd34d", about: "Robots drop double Golden Acorns.", minTowers: 4, acornTimes: 2 },
    metal:   { name: "Metal Barrier", icon: "🛡️", color: "#dfe6ee", about: "At the start of every wave, a steel barrier blocks the road near your treehouse. Robots have to stop and break through it.", minTowers: 4, health: 400, healthPerWave: 60 },
    toxic:   { name: "Toxic Flood", icon: "☣️", color: "#9aff6a", about: "The road turns into toxic sludge: robots on it move 25% slower and are slowly poisoned (1% of their max health every second).", minTowers: 4, slowBy: 0.25, poisonPart: 0.01, poisonMax: 40 },
    lava:    { name: "Eruption", icon: "🌋", color: "#ffb347", about: "Every 15 seconds a volcano bursts out of the ground and rains lava on 6 robots: 80 damage, and they burn for 3 seconds.", minTowers: 4, every: 15, blobs: 6, damage: 80, burnSeconds: 3, burnDps: 30 },
    crystal: { name: "Prism Beam", icon: "🌈", color: "#bfefff", about: "Every 10 seconds, rainbow beams link your towers AND every tower fires a rainbow ray at the closest robot. Every robot hit takes 150 damage plus 5% of its max health (up to 900) and is dazzled: 30% slower for 2 seconds.", minTowers: 4, every: 10, damage: 150, part: 0.05, max: 900, width: 0.6, slowBy: 0.3, slowSeconds: 2 },
    shadow:  { name: "Eclipse", icon: "🌑", color: "#d8c4ff", about: "Once per wave, tap the Eclipse button to black out the sky for 5 seconds: every robot freezes in fear and towers hit 50% harder in the dark.", minTowers: 4, seconds: 5, damageTimes: 1.5 },
    galaxy: { name: "Shooting Stars & Cosmic Force", icon: "🌌", color: "#e8d8ff", about: "Every 8 seconds during a wave, a shooting star falls on the strongest robot for 2,500 damage. PLUS the Cosmic Force button: once per wave, push every robot on the screen all the way back to the start and hit each one for 150 damage plus 5% of its max health (up to 1,000).", forceDamage: 150, forcePart: 0.05, forceMax: 1000, minTowers: 4, starEvery: 8, starDamage: 2500 },   // each shooting star hits for starDamage
  },
  serpentShopSlots: 3,   // how many shelves the shop shows (empty ones say "Coming soon")

  // ---------------- MORE SECRET SHOPS ----------------
  // The Night Owl: wait on the title screen and night falls; tap the glowing eyes in the old tree.
  nightOwl: { waitSeconds: 20, duskSeconds: 5, shelves: 3 },
  titleBats: { everySeconds: [4, 8] },   // a bat flies across the title screen every 4 to 8 seconds   // seconds of waiting before dusk, how long night takes to fall, shelves in the shop
  nightOwlShop: {
    // Add items here, just like the Serpent's Shop (name, cost, about, picture, shelf, unlock).
    // needs: the Wolf can only be bought after beating Blizzard Peak on Hard or Nightmare
    wolf: { name: "Wolf", cost: 700, unlock: true, shelf: 1, picture: "wolf", needs: { level: "blizzard", difficulties: ["hard", "nightmare"], text: "Beat Blizzard Peak on Hard or Nightmare first" }, about: "A snarling wolf tower with glowing red eyes! It hits as hard as a Fire Dragon, and every Wolf next to it adds 15 damage to each of its attacks. Unlock it and it joins your towers in every level." },
    nightowl: { name: "Night Owl", cost: 600, unlock: true, shelf: 2, picture: "nightowl", about: "My cousin, a patient hunter of the night! It starts out weak, but it gets stronger every wave, and its last upgrade is really, really strong. Unlock it and it joins your towers in every level." },
    wolfhowl: { name: "Wolf Howl", cost: 1000, unlock: true, shelf: 3, picture: "wolf", about: "A howl under the full moon! Every Wolf's first upgrade is free, in every level, forever." },
  },
  // The Hermit Crab: on these levels, between waves, a bump sometimes moves in the sand. Tap it!
  // The Moon Cat: a sleepy cat hiding behind the Moon in the sky of the world map. Tap the Moon 3 times to wake it up and open its shop.
  moonCat: { taps: 3, shelves: 3, focusChance: 0.75, luckyCharmTimes: 1.25 },   // focusChance: how often the Star Compass sends a skin to your focused tower
  moonCatShop: {
    galaxywish: { name: "Galaxy Wish", cost: 3000, shelf: 1, picture: "moonwish", about: "Make a wish on a shooting star: one of your towers (that doesn't have it yet) gets the Mythic Galaxy skin! Buy it again for another tower." },
    starcompass: { name: "Star Compass", cost: 2000, unlock: true, shelf: 2, picture: "starcompass", about: "Pick one tower on the Skins page: skins from the Mystery Box go to that tower 3 times out of 4, forever. (Change towers any time.)" },
    luckycharm: { name: "Lucky Cat Charm", cost: 1500, unlock: true, shelf: 3, picture: "catcharm", about: "A waving lucky cat: Golden Acorns drop 25% more often on every level, forever." },
  },
  hermitCrab: { levels: ["beach"], chance: 0.5, shelves: 4 },   // chance = how often the bump shows up in each break between waves
  hermitCrabShop: {
    // Treasures from the bottom of the sea. "unlock" items are bought once; bottles can be bought again and again.
    shellarmor: { name: "Shell Armor", cost: 1000, unlock: true, shelf: 1, picture: "shellarmor", about: "A big tough shell for your treehouse: +15 max health in every level, forever." },
    bottle: { name: "Message in a Bottle", cost: 40, shelf: 2, picture: "bottle", about: "Before a wave, tap the bottle button next to the board: it pops open with 150 Maple Leaves inside! Each bottle works once." },
    clawsharpener: { name: "Crab Claw Sharpener", cost: 250, unlock: true, shelf: 3, picture: "crab", about: "Sharper claws for every Crab you build: Crabs do 50% more damage, forever." },
    shells: { name: "Seashell Collection", cost: 800, unlock: true, shelf: 4, picture: "seashell", about: "Seashells start washing up on the Beach between waves: tap them to collect them! Find all 5 kinds and trade the set back to me for 250 Golden Acorns." },
  },
  // Seashell Collection: on these levels, between waves, a shell washes up this often (and stays this many seconds).
  seashells: { levels: ["beach"], chance: 0.6, staySeconds: 14, setPrize: 250, kinds: ["Scallop", "Conch", "Spiral Shell", "Clam", "Sand Dollar"] },
  bottleLeaves: 150,          // Maple Leaves in a Message in a Bottle
  shellArmorHealth: 15,       // extra max health from Shell Armor
  clawSharpenerTimes: 1.5,    // Crab damage with the Crab Claw Sharpener (1.5 = 50% more)
  // ---------------- WORLD 2 SECRET SHOPS ----------------
  // The Skeleton Merchant: on Skull Island Lagoon, between waves, the giant skull rock's eyes sometimes glow faintly for a moment. Tap the skull!
  skeletonMerchant: { level: "skullisland", chance: 0.3, shelves: 3 },   // chance: how often he is home between waves
  skeletonShop: {
    bonearmor: { name: "Bone Armor", cost: 900, unlock: true, shelf: 1, picture: "bones", about: "Armor made of old whale bones for your treehouse: +10 max health in every level, forever." },
    doubloon: { name: "Cursed Doubloon", cost: 1200, unlock: true, shelf: 2, picture: "doubloon", about: "A cursed pirate coin that turns the pirates' tricks against them, forever: Pirate Bots can't steal your Maple Leaves, Skeleton Bots can't put themselves back together, Powder Kegs can't knock out your towers, every robot in Pirate Waters drops 25% more Maple Leaves, and all towers cost 25% less to build on every level!" },
    grog: { name: "Bottle of Grog", cost: 60, shelf: 3, picture: "grog", maxHeld: 5, about: "Your next game starts with 200 extra Maple Leaves (used up by itself when a game starts). Carry up to 5." },
  },
  doubloonLeaves: 0.25,
  doubloonCheaper: 0.25,     // towers cost this much less to build with the Cursed Doubloon      // extra Maple Leaves from robots in Pirate Waters with the Cursed Doubloon
  boneArmorHealth: 10,       // extra max health from Bone Armor
  grogLeaves: 200,           // Maple Leaves from a Bottle of Grog
  // The Bone Vault: a secret shop INSIDE the Skeleton Merchant's shop. Poke the gold buttons on his coat 3 times.
  boneVault: { shelves: 3 },
  boneVaultShop: {
    compass: { name: "Cursed Compass", cost: 4000, unlock: true, shelf: 1, picture: "compass", about: "It always points to the robots' weak spots: all your towers do 10% more damage on EVERY level, forever." },
    bonewall: { name: "Bone Wall", cost: 3500, unlock: true, shelf: 2, picture: "bones", about: "A wall of old bones around your treehouse: it heals 2 health after every wave, on every level, forever." },
    hoard: { name: "Pirate King's Hoard", cost: 5000, unlock: true, shelf: 3, picture: "goldpile", about: "The greatest treasure in the sea: you get 50% more Golden Acorns from everything, forever." },
  },
  compassDamage: 0.1,        // extra tower damage from the Cursed Compass
  boneWallHeal: 2,           // treehouse health healed after every wave by the Bone Wall
  hoardAcornTimes: 1.5,      // Golden Acorns multiplier from the Pirate King's Hoard
  // The Ghost Pirate's Locker: on The Ghost Ship, between waves, the ship's wheel sometimes spins by itself. Tap it!
  ghostLocker: { level: "ghostship", chance: 0.5, shelves: 3 },
  ghostLockerShop: {
    lantern: { name: "Ghost Lantern", cost: 1500, unlock: true, shelf: 1, picture: "ghostlantern", about: "Its green light finds hiding ghosts: Ghost Bots and the Ghost Captain fade away for only half as long. Forever!" },
    spyglass: { name: "Captain's Spyglass", cost: 1000, unlock: true, shelf: 2, picture: "spyglass", about: "See far across the sea: every tower gets 10% more range on underwater levels, forever." },
    davyjones: { name: "Davy Jones' Treasure", cost: 2500, unlock: true, shelf: 3, picture: "treasure", about: "Every Boss and mini-boss you beat drops 3 Golden Acorns instead of 1, on every level, forever." },
  },
  spyglassTimes: 1.1,        // tower range on underwater levels with the Captain's Spyglass
  davyJonesAcorns: 3,        // Golden Acorns from each Boss with Davy Jones' Treasure
  // The Sea Witch: a tiny glowing cave at the bottom of the World 2 map. Tap it 3 times.
  seaWitch: { taps: 3, shelves: 3 },
  seaWitchShop: {
    deeppotion: { name: "Potion of the Deep", cost: 1800, unlock: true, shelf: 1, picture: "potion_deep", about: "All your towers do 15% more damage on underwater levels, forever." },
    siren: { name: "Siren's Song", cost: 2200, unlock: true, shelf: 2, picture: "sirenshell", about: "A sleepy magic song: robots move 10% slower on underwater levels, forever." },
    plenty: { name: "Potion of Plenty", cost: 1600, unlock: true, shelf: 3, picture: "potion_plenty", about: "A potion that never runs out: start every level with 100 extra Maple Leaves, forever." },
  },
  deepPotionTimes: 1.15,     // tower damage on underwater levels with the Potion of the Deep
  sirenSlow: 0.9,            // robot speed on underwater levels with the Siren's Song
  plentyLeaves: 100,         // extra Maple Leaves at the start of every level with the Potion of Plenty
  // The Defector Robot: a robot who switched to nature's side. On the Enemies page, one robot card (this one) has a loose screw: tap it!
  defector: { card: "clanker", shelves: 3 },
  defectorShop: {
    // Stolen robot tech. "unlock" items are bought once; the battery can be bought again and again.
    hacked: { name: "Hacked Robot", cost: 450, unlock: true, shelf: 1, picture: "hacked", about: "A Clanker the Defector reprogrammed to fight for nature! Its laser zaps robots (even flying ones), and some zaps hack a robot so it walks backward. Unlock it and it joins your towers in every level." },
    blueprint: { name: "Factory Blueprint", cost: 350, unlock: true, shelf: 2, picture: "blueprint", about: "The robots' secret plans! Now you know where to hit them: every robot drops 10% more Maple Leaves, in every level, forever." },
    battery: { name: "Overcharge Battery", cost: 60, shelf: 3, picture: "battery", about: "During a game, tap a tower and press Overcharge: it attacks twice as fast for a whole wave. Each battery works once, and you can buy as many as you like." },
  },

  // The Leaf Vacuum: the Defector's secret item, hidden way down at the bottom of his shop (keep scrolling!).
  // It sucks up the Maple Leaves that pop up on the grass for you. costs: buy it, then 2 upgrades (Golden Acorns).
  // collect: how much of each leaf's value it gets at each level (0.5 = half). waitSeconds: how long a leaf sits before it gets
  // vacuumed, so you can still tap it yourself for the full value.
  leafVacuum: { name: "Leaf Vacuum", costs: [500, 750, 1000], collect: [0.5, 0.75, 1], waitSeconds: 1.2 },

  // Leaderboard resets: a level's leaderboard only counts scores from after this time (UTC).
  // The old scores aren't deleted. Remove a line to bring that level's old scores back.
  leaderboardResets: {
    meadow: "2026-10-29T22:58:28Z",
    forest: "2026-10-29T22:58:28Z",
  },

  // ---------------- PERMANENT UPGRADES ----------------
  // Golden Acorns only come from robots dropping them (see acornDropChance on each level).
  acornsFromWave: 3,   // robots only drop Golden Acorns from this wave on (3 = starting on wave 3)
  bossDropsAcorn: true,   // every Boss you defeat always drops a Golden Acorn (any wave, any level)
  // Spend them on the Upgrades page.
  permanentUpgrades: {
    startLeaves: { name: "Bigger Leaf Pile",  about: "Start every game with 25 more Maple Leaves.", per: 25,   costs: [10, 20, 30, 45, 60] },
    damage:      { name: "Stronger Towers",   about: "All towers deal 5% more damage.",            per: 0.05, costs: [15, 30, 45, 65, 90] },
    baseHealth:  { name: "Tougher Tree",      about: "Your Base gets 10 more health.",              per: 10,   costs: [20, 40, 70] },
    cheaper:     { name: "Bargain Builders",  about: "Towers cost 5% less to build and upgrade.",   per: 0.05, costs: [15, 30, 50, 75] },
    // The Super Tower stays a mystery until you unlock it.
    superTower:  { name: "Mystery Super Tower", about: "A secret, super-powerful tower. Unlock it to find out what it is!", per: 1, costs: [250],
                   unlockedName: "Super Tower: Pegasus", unlockedAbout: "The Pegasus is in your tower shop!" },
  },

  // Each Wave is a list of groups: [robot, how many, seconds between them, (Boss health)]
  waves: [
    [["clanker", 8, 1.3]],
    [["clanker", 12, 1.0]],
    [["clanker", 8, 1.0], ["scout", 6, 0.8]],
    [["walker", 8, 1.1], ["scout", 6, 0.7]],
    [["walker", 6, 1.2], ["boss", 1, 0, 900]],
    [["clanker", 10, 0.6], ["walker", 10, 0.9]],
    [["scout", 12, 0.5], ["tank", 4, 2.0]],
    [["walker", 8, 0.9], ["hider", 6, 1.2]],
    [["tank", 6, 1.6], ["hider", 6, 1.0]],
    [["walker", 12, 0.7], ["tank", 4, 1.5], ["boss", 1, 0, 2200]],
    [["scout", 20, 0.4], ["hider", 8, 0.9]],
    [["walker", 14, 0.6], ["tank", 10, 1.2]],
    [["hider", 12, 0.8], ["tank", 6, 1.3]],
    [["scout", 15, 0.35], ["walker", 20, 0.5], ["tank", 8, 1.0]],
    [["tank", 8, 1.0], ["hider", 10, 0.7], ["boss", 1, 0, 4500]],
  ],

  // Maps are 20 squares wide and 12 tall. The path goes through these corners.
  levels: {
    meadow: { name: "The Meadow", about: "A long, twisty path. A good place to start.",
              acornDropChance: 0.01,   // each robot you destroy here has this chance (0.01 = 1%) to drop a Golden Acorn
              waveCount: 10,           // the Meadow only plays the first 10 waves (it ends with the big Boss on wave 10)
              maxBossHealth: 1600,     // Bosses on the Meadow have at most this much health
              path: [[0, 2], [4, 2], [4, 8], [8, 8], [8, 3], [12, 3], [12, 9], [16, 9], [16, 5], [19, 5]],
              // Trees, mushrooms and tall grass: you can't build on these squares. [across, down]
              trees:     [[1, 6], [2, 10], [6, 0], [10, 6], [14, 1], [18, 10], [19, 0], [6, 11]],
              mushrooms: [[2, 5], [10, 10], [14, 6], [18, 2]],
              tallGrass: [[6, 4], [3, 8], [10, 1], [15, 11], [17, 7]] },
    forest: { name: "The Forest", acornDropChance: 0.02, about: "A shady trail through tall pines. Robots get through faster. Tree Giants attack 50% faster here.", theme: "forest",
              // 2% Golden Acorn chance per robot (from wave 3 on)
              // In the Forest, trees are tall pines, mushrooms are brown, and tall grass is ferns.
              towerBoosts: { plant: { speedTimes: 1.5 } },
              path: [[0, 6], [7, 6], [7, 2], [13, 2], [13, 9], [19, 9]],
              trees:     [[2, 2], [3, 3], [1, 9], [4, 10], [5, 1], [10, 5], [10, 6], [9, 0], [15, 2], [16, 3], [17, 6], [18, 11], [11, 11], [3, 8]],
              mushrooms: [[5, 8], [10, 9], [16, 7], [2, 0]],
              tallGrass: [[4, 4], [9, 4], [15, 10], [11, 1], [18, 4]] },
    swamp:  { name: "The Swamp", acornDropChance: 0.03, about: "Robots wade through murky water to the swamp treehouse. They're 50% tougher here, but frogs hit 25% harder. The Sludge Leviathan waits at the end!", theme: "swamp",
              // 3% Golden Acorn chance per robot (from wave 3 on)
              robotHealth: 1.5,   // every Robot on this level has this many times its normal health
              // Extra waves after the usual 15 (so The Swamp has 20). A group can mix robots: [["tank", "tank", "tesla"], 9, 1.3]
              // takes turns through the list. A number after the gap only changes Boss health (900 = a level 1 Boss).
              extraWaves: [
                [[["tank", "tank", "tesla"], 9, 1.3]],                                      // 16: Tesla Coils arrive with the Tanks
                [[["hider", "hider", "tesla"], 12, 0.8], ["boss", 1, 0, 900]],              // 17
                [[["tesla", "hider"], 12, 0.9], ["boss", 2, 3, 900]],                       // 18
                [["hider", 10, 0.6], [["boss", "tesla", "tesla"], 9, 1.4, 900]],             // 19
                [[["tesla", "hider", "tesla"], 15, 0.6], [["boss", "tesla"], 4, 1.8, 900], ["sludgeleviathan", 1, 0]],  // 20: the big finish: the Sludge Leviathan rises!
              ],
              // Towers that are stronger on this level. Same kinds of boosts as upgrade choices.
              towerBoosts: { water: { damageTimes: 1.25 } },
              path: [[0, 10], [6, 10], [6, 6], [3, 6], [3, 2], [9, 2], [9, 8], [13, 8], [13, 3], [17, 3], [17, 7], [19, 7]],
              // In the Swamp, trees are mossy cypress trees, mushrooms glow, and tall grass is cattails.
              trees:     [[1, 1], [7, 0], [11, 5], [15, 10], [19, 1], [0, 6], [11, 11], [15, 5]],
              mushrooms: [[4, 8], [7, 4], [16, 0], [12, 10]],
              tallGrass: [[1, 4], [8, 9], [10, 0], [14, 6], [18, 10], [5, 0], [16, 5]] },
    beach:  { name: "The Beach", acornDropChance: 0.05, about: "Robots splash through the ocean to the sandy treehouse. They're 50% tougher here, but Crabs hit 50% harder and scores are worth 1.5x.", theme: "beach",
              // 5% Golden Acorn chance per robot (from wave 3 on)
              robotHealth: 1.5,   // every Robot on this level has this many times its normal health
              scoreTimes: 1.5,    // your score on this level is multiplied by this (on top of the difficulty's score bonus)
              // Towers that are stronger on this level: Crabs are at home on the beach.
              towerBoosts: { crab: { damageTimes: 1.5 } },
              path: [[0, 9], [5, 9], [5, 1], [9, 1], [9, 10], [14, 10], [14, 6], [11, 6], [11, 3], [17, 3], [17, 8], [19, 8]],
              // On the Beach, trees are palm trees, mushrooms are starfish and shells, and tall grass is dune grass.
              trees:     [[2, 5], [7, 4], [12, 8], [15, 1], [19, 4], [2, 11], [7, 11], [16, 11], [3, 1]],
              mushrooms: [[1, 2], [7, 7], [13, 4], [15, 8], [11, 11]],
              tallGrass: [[3, 6], [0, 0], [12, 0], [18, 5], [10, 8], [3, 11]],
              // The Beach has its own waves instead of the usual ones.
              waves: [
                [["scout", 6, 1.3]],                                                    // 1: speedy Scouts first
                [["clanker", 6, 1.0], ["scout", 5, 0.9]],                               // 2
                [["walker", 6, 1.2]],                                                   // 3
                [[["scout", "walker"], 10, 0.9]],                                       // 4
                [["hider", 3, 1.6], ["boss", 1, 0, 900]],                               // 5
                [["walker", 8, 0.9], ["splitter", 3, 2.0]],                             // 6: Junk Splitters arrive
                [["tank", 4, 1.8], [["scout", "scout", "walker"], 12, 0.5]],           // 7
                [[["walker", "walker", "repair"], 12, 0.8], ["hider", 4, 1.0]],        // 8: Repair Bots arrive
                [["tesla", 2, 2.0], ["tank", 5, 1.4]],                                  // 9: Tesla Coils!
                [[["walker", "tank"], 10, 1.0], ["boss", 1, 0, 2200]],                  // 10
                [[["scout", "hider"], 20, 0.4]],                                        // 11
                [[["tank", "tank", "tesla"], 12, 1.1]],                                 // 12
                [["hider", 10, 0.6], ["splitter", 4, 1.5], ["boss", 2, 4, 1500]],      // 13
                [[["walker", "tesla", "scout"], 18, 0.6], ["tank", 6, 1.0]],           // 14
                [[["tank", "hider", "tesla"], 18, 0.8], ["boss", 1, 0, 4500]],          // 15
              ],
              // 5 more waves after those, so The Beach has 20.
              extraWaves: [
                [[["tank", "repair"], 10, 1.2], ["splitter", 4, 1.5]],                  // 16
                [[["splitter", "tesla"], 10, 1.2], ["hider", 8, 0.6]],                  // 17
                [[["tank", "tank", "repair"], 12, 1.0], ["boss", 1, 0, 2200]],          // 18
                [[["splitter", "repair", "tesla"], 15, 0.8], ["boss", 2, 4, 1800]],     // 19
                [[["tank", "splitter", "repair", "tesla"], 20, 0.7], ["boss", 2, 3, 4500]],  // 20: the big finish
              ] },
    // A two-factory level: the left half is written here, and mirror: true copies the path, scenery and factory onto the right half.
    desert: { name: "The Desert", acornDropChance: 0.04, about: "Two factories! Robots march from both sides along twisty canyon roads to the oasis treehouse in the middle. Scores are worth 1.75x.", theme: "desert",
              // 4% Golden Acorn chance per robot (from wave 3 on)
              mirror: true,          // build a matching path and factory on the right side
              base: [9, 5],          // the treehouse sits in the middle (top-left square of its 2 x 2 spot)
              robotHealth: 0.85,     // robots have this many times their normal health (you must guard two roads, so they are a bit weaker)
              scoreTimes: 1.75,      // your score on this level is multiplied by this (on top of the difficulty's score bonus)
              path: [[0, 1], [3, 1], [3, 4], [1, 4], [1, 10], [4, 10], [4, 7], [6, 7], [6, 2], [8, 2], [8, 6], [9, 6]],
              // In the Desert, trees are cacti, mushrooms are boulders, and tall grass is tumbleweeds (left half; mirrored too).
              trees:     [[2, 6], [5, 0], [7, 10], [0, 11]],
              mushrooms: [[5, 4], [2, 2]],
              tallGrass: [[3, 8], [8, 11], [9, 1]],
              // The Desert has its own 20 waves. Robots take turns coming from the left and right factories.
              waves: [
                [["clanker", 6, 1.4]],                                                  // 1: an easy start
                [["clanker", 6, 1.1], ["scout", 3, 1.3]],                               // 2
                [["walker", 5, 1.4]],                                                   // 3
                [[["clanker", "scout"], 8, 1.1]],                                       // 4
                [["walker", 6, 1.1], ["hider", 2, 1.6]],                                // 5
                [["drone", 3, 2.0], ["walker", 6, 0.9]],                                // 6: Sky Drones arrive
                [[["scout", "scout", "drone"], 9, 0.8], ["tank", 2, 2.0]],             // 7
                [["walker", 6, 1.0], ["sandboss", 1, 0]],                               // 8: the Sand Golem rises!
                [[["drone", "hider"], 10, 0.8], ["tank", 3, 1.6]],                      // 9
                [["tesla", 2, 2.0], ["tank", 4, 1.4], ["boss", 1, 0, 2200]],            // 10
                [[["drone", "drone", "scout"], 12, 0.6]],                               // 11
                [["sandboss", 2, 6], ["walker", 8, 0.8]],                               // 12: one Golem from each side
                [[["splitter", "drone"], 10, 1.0], ["repair", 3, 1.5]],                 // 13
                [[["tank", "drone", "hider"], 15, 0.8]],                                // 14
                [["sandboss", 1, 0], ["boss", 1, 0, 3000], [["drone", "scout"], 10, 0.6]],  // 15
                [[["tank", "repair", "drone"], 15, 0.9]],                               // 16
                [[["tesla", "drone"], 12, 0.8], ["sandboss", 1, 0]],                    // 17
                [[["splitter", "hider", "drone"], 18, 0.6], ["boss", 2, 4, 2500]],      // 18
                [["sandboss", 2, 5], [["drone", "drone", "tesla"], 15, 0.6]],           // 19
                [[["tank", "drone", "repair", "tesla"], 20, 0.6], ["sandboss", 2, 5], ["boss", 1, 0, 4500]],  // 20: the big finish
              ] },
    pyramid: { name: "The Lost Pyramid", acornDropChance: 0.05, about: "Robots march around an ancient pyramid on an old stone road. Quicksand slows them down, Mummy Bots unravel, and the Pharaoh Machine waits at the end! Scores are worth 2x.", theme: "pyramid",
              // 5% Golden Acorn chance per robot (from wave 3 on)
              robotHealth: 1.4,      // robots have this many times their normal health (the quicksand helps you a lot)
              scoreTimes: 2,         // your score on this level is multiplied by this
              path: [[0, 10], [6, 10], [6, 1], [13, 1], [13, 8], [16, 8], [16, 3], [19, 3]],
              landmark: { kind: "pyramid", x: 8, y: 4, w: 4, h: 4 },   // the big pyramid (top-left square, width, height); nothing can be built on it
              quicksand: [[6, 6], [6, 7], [10, 1], [13, 5], [16, 6]],   // road squares with quicksand (robots move at half speed there)
              // In the Lost Pyramid, trees are broken columns, mushrooms are little obelisks, and tall grass is papyrus reeds.
              trees:     [[2, 3], [3, 7], [9, 9], [15, 11], [18, 9], [11, 11]],
              mushrooms: [[1, 1], [9, 2], [18, 5], [4, 5]],
              tallGrass: [[3, 0], [8, 11], [14, 4], [19, 11], [0, 7]],
              // The Lost Pyramid's own 20 waves.
              waves: [
                [["clanker", 8, 1.1]],                                                  // 1
                [["walker", 6, 1.1], ["scout", 4, 1.0]],                                // 2
                [["mummy", 3, 2.0], ["clanker", 6, 0.9]],                               // 3: Mummy Bots arrive
                [[["walker", "scout"], 10, 0.8]],                                       // 4
                [["mummy", 4, 1.6], ["boss", 1, 0, 1000]],                              // 5
                [["hider", 6, 1.0], ["walker", 6, 0.9]],                                // 6
                [[["mummy", "walker"], 10, 1.0]],                                       // 7
                [["tank", 4, 1.6], ["tesla", 2, 2.0]],                                  // 8
                [[["mummy", "hider"], 12, 0.8]],                                        // 9
                [[["tank", "mummy"], 10, 1.1], ["boss", 1, 0, 2200]],                   // 10
                [["splitter", 5, 1.4], ["repair", 3, 1.6], ["walker", 8, 0.7]],         // 11
                [[["mummy", "mummy", "tesla"], 12, 0.9]],                               // 12
                [["drone", 6, 1.0], [["tank", "hider"], 10, 0.9]],                      // 13
                [[["mummy", "repair", "walker"], 15, 0.7]],                             // 14
                [["sandboss", 1, 0], [["mummy", "scout"], 12, 0.6]],                    // 15
                [[["tank", "mummy", "tesla"], 15, 0.8]],                                // 16
                [[["hider", "drone", "mummy"], 15, 0.7], ["boss", 1, 0, 3000]],         // 17
                [[["splitter", "mummy", "repair"], 18, 0.6]],                           // 18
                [["sandboss", 2, 5], [["mummy", "drone"], 14, 0.6]],                    // 19
                [[["tank", "mummy", "repair", "tesla"], 20, 0.6], ["sandboss", 1, 0], ["pharaohmachine", 1, 0]],  // 20: the big finish: the Pharaoh Machine awakens!
              ] },

    // ---------------- THE LAVA LEVELS ----------------
    // Fire Dragons do 1.5 times damage on all three (towerBoosts). Lava-level robots: see the robots section.
    basalt: { name: "The Basalt Delta", acornDropChance: 0.05, about: "Tall basalt pillars and bubbling lava pools. Obsidian Shells, Lava Divers and the Pillar Titan! Fire Dragons do 1.5x damage. Scores are worth 2.25x.", theme: "basalt",
              robotHealth: 1.0,
              scoreTimes: 2.25,
              towerBoosts: { fire: { damageTimes: 1.5 } },
              path: [[0, 10], [2, 10], [2, 2], [7, 2], [7, 7], [12, 7], [12, 2], [17, 2], [17, 10], [19, 10]],
              // Trees are basalt pillars, mushrooms are lava pools, tall grass is obsidian rocks.
              trees:     [[4, 5], [9, 4], [14, 5], [10, 10], [5, 0], [19, 5], [0, 4]],
              mushrooms: [[4, 9], [15, 8], [10, 1], [19, 0]],
              tallGrass: [[1, 6], [9, 9], [14, 0], [6, 11], [18, 7]],
              waves: [
                [["magmasmall", 6, 1.3]],                                               // 1
                [["obsidian", 2, 2.5], ["magmasmall", 5, 1.0]],                         // 2: Obsidian Shells
                [["diver", 3, 1.8], ["magmasmall", 5, 1.0]],                            // 3: Lava Divers
                [["crawler", 3, 1.8], [["obsidian", "diver"], 4, 1.4]],                 // 4: Magma Crawlers
                [["emberbat", 4, 0.6], ["obsidian", 3, 1.8], ["crawler", 2, 1.5]],      // 5
                [[["crawler", "diver", "magmasmall"], 9, 1.1]],                         // 6
                [["fireproof", 5, 1.3], ["obsidian", 4, 1.5]],                          // 7
                [[["diver", "obsidian", "emberbat"], 12, 0.9]],                         // 8
                [["emberbat", 10, 0.4], [["crawler", "fireproof"], 8, 1.0]],            // 9
                [["pillartitan", 1, 0], [["obsidian", "diver"], 8, 1.0]],               // 10: the Pillar Titan
                [[["crawler", "crawler", "diver"], 15, 0.7]],                           // 11
                [["obsidian", 8, 1.0], ["emberbat", 8, 0.4]],                           // 12
                [[["fireproof", "diver", "obsidian"], 15, 0.8]],                        // 13
                [["pillartitan", 1, 0], ["emberbat", 10, 0.35], ["crawler", 6, 0.8]],   // 14
                [[["obsidian", "obsidian", "crawler"], 18, 0.7]],                       // 15
                [[["diver", "fireproof", "emberbat"], 18, 0.6]],                        // 16
                [["pillartitan", 2, 6], [["obsidian", "diver"], 12, 0.8]],              // 17
                [[["crawler", "obsidian", "diver", "emberbat"], 22, 0.55]],             // 18
                [["emberbat", 15, 0.3], [["fireproof", "obsidian"], 14, 0.7]],          // 19
                [["pillartitan", 1, 0], [["diver", "crawler", "obsidian"], 20, 0.55]],  // 20
                [[["obsidian", "fireproof", "diver", "crawler"], 24, 0.5]],             // 21
                [["pillartitan", 2, 5], ["emberbat", 12, 0.3], [["obsidian", "diver"], 14, 0.6]],   // 22
                [["pillartitan", 3, 6], [["obsidian", "diver", "crawler", "fireproof", "emberbat"], 30, 0.45]],   // 23: the big finish
              ] },
    magma: { name: "The Magma Fields", acornDropChance: 0.05, about: "Cracked magma ground with flames bursting out. Fire-Proof Bots, Magma Crawlers and the Magma Cube King! Fire Dragons do 1.5x damage. Scores are worth 2.5x.", theme: "magma",
              robotHealth: 1.1,
              scoreTimes: 2.5,
              towerBoosts: { fire: { damageTimes: 1.5 } },
              path: [[0, 2], [16, 2], [16, 6], [3, 6], [3, 10], [19, 10]],
              // Trees are magma rocks, mushrooms are flame vents, tall grass is obsidian rocks.
              trees:     [[1, 4], [8, 4], [12, 8], [18, 4], [7, 0], [14, 11]],
              mushrooms: [[5, 4], [15, 8], [11, 0], [1, 8]],
              tallGrass: [[19, 0], [9, 8], [6, 11], [17, 7], [0, 11]],
              waves: [
                [["magmasmall", 6, 1.2]],                                               // 1
                [["crawler", 3, 1.5], ["magmasmall", 4, 1.0]],                          // 2
                [["fireproof", 2, 2.0], ["magmasmall", 5, 1.0]],                        // 3: Fire-Proof Bots (use Frogs!)
                [[["magmasmall", "crawler"], 6, 1.1]],                                  // 4
                [["magmacube", 2, 2.4], ["emberbat", 5, 0.5]],                          // 5
                [["magmasmall", 6, 1.0], ["fireproof", 2, 1.8]],                        // 6
                [["obsidian", 3, 1.8], ["fireproof", 2, 1.6]],                          // 7
                [["magmacube", 3, 1.8], [["crawler", "emberbat"], 6, 1.0]],             // 8
                [[["fireproof", "fireproof", "crawler"], 14, 0.8]],                     // 9
                [["emberbat", 12, 0.35], ["magmacube", 4, 1.4]],                        // 10
                [[["crawler", "obsidian", "magmasmall"], 15, 0.7]],                     // 11
                [["magmaking", 1, 0], [["crawler", "fireproof"], 10, 0.9]],             // 12: the Magma Cube King
                [[["fireproof", "emberbat", "crawler"], 16, 0.6]],                      // 13
                [["magmacube", 6, 1.1], ["diver", 6, 1.0]],                             // 14
                [[["obsidian", "fireproof", "crawler"], 18, 0.65]],                     // 15
                [["emberbat", 16, 0.3], [["magmacube", "crawler"], 10, 0.9]],           // 16
                [["magmaking", 1, 0], [["fireproof", "diver"], 12, 0.8]],               // 17
                [[["crawler", "crawler", "fireproof", "emberbat"], 22, 0.5]],           // 18
                [["magmacube", 8, 0.9], [["obsidian", "fireproof"], 12, 0.7]],          // 19
                [["magmaking", 2, 6], [["crawler", "emberbat"], 14, 0.5]],              // 20
                [[["fireproof", "obsidian", "crawler", "diver"], 24, 0.5]],             // 21
                [["magmaking", 1, 0], ["emberbat", 14, 0.3], [["magmacube", "fireproof"], 12, 0.7]],   // 22
                [["magmaking", 3, 6], [["fireproof", "crawler", "obsidian", "emberbat", "magmacube"], 30, 0.45]],   // 23: the big finish
              ] },
    volcano: { name: "Inside the Volcano", acornDropChance: 0.07,   // 7% Golden Acorn chance per robot (from wave 3 on)
              about: "Deep inside the mountain, where lava bubbles up through the road. Every lava robot, and the Volcano Heart heals on the lava! Fire Dragons do 1.5x damage. Scores are worth 3x.", theme: "volcano",
              robotHealth: 1.35,
              scoreTimes: 3,
              towerBoosts: { fire: { damageTimes: 1.5 } },
              path: [[0, 5], [4, 5], [4, 8], [10, 8], [10, 3], [15, 3], [15, 6], [19, 6]],
              lava: [[5, 8], [8, 8], [10, 5], [13, 3], [15, 5]],   // road squares of glowing lava (the Volcano Heart heals on these)
              // Trees are stalagmites, mushrooms are flame vents, tall grass is obsidian rocks.
              trees:     [[1, 1], [7, 5], [12, 6], [17, 1], [3, 10], [17, 9]],
              mushrooms: [[7, 10], [12, 1], [1, 8], [18, 3]],
              tallGrass: [[5, 2], [13, 10], [9, 5], [0, 10], [19, 9]],
              waves: [
                [["magmasmall", 6, 1.2]],                                               // 1
                [["emberbat", 4, 0.7], ["magmasmall", 4, 1.0]],                         // 2
                [["obsidian", 2, 2.2], ["crawler", 2, 1.6]],                            // 3
                [[["diver", "magmasmall"], 6, 1.2]],                                    // 4
                [["magmacube", 3, 2.0], ["emberbat", 6, 0.5]],                          // 5
                [[["fireproof", "magmasmall", "emberbat"], 9, 0.9]],                    // 6
                [["magmacube", 3, 1.8], [["diver", "magmasmall"], 6, 1.1]],             // 7
                [["emberbat", 14, 0.3], ["obsidian", 5, 1.2]],                          // 8
                [[["fireproof", "diver", "crawler", "obsidian"], 16, 0.7]],             // 9
                [["magmaking", 1, 0], ["emberbat", 10, 0.35], ["fireproof", 6, 1.0]],   // 10
                [[["obsidian", "obsidian", "diver"], 16, 0.65]],                        // 11
                [["pillartitan", 1, 0], [["crawler", "emberbat"], 12, 0.6]],            // 12
                [[["fireproof", "magmacube", "diver"], 16, 0.7]],                       // 13
                [["pillartitan", 2, 6], ["emberbat", 14, 0.3]],                         // 14
                [[["crawler", "obsidian", "fireproof", "emberbat"], 22, 0.5]],          // 15
                [["magmaking", 2, 6], [["diver", "obsidian"], 14, 0.6]],                // 16
                [["emberbat", 22, 0.25], [["fireproof", "crawler"], 14, 0.6]],          // 17
                [["magmaking", 1, 0], ["pillartitan", 1, 0], [["obsidian", "diver"], 14, 0.6]],   // 18
                [[["fireproof", "obsidian", "diver", "crawler", "magmacube"], 26, 0.45]],   // 19
                [["magmaking", 1, 0], ["pillartitan", 1, 0], ["emberbat", 16, 0.3]],    // 20
                [[["obsidian", "fireproof", "diver", "crawler", "emberbat"], 30, 0.4]], // 21
                [["magmaking", 1, 0], ["pillartitan", 1, 0], [["obsidian", "magmacube", "fireproof"], 18, 0.5]],   // 22
                [["volcanoheart", 1, 0], ["magmaking", 1, 0], [["obsidian", "diver", "crawler", "fireproof", "emberbat"], 26, 0.45]],   // 23: the final battle (the Volcano Heart only appears here)
              ] },

    // ---------------- THE FROZEN TUNDRA ----------------
    tundra: { name: "The Frozen Tundra", acornDropChance: 0.06, about: "Deep snow and a frozen lake where robots slide faster. A castle sends out extra robots: tap it to overgrow it with plants! Scores are worth 3.25x.", theme: "tundra",
              robotHealth: 1.3,
              lateToughness: { fromWave: 12, perWave: 0.03 },   // after wave 12, robots get 3% tougher every wave (wave 25 = 1.39x)
              scoreTimes: 3.25,
              path: [[0, 4], [5, 4], [5, 9], [11, 9], [11, 2], [16, 2], [16, 7], [19, 7]],
              // The robots' castle: a second factory whose road joins the main road (this road ends where it meets it).
              extraPaths: [[[0, 8], [5, 8]]],
              castle: {
                every: 3,              // for every 3rd robot in a wave, the castle sends out an extra one (never a Boss)
                fromWave: 2,           // the castle starts sending extras on this wave
                overgrowCost: 150,     // leaves to overgrow the castle once
                overgrowSteps: 4,      // overgrow it this many times to cover it completely
                // each overgrow stops 1 out of every 4 castle extras; fully overgrown, the castle sends none
              },
              ice: [[6, 9], [8, 9], [10, 9], [11, 7], [11, 5]],   // icy road squares on the frozen lake: robots slide 1.4x faster
              iceSpeed: 1.4,
              lake: { x: 8.5, y: 8, w: 4.5, h: 3 },   // the frozen lake (center and size, in squares)
              // Trees are snowy pines, mushrooms are snowy rocks, tall grass is ice crystals.
              trees:     [[2, 1], [8, 1], [14, 5], [18, 10], [3, 11], [8, 5], [13, 10], [19, 1]],
              mushrooms: [[3, 6], [9, 11], [17, 4], [13, 0]],
              tallGrass: [[1, 10], [7, 3], [15, 10], [18, 3]],
              // The Frozen Tundra's own 25 waves, with the snow robots (the Blizzard King waits for Blizzard Peak).
              waves: [
                [["penguin", 6, 1.2]],                                                  // 1: Penguin Bots
                [["snowball", 2, 2.0], ["clanker", 5, 1.0]],                            // 2: Snowball Rollers
                [["penguin", 4, 1.1], ["walker", 2, 1.3]],                              // 3
                [["snowplow", 1, 0], ["snowball", 3, 1.6]],                             // 4: Snowplow Bots
                [["snowdrone", 2, 1.4], [["penguin", "walker"], 4, 1.2]],               // 5: Snow Drones
                [["snowball", 3, 1.4], ["penguin", 5, 1.0]],                            // 6
                [["boss", 1, 0, 1200], ["penguin", 6, 0.8]],                            // 7
                [[["snowplow", "hider", "snowball"], 9, 1.0]],                          // 8
                [[["snowdrone", "penguin"], 10, 0.8]],                                  // 9
                [["yetimech", 1, 0], ["snowball", 5, 1.0]],                             // 10: the Yeti Mech
                [["tank", 4, 1.4], ["snowdrone", 6, 0.7]],                              // 11
                [[["snowball", "snowball", "penguin"], 15, 0.6]],                       // 12
                [["yetimech", 1, 0], [["snowplow", "walker"], 10, 0.9]],                // 13
                [[["snowdrone", "tesla", "penguin"], 14, 0.7]],                         // 14
                [[["snowplow", "snowball", "repair"], 16, 0.7]],                        // 15
                [["glaciergolem", 1, 0], [["penguin", "snowdrone"], 12, 0.6]],          // 16: the Glacier Golem visits
                [[["snowplow", "tank", "snowball"], 16, 0.7]],                          // 17
                [["yetimech", 1, 0], ["boss", 1, 0, 3000], ["penguin", 12, 0.5]],       // 18
                [[["snowdrone", "snowball", "hider", "penguin"], 20, 0.55]],            // 19
                [["glaciergolem", 1, 0], ["yetimech", 1, 0], [["snowplow", "snowball"], 18, 0.5]],   // 20
                [[["snowplow", "penguin", "snowdrone", "tank"], 28, 0.45]],             // 21
                [["yetimech", 2, 8], [["snowball", "repair", "snowplow"], 18, 0.5]],     // 22
                [["yetimech", 1, 0], [["snowplow", "snowball", "snowdrone", "penguin", "tesla"], 32, 0.4]],   // 23
                [["glaciergolem", 1, 0], ["yetimech", 2, 8], [["penguin", "snowdrone", "snowplow"], 20, 0.45]],   // 24
                [["yetimech", 2, 8], ["glaciergolem", 2, 10], ["boss", 1, 0, 4500], [["snowplow", "snowball", "penguin", "snowdrone", "tank"], 40, 0.35]],   // 25: the big finish
              ] },
    glacier: { name: "The Glacier Caves", acornDropChance: 0.07, about: "Deep inside the glacier, robots slide along an icy walkway under hanging icicles. This is where the Glacier Golem lives! Scores are worth 3.5x.", theme: "glacier",
              robotHealth: 1.45,
              lateToughness: { fromWave: 10, perWave: 0.055 },  // after wave 10, robots get 5.5% tougher every wave (wave 25 = 1.83x)
              scoreTimes: 3.5,
              path: [[0, 10], [3, 10], [3, 6], [8, 6], [8, 1], [13, 1], [13, 10], [18, 10], [18, 4], [19, 4]],
              ice: [[13, 3], [13, 5], [13, 7], [15, 10]],   // extra-slippery squares on the walkway: robots slide 1.4x faster
              iceSpeed: 1.4,
              // Trees are ice stalagmites, mushrooms are glowing frost mushrooms, tall grass is ice crystals.
              trees:     [[1, 2], [6, 3], [10, 4], [16, 2], [1, 7], [6, 9], [11, 8], [16, 7]],
              mushrooms: [[5, 11], [10, 11], [15, 5], [2, 4]],
              tallGrass: [[0, 0], [11, 3], [16, 11], [5, 1]],
              // The Glacier Caves' own 25 waves: the Glacier Golem's home (the Blizzard King still waits for Blizzard Peak).
              waves: [
                [["penguin", 8, 1.0]],                                                  // 1
                [["snowball", 2, 1.8], ["penguin", 5, 0.9]],                            // 2
                [["snowplow", 1, 0], ["walker", 5, 1.0]],                               // 3
                [["snowdrone", 2, 1.4], ["penguin", 6, 1.0]],                           // 4
                [[["penguin", "snowball", "penguin"], 9, 1.0], ["snowplow", 1, 0]],     // 5
                [["glaciergolem", 1, 0, 1400], ["penguin", 6, 0.9]],                    // 6: a young Glacier Golem
                [[["snowdrone", "hider"], 10, 0.8]],                                    // 7
                [["snowplow", 4, 1.2], ["snowball", 6, 0.8]],                           // 8
                [["yetimech", 1, 0, 1800], [["penguin", "snowdrone"], 10, 0.8]],        // 9
                [["glaciergolem", 1, 0], [["snowball", "penguin"], 12, 0.7]],           // 10
                [[["snowplow", "tank", "tesla"], 12, 0.9]],                             // 11
                [[["snowdrone", "snowdrone", "penguin"], 16, 0.6]],                     // 12
                [["glaciergolem", 1, 0], ["yetimech", 1, 0, 2000], ["penguin", 10, 0.7]],   // 13
                [[["snowplow", "snowball", "repair"], 18, 0.6]],                        // 14
                [["boss", 1, 0, 3000], [["snowdrone", "hider", "penguin"], 16, 0.6]],   // 15
                [["glaciergolem", 2, 8], [["snowplow", "snowball"], 14, 0.6]],          // 16
                [[["tank", "snowplow", "tesla", "penguin"], 22, 0.5]],                  // 17
                [["yetimech", 2, 8], [["snowdrone", "penguin"], 18, 0.5]],              // 18
                [[["snowball", "snowball", "snowplow", "repair"], 24, 0.5]],            // 19
                [["glaciergolem", 2, 8], ["yetimech", 1, 0], [["penguin", "snowdrone", "snowplow"], 20, 0.5]],   // 20
                [[["snowplow", "penguin", "snowdrone", "tank", "hider"], 30, 0.42]],    // 21
                [["glaciergolem", 2, 8], [["snowball", "repair", "snowplow"], 22, 0.45]],   // 22
                [["yetimech", 2, 8], ["boss", 1, 0, 4500], [["snowplow", "snowball", "snowdrone", "penguin", "tesla"], 32, 0.4]],   // 23
                [["glaciergolem", 3, 9], [["penguin", "snowdrone", "snowplow"], 24, 0.42]],   // 24
                [["superglaciergolem", 1, 0], ["yetimech", 2, 8], [["snowplow", "snowball", "penguin", "snowdrone", "tank"], 44, 0.33]],   // 25: three Glacier Golems merge into the Super Glacier Golem!
              ] },
    blizzard: { name: "Blizzard Peak", acornDropChance: 0.08, about: "The top of a snowy mountain in a howling blizzard. Watch out for the cliff! The Blizzard King is waiting at the end. Scores are worth 4x.", theme: "blizzard",
              robotHealth: 1.32,
              lateToughness: { fromWave: 10, perWave: 0.055 },  // after wave 10, robots get 5.5% tougher every wave
              scoreTimes: 4,
              path: [[0, 1], [7, 1], [7, 5], [2, 5], [2, 9], [12, 9], [12, 3], [17, 3], [17, 9], [19, 9]],
              cliff: true,   // the bottom row is a cliff edge: nothing can be built there
              ice: [[7, 3], [2, 7], [12, 6], [17, 6]],   // icy road squares: robots slide 1.4x faster
              iceSpeed: 1.4,
              // Trees are snowy pines, mushrooms are snowy rocks, tall grass is ice crystals.
              trees:     [[4, 3], [10, 6], [15, 1], [14, 6], [5, 10], [9, 0], [19, 5], [0, 7]],
              mushrooms: [[4, 7], [10, 1], [15, 10], [8, 6]],
              tallGrass: [[0, 10], [14, 10], [1, 3], [19, 1]],
              // Blizzard Peak's own 25 waves. The last wave is the Blizzard King, all alone.
              waves: [
                [["penguin", 8, 1.0]],                                                  // 1
                [["snowball", 2, 1.8], ["penguin", 5, 0.9]],                            // 2
                [["snowplow", 1, 0], ["walker", 5, 1.0]],                               // 3
                [["snowdrone", 2, 1.4], ["penguin", 6, 1.0]],                           // 4
                [[["penguin", "snowball", "penguin"], 9, 1.0], ["snowplow", 1, 0]],     // 5
                [["glaciergolem", 1, 0, 1400], ["penguin", 6, 0.9]],                    // 6: a young Glacier Golem
                [[["snowdrone", "hider"], 10, 0.8]],                                    // 7
                [["snowplow", 4, 1.2], ["snowball", 6, 0.8]],                           // 8
                [["yetimech", 1, 0, 1800], [["penguin", "snowdrone"], 10, 0.8]],        // 9
                [["glaciergolem", 1, 0], [["snowball", "penguin"], 12, 0.7]],           // 10
                [[["snowplow", "tank", "tesla"], 12, 0.9]],                             // 11
                [[["snowdrone", "snowdrone", "penguin"], 16, 0.6]],                     // 12
                [["glaciergolem", 1, 0], ["yetimech", 1, 0, 2000], ["penguin", 10, 0.7]],   // 13
                [[["snowplow", "snowball", "repair"], 18, 0.6]],                        // 14
                [["boss", 1, 0, 3500], [["snowdrone", "hider", "penguin"], 16, 0.6]],   // 15
                [["glaciergolem", 2, 8], [["snowplow", "snowball"], 14, 0.6]],          // 16
                [[["tank", "snowplow", "tesla", "penguin"], 22, 0.5]],                  // 17
                [["yetimech", 2, 8], [["snowdrone", "penguin"], 18, 0.5]],              // 18
                [[["snowball", "snowball", "snowplow", "repair"], 24, 0.5]],            // 19
                [["glaciergolem", 2, 8], ["yetimech", 1, 0], [["penguin", "snowdrone", "snowplow"], 20, 0.5]],   // 20
                [[["snowplow", "penguin", "snowdrone", "tank", "hider"], 30, 0.42]],    // 21
                [["glaciergolem", 2, 8], [["snowball", "repair", "snowplow"], 22, 0.45]],   // 22
                [["yetimech", 1, 0], ["boss", 1, 0, 4500], [["snowplow", "snowball", "snowdrone", "penguin", "tesla"], 30, 0.42]],   // 23
                [["glaciergolem", 3, 9], [["penguin", "snowdrone", "snowplow"], 24, 0.42]],   // 24
                [["blizzardking", 1, 0]],                                               // 25: the Blizzard King, all alone (15000 health)
              ] },
    infinity: { name: "Infinity", alwaysOpen: true, acornDropChance: 0.05, about: "The road loops forever through space. Can you survive all 100 waves?", theme: "infinity",
              robotHealth: 1.6,   // tuned to be about as hard as The Basalt Delta (its road is longer)
              scoreTimes: 2.25,
              lateToughness: { fromWave: 25, perWave: 0.08, untilWave: 35 },   // robots get 8% tougher every wave from wave 26 to 35 (1.8x), then stay that tough
              // The road loops around twice and crosses itself, like an infinity sign. Both halves are mirror images.
              path: [[0, 9], [8, 9], [8, 1], [2, 1], [2, 5], [17, 5], [17, 1], [11, 1], [11, 9], [19, 9]],
              // Trees are star crystals, mushrooms are moon rocks, tall grass is little glowing crystals.
              trees:     [[5, 3], [14, 3], [5, 7], [14, 7], [9, 7], [10, 7]],
              mushrooms: [[0, 3], [19, 3], [5, 10], [14, 10]],
              tallGrass: [[7, 3], [12, 3], [9, 11], [10, 11], [4, 11], [15, 11]],
              // Infinity's first 25 waves: robots from every world.
              waves: [
                [["clanker", 8, 1.2], ["walker", 3, 1.4]],                              // 1
                [["scout", 8, 0.8], ["penguin", 4, 1.0]],                               // 2
                [[["walker", "magmasmall", "snowball"], 11, 1.0]],                       // 3
                [["hider", 4, 1.5], ["repair", 1, 0], ["walker", 7, 1.0]],              // 4
                [["drone", 4, 1.2], ["obsidian", 3, 2.0], ["clanker", 7, 0.8]],         // 5
                [["tank", 3, 2.0], ["tesla", 1, 0], [["scout", "penguin"], 8, 0.7]],    // 6
                [["mummy", 6, 1.4], ["diver", 4, 1.5]],                                 // 7
                [["splitter", 4, 1.6], ["emberbat", 7, 0.5], ["snowplow", 3, 1.5]],     // 8
                [[["crawler", "hider", "snowball", "walker"], 17, 0.8]],                // 9
                [["boss", 1, 0, 1200], [["scout", "drone", "penguin"], 11, 0.8]],        // 10: a Boss
                [[["fireproof", "obsidian", "tank"], 14, 1.0]],                         // 11
                [["snowdrone", 6, 1.0], [["mummy", "splitter", "repair"], 13, 0.9]],     // 12
                [["sandboss", 1, 0], [["walker", "magmasmall", "penguin"], 10, 0.7]],   // 13: the Sand Golem
                [[["tesla", "tank", "diver", "snowplow"], 14, 0.8]],                    // 14
                [["emberbat", 10, 0.35], [["hider", "crawler"], 8, 0.9]],               // 15
                [["pillartitan", 1, 0], [["obsidian", "mummy", "snowball"], 12, 0.8]],  // 16: the Pillar Titan
                [[["splitter", "fireproof", "drone", "penguin", "repair"], 18, 0.6]],   // 17
                [["yetimech", 1, 0, 2000], [["tank", "diver"], 10, 0.8]],               // 18: a Yeti Mech
                [[["crawler", "snowplow", "hider", "emberbat", "mummy"], 20, 0.55]],    // 19
                [["magmaking", 1, 0], [["obsidian", "tesla", "scout"], 14, 0.65]],      // 20: the Magma Cube King
                [[["tank", "fireproof", "snowdrone", "splitter", "diver"], 22, 0.5]],   // 21
                [["glaciergolem", 1, 0], ["sandboss", 1, 0], [["penguin", "walker", "repair"], 14, 0.6]],   // 22
                [["universegolem", 1, 0], [["obsidian", "crawler", "drone", "snowball", "hider", "mummy"], 22, 0.45]],   // 23: the Universe Golem!
                [["pillartitan", 1, 0], ["yetimech", 1, 0], [["emberbat", "diver", "tesla", "snowplow"], 20, 0.5]],   // 24
                [["boss", 1, 0, 4000], ["magmaking", 1, 0], ["universegolem", 1, 0], [["tank", "obsidian", "fireproof", "splitter", "snowdrone", "crawler"], 30, 0.45]],   // 25
                // Waves 26-35: harder than Blizzard Peak! (robots also get tougher every wave from here: see lateToughness)
                [["universegolem", 1, 0], [["obsidian", "fireproof", "tank", "snowplow"], 26, 0.45]],   // 26
                [[["emberbat", "snowdrone", "drone"], 24, 0.3], [["hider", "tesla"], 10, 0.6]],          // 27: a sky full of flyers
                [["yetimech", 2, 8], ["pillartitan", 1, 0], [["mummy", "splitter", "repair"], 22, 0.45]],   // 28
                [[["tank", "obsidian", "diver", "snowplow", "hider", "crawler", "tesla", "mummy"], 34, 0.38]],   // 29
                [["universegolem", 2, 10], ["sandboss", 1, 0], [["crawler", "diver", "snowball"], 24, 0.45]],   // 30
                [["magmaking", 2, 8], [["tank", "obsidian", "fireproof", "snowplow", "tesla"], 30, 0.4]],   // 31
                [["boss", 1, 0, 6000], ["glaciergolem", 2, 8], [["emberbat", "snowdrone", "hider"], 24, 0.35]],   // 32
                [[["scout", "penguin", "snowball", "emberbat", "drone"], 45, 0.25]],                     // 33: a speedy swarm
                [["universegolem", 2, 9], ["yetimech", 2, 9], ["pillartitan", 1, 0], [["fireproof", "diver", "repair", "splitter"], 30, 0.4]],   // 34
                [["universegolem", 3, 9], ["boss", 1, 0, 8000], ["magmaking", 1, 0], ["glaciergolem", 2, 8], [["tank", "obsidian", "fireproof", "snowplow", "tesla", "emberbat", "snowdrone", "hider", "mummy"], 44, 0.33]],   // 35
                // Waves 36-45: the Universe Golems come glowing orange (the 5th number in a group, 3, makes them all glow orange: 4x health, 3x points).
                [["universegolem", 1, 0, null, 3], [["tank", "obsidian", "fireproof", "snowplow"], 26, 0.45]],   // 36: the first orange Universe Golem
                [["universegolem", 2, 10, null, 3], [["emberbat", "snowdrone", "drone"], 22, 0.3]],          // 37
                [["universegolem", 1, 0, null, 3], ["yetimech", 2, 9], [["mummy", "splitter", "repair", "hider"], 26, 0.4]],   // 38
                [["universegolem", 2, 10, null, 3], ["boss", 1, 0, 8000], [["crawler", "diver", "tesla"], 24, 0.4]],   // 39
                [["universegolem", 3, 10, null, 3], [["scout", "penguin", "snowball", "emberbat"], 36, 0.25]],   // 40
                [["universegolem", 2, 9, null, 3], ["magmaking", 2, 8], ["glaciergolem", 2, 8], [["obsidian", "fireproof", "tank"], 24, 0.4]],   // 41
                [["universegolem", 3, 9, null, 3], ["pillartitan", 2, 8], [["snowdrone", "drone", "hider", "tesla"], 28, 0.35]],   // 42
                [["universegolem", 4, 9, null, 3], ["yetimech", 2, 9], [["tank", "snowplow", "obsidian", "mummy", "diver"], 32, 0.35]],   // 43
                [["universegolem", 5, 8, null, 3], ["boss", 1, 0, 10000], [["tank", "obsidian", "fireproof", "snowplow", "tesla", "emberbat", "snowdrone", "hider"], 40, 0.3]],   // 44
                [["universetitan", 1, 0, null, 3]],                                     // 45: the Universe Titan (75,000 health), always glowing orange
              ],
              // Waves 46 to 100. A wave group can end with a speed number: 2.5 means that group moves 2.5x as fast ("super fast").
              // Every 10th wave: SUPER FAST Universe Titans. Wave 75: the Super Clanker (200,000 health). Wave 100: everything at once.
              extraWaves: (() => {
                const mixes = [["tank", "obsidian", "fireproof", "snowplow"], ["emberbat", "snowdrone", "drone", "hider"], ["mummy", "splitter", "repair", "diver"], ["tesla", "crawler", "snowball", "penguin"]];
                const out = [];
                for (let w = 46; w <= 100; w++) {
                  const k = w - 45, wave = [];
                  if (w === 75) wave.push(["superclanker", 1, 0, null, 3], ["universegolem", 4, 8, null, 3, 2.5]);
                  else if (w === 100) wave.push(["universegolem", 8, 5, null, 3, 2.5], ["universetitan", 2, 14, null, 3, 2], ["superclanker", 1, 0, null, 3]);
                  else {
                    wave.push(["universegolem", Math.min(6, 1 + Math.floor(k / 9)), 9, null, 3]);                                   // regular Universe Golems
                    if (w >= 48) wave.push(["universegolem", Math.min(6, 1 + Math.floor((k - 3) / 8)), 7, null, 3, 2.5]);          // SUPER FAST Universe Golems
                    if (w % 10 === 0) wave.push(["universetitan", 1 + Math.floor((w - 50) / 20), 16, null, 3, 2]);              // SUPER FAST Universe Titans
                    else if (w % 10 === 5) wave.push(["universetitan", 1, 0, null, 3]);
                    if (w % 7 === 0) wave.push(["boss", 1, 0, 12000 + k * 300], ["magmaking", 1, 0], ["glaciergolem", 1, 0]);
                  }
                  wave.push([mixes[w % mixes.length], 24 + Math.min(30, Math.floor(k / 2)), Math.max(0.2, 0.4 - k * 0.004)]);   // and a crowd of tough robots
                  out.push(wave);
                }
                return out;
              })() },
    // ---- The Sky Islands ----
    // islands: [square across, square down, width, height] of each floating island. Everything else is open sky:
    // nothing can be built there, and the road crosses it on rope bridges.
    skyislands: { name: "Floating Islands", unlockAfter: "blizzard", acornDropChance: 0.08, about: "Green islands floating high in the sky, joined by rickety rope bridges. Waterfalls pour off the edges into the clouds! 30 waves. Scores are worth 4x.", theme: "skyislands",
              robotHealth: 1.6,
              lateToughness: { fromWave: 8, perWave: 0.055 },   // after wave 8, robots get 5.5% tougher every wave
              scoreTimes: 4,
              islands: [[0, 0, 6, 5], [8, 1, 5, 4], [14, 0, 6, 5], [2, 7, 5, 5], [9, 7, 6, 4], [16, 7, 4, 5]],
              path: [[0, 2], [17, 2], [17, 4], [10, 4], [10, 9], [4, 9], [4, 11], [18, 11]],
              waterfalls: [[1, 4], [19, 4], [12, 10], [8, 4]],   // waterfalls pour off the bottom of these island squares
              trees:     [[2, 0], [4, 4], [9, 3], [15, 1], [19, 3], [3, 8], [13, 8], [19, 8]],
              mushrooms: [[1, 4], [11, 3], [16, 9], [6, 7]],
              tallGrass: [[5, 0], [18, 0], [12, 10], [2, 10]],
              waves: [
                [["clanker", 7, 1.1]],                                                  // 1
                [["clanker", 6, 1.0], ["walker", 3, 1.3]],                              // 2
                [[["scout", "clanker"], 10, 0.9]],                                      // 3
                [["walker", 6, 1.0], ["balloonbot", 2, 1.6]],                           // 4: the first Balloon Bots
                [[["walker", "gustrunner"], 10, 0.9], ["drone", 2, 1.2]],              // 5
                [["boss", 1, 0, 1500], ["balloonbot", 3, 0.8]],                         // 6: a Boss
                [[["tesla", "tank", "planklayer"], 12, 0.8]],                           // 7: the first Plank Layers
                [["thunderbird", 6, 0.35], [["walker", "repair"], 8, 0.9]],            // 8
                [[["splitter", "balloonbot", "scout"], 15, 0.7]],                       // 9
                [["skyblimp", 1, 0], [["drone", "thunderbird"], 6, 0.5]],              // 10: the Sky Blimp
                [[["tank", "obsidian", "snowdrone", "hider", "planklayer"], 18, 0.6]],  // 11
                [["balloonbot", 6, 0.6], ["drone", 5, 0.6]],                          // 12: the sky fills up!
                [["yetimech", 1, 0, 2200], [["staticbot", "tank", "repair"], 14, 0.7]], // 13
                [[["emberbat", "drone", "thunderbird"], 14, 0.3]],                      // 14
                [["boss", 1, 0, 3500], [["obsidian", "planklayer", "gustrunner"], 16, 0.6]],   // 15
                [[["tank", "snowplow", "tesla", "balloonbot", "thunderbird"], 24, 0.5]],   // 16
                [["glaciergolem", 1, 0], [["snowdrone", "drone"], 8, 0.45]],           // 17
                [["skyblimp", 1, 0], [["gustrunner", "staticbot", "planklayer"], 18, 0.5]],   // 18
                [["pillartitan", 1, 0], [["drone", "balloonbot", "thunderbird"], 10, 0.4]],   // 19
                [[["tank", "obsidian", "tesla", "repair", "snowdrone"], 28, 0.45]],     // 20
                [["cyclonegolem", 1, 0], [["emberbat", "drone"], 11, 0.35]],            // 21
                [[["snowplow", "tank", "hider", "balloonbot", "planklayer", "thunderbird"], 32, 0.4]],   // 22
                [["yetimech", 2, 8], ["boss", 1, 0, 5000], [["drone", "thunderbird"], 10, 0.4]],   // 23
                [[["thunderbird", "drone", "balloonbot"], 22, 0.25]],                   // 24: a giant flock
                [["universegolem", 1, 0], ["glaciergolem", 1, 0], [["tank", "obsidian", "tesla", "drone", "snowdrone", "planklayer"], 36, 0.35]],   // 25
                [["skyblimp", 2, 12], [["gustrunner", "staticbot"], 20, 0.45]],        // 26
                [[["planklayer", "tank", "obsidian", "balloonbot", "thunderbird"], 38, 0.35]],   // 27
                [["cyclonegolem", 2, 10], ["magmaking", 1, 0], [["drone", "snowdrone"], 12, 0.35]],   // 28
                [[["thunderbird", "balloonbot", "drone", "emberbat", "gustrunner", "hider"], 48, 0.24]],   // 29
                [["skyblimp", 3, 10], ["cyclonegolem", 1, 0], [["balloonbot", "thunderbird"], 16, 0.35]],   // 30: the Blimp armada
              ] },
    // Thunder Peaks: every so often, lightning strikes a tower and stuns it.
    thunder: { name: "Thunder Peaks", acornDropChance: 0.08, about: "Rocky peaks floating in a dark storm. Lightning strikes towers and stuns them! 30 waves. Scores are worth 4.25x.", theme: "thunder",
              robotHealth: 1.15,
              lateToughness: { fromWave: 8, perWave: 0.06 },   // after wave 8, robots get 6% tougher every wave
              scoreTimes: 4.25,
              lightning: { every: 9, stunSeconds: 2.5, fromWave: 2 },   // during a wave, every 9 seconds lightning stuns a random tower for 2.5 seconds
              islands: [[0, 7, 5, 5], [2, 1, 8, 4], [5, 7, 5, 5], [11, 5, 4, 6], [12, 0, 8, 4], [16, 7, 4, 5]],
              path: [[0, 9], [3, 9], [3, 3], [8, 3], [8, 9], [13, 9], [13, 3], [18, 3], [18, 9], [19, 9]],
              trees:     [[1, 8], [0, 11], [5, 2], [9, 1], [6, 10], [15, 0], [19, 0], [12, 7], [17, 10]],
              mushrooms: [[2, 11], [7, 1], [14, 6], [19, 11]],
              tallGrass: [[4, 11], [2, 2], [16, 1], [12, 10]],
              waves: [
                [["clanker", 7, 1.1]],                                                  // 1
                [["walker", 5, 1.1], ["gustrunner", 3, 1.2]],                           // 2
                [[["scout", "walker", "hider"], 10, 0.9]],                              // 3
                [["tank", 1, 0], ["walker", 5, 1.0], ["balloonbot", 2, 1.5]],           // 4
                [[["tesla", "walker", "planklayer"], 10, 0.8], ["drone", 2, 1.2]],      // 5
                [["yetimech", 1, 0, 1600], ["thunderbird", 4, 0.5]],                    // 6
                [[["tank", "repair", "staticbot"], 14, 0.75]],                          // 7
                [["emberbat", 7, 0.3], [["obsidian", "hider", "planklayer"], 9, 0.9]], // 8
                [[["splitter", "snowdrone", "fireproof", "balloonbot"], 16, 0.7]],      // 9
                [["pillartitan", 1, 0], [["drone", "emberbat", "thunderbird"], 7, 0.5]],   // 10: the Pillar Titan
                [[["tank", "obsidian", "tesla", "snowplow", "staticbot"], 20, 0.6]],    // 11
                [["skyblimp", 1, 0], ["snowdrone", 5, 0.5]],                            // 12: the Sky Blimp
                [["glaciergolem", 1, 0], [["tesla", "tank", "repair", "planklayer"], 14, 0.7]],   // 13
                [[["emberbat", "drone", "snowdrone", "hider", "thunderbird"], 28, 0.3]],   // 14
                [["boss", 1, 0, 4000], [["obsidian", "splitter", "diver", "gustrunner"], 18, 0.6]],   // 15
                [[["tank", "snowplow", "tesla", "drone", "balloonbot", "mummy"], 26, 0.5]],   // 16
                [["magmaking", 1, 0], [["snowdrone", "drone", "thunderbird"], 9, 0.45]],   // 17
                [[["fireproof", "obsidian", "diver", "planklayer", "staticbot"], 26, 0.45]],   // 18
                [["cyclonegolem", 1, 0], [["drone", "snowdrone", "emberbat"], 11, 0.4]],   // 19
                [["universegolem", 1, 0], [["tank", "obsidian", "tesla", "repair"], 24, 0.45]],   // 20
                [[["snowplow", "tank", "hider", "balloonbot", "snowdrone", "emberbat"], 34, 0.38]],   // 21
                [["skyblimp", 1, 0], ["glaciergolem", 2, 8], [["drone", "thunderbird"], 10, 0.4]],   // 22
                [["boss", 1, 0, 6000], ["yetimech", 2, 8], [["tank", "obsidian", "staticbot", "tesla"], 28, 0.4]],   // 23
                [[["emberbat", "drone", "snowdrone", "hider", "scout", "thunderbird"], 44, 0.25]],   // 24
                [["universegolem", 2, 10], ["magmaking", 1, 0], [["tank", "obsidian", "fireproof", "drone", "planklayer", "tesla"], 40, 0.33]],   // 25
                [["cyclonegolem", 2, 10], [["gustrunner", "staticbot", "balloonbot"], 30, 0.35]],   // 26
                [["skyblimp", 2, 10], [["thunderbird", "snowdrone"], 14, 0.32]],       // 27
                [["boss", 1, 0, 8000], ["pillartitan", 1, 0], [["tank", "snowplow", "obsidian", "planklayer", "mummy"], 34, 0.33]],   // 28
                [[["thunderbird", "emberbat", "drone", "balloonbot", "gustrunner", "hider", "scout"], 52, 0.21]],   // 29
                [["skyblimp", 2, 10], ["cyclonegolem", 2, 10], ["universegolem", 1, 0], [["staticbot", "planklayer", "thunderbird"], 20, 0.35]],   // 30: the big finish
              ] },
    // The Eye of the Storm: the road spirals in through a giant storm to the calm eye in the middle, where your treehouse is.
    // Lightning strikes towers out in the storm, but never towers inside the calm eye (within calmRadius squares of the treehouse).
    storm: { name: "Eye of the Storm", acornDropChance: 0.08, about: "The road spirals through a giant swirling storm to the calm eye in the middle. Lightning strikes towers out in the storm, but towers in the calm eye are safe. The Thunder Titan is waiting! Scores are worth 4.5x.", theme: "storm",
              robotHealth: 1.4,
              lateToughness: { fromWave: 8, perWave: 0.065 },   // after wave 8, robots get 6.5% tougher every wave
              scoreTimes: 4.5,
              lightning: { every: 8, stunSeconds: 2.5, fromWave: 2, calmRadius: 3 },
              islands: [[0, 0, 9, 3], [10, 0, 10, 3], [17, 4, 3, 5], [9, 9, 11, 3], [0, 9, 8, 3], [0, 4, 3, 4], [4, 4, 11, 4]],   // a ring of islands around the calm eye island in the middle
              path: [[0, 1], [18, 1], [18, 10], [2, 10], [2, 4], [15, 4], [15, 7], [9, 7]],
              trees:     [[4, 2], [13, 2], [19, 0], [17, 6], [0, 10], [12, 11], [19, 11], [5, 6]],
              mushrooms: [[1, 5], [7, 9], [16, 9], [11, 2], [12, 5]],
              tallGrass: [[8, 0], [3, 11], [14, 6], [19, 2], [6, 2], [0, 7]],
              waves: [
                [["clanker", 8, 1.0]],                                                  // 1
                [["walker", 6, 1.0], ["gustrunner", 3, 1.2]],                           // 2: the first Gust Runners
                [[["scout", "walker", "hider"], 12, 0.85]],                             // 3
                [["tank", 2, 3], ["thunderbird", 4, 0.4]],                              // 4: the first Thunderbird Drones
                [[["gustrunner", "walker"], 12, 0.7], ["balloonbot", 3, 1.0]],               // 5
                [["staticbot", 3, 2], ["walker", 6, 0.8]],                              // 6: the first Static Bots
                [["yetimech", 1, 0, 1800], [["thunderbird", "drone"], 6, 0.5]],         // 7
                [[["tank", "repair", "staticbot", "planklayer"], 14, 0.7]],                           // 8
                [["thunderbird", 10, 0.3], [["obsidian", "hider"], 10, 0.8]],           // 9
                [["cyclonegolem", 1, 0], [["gustrunner", "thunderbird"], 8, 0.5]],      // 10: the Cyclone Golem
                [[["tank", "obsidian", "tesla", "snowplow", "staticbot"], 22, 0.55]],   // 11
                [["skyblimp", 1, 0], ["thunderbird", 8, 0.35]],                      // 12
                [["glaciergolem", 1, 0], [["staticbot", "tank", "repair"], 16, 0.65]],  // 13
                [[["gustrunner", "scout", "emberbat", "thunderbird"], 34, 0.28]],       // 14
                [["boss", 1, 0, 4500], [["obsidian", "splitter", "diver"], 20, 0.55]],  // 15
                [[["tank", "snowplow", "staticbot", "balloonbot", "thunderbird", "mummy"], 28, 0.48]],   // 16
                [["cyclonegolem", 2, 10], [["snowdrone", "thunderbird"], 10, 0.4]],     // 17
                [[["fireproof", "obsidian", "planklayer", "gustrunner"], 28, 0.42]],         // 18
                [["yetimech", 2, 8], [["drone", "snowdrone", "thunderbird"], 12, 0.38]],   // 19
                [["universegolem", 1, 0], [["tank", "obsidian", "staticbot", "repair"], 26, 0.42]],   // 20
                [[["snowplow", "tank", "hider", "thunderbird", "snowdrone", "gustrunner"], 36, 0.36]],   // 21
                [["cyclonegolem", 2, 8], ["skyblimp", 1, 0], [["thunderbird", "emberbat"], 12, 0.35]],   // 22
                [["boss", 1, 0, 6500], ["yetimech", 2, 8], [["tank", "obsidian", "staticbot", "tesla"], 30, 0.38]],   // 23
                [[["thunderbird", "drone", "balloonbot", "hider", "gustrunner"], 46, 0.24]],   // 24
                [["universegolem", 2, 10], ["cyclonegolem", 1, 0], [["tank", "obsidian", "fireproof", "staticbot", "thunderbird", "tesla"], 40, 0.32]],   // 25
                [["glaciergolem", 2, 8], [["gustrunner", "staticbot", "thunderbird"], 36, 0.3]],   // 26
                [["cyclonegolem", 3, 8], ["skyblimp", 1, 0], [["thunderbird", "snowdrone"], 14, 0.32]],   // 27
                [["boss", 1, 0, 9000], ["universegolem", 2, 9], [["tank", "snowplow", "planklayer", "staticbot", "balloonbot"], 36, 0.32]],   // 28
                [[["thunderbird", "emberbat", "drone", "snowdrone", "gustrunner", "hider", "scout"], 56, 0.2]],   // 29: the whole storm at once
                [["thundertitan", 1, 0]],                                               // 30: the Thunder Titan
              ] },

    // ===== WORLD 2: THE SUNKEN KINGDOM (opens after you beat the Eye of the Storm on Normal or harder) =====
    coralreef: { name: "The Coral Reef", world: 2, acornDropChance: 0.08, theme: "reef",
              about: "Two factories! The road climbs a staircase of coral ledges up to the treehouse, and a second road joins it from the deep. Sub Bots and Torpedo Bots swim in! Crabs hit 50% harder here. Scores are worth 5x.",
              robotHealth: 1.5, scoreTimes: 5, lateToughness: { fromWave: 8, perWave: 0.06 },
              towerBoosts: { crab: { damageTimes: 1.5 } },
              path: [[0,  10],  [4,  10],  [4,  7],  [8,  7],  [8,  4],  [12,  4],  [12,  1],  [19,  1]],
              extraPaths: [[[19,  10],  [15,  10],  [15,  4],  [12,  4]]],   // a second factory on the right: its road joins the main road
              // A staircase of coral ledges up to the treehouse, and a second factory on the right. Trees are coral, mushrooms are sea anemones, tall grass is sea grass.
              trees:     [[16,  0],  [3,  5],  [12,  9],  [7,  5],  [16,  9],  [2,  1],  [11,  5],  [6,  1],  [10,  1]],
              mushrooms: [[19,  5],  [6,  10],  [1,  6],  [10,  10],  [5,  6]],
              tallGrass: [[14,  10],  [0,  2],  [9,  6],  [4,  2],  [13,  6],  [0,  11],  [8,  2]],
              waves: [
                [["clanker", 10, 1.0]],                                                 // 1
                [["torpedo", 5, 1.1]],                                                  // 2: the first Torpedo Bots
                [["crabclaw", 4, 1.4], ["scout", 6, 0.7]],                                 // 3: the first Crab Claw Bots
                [["subbot", 2, 2.5], ["clanker", 8, 0.6]],                              // 4: the first Sub Bots
                [["boss", 1, 0, 1800], ["torpedo", 6, 0.8]],                            // 5
                [[["clambot", "walker"], 8, 1.1]],                                         // 6: the first Clam Bots
                [["jellybot", 3, 0.7], ["walker", 6, 0.8]],                             // 7: the first Jelly Drones
                [[["torpedo", "scout"], 14, 0.55]],                                     // 8
                [["starfish", 3, 2.2], ["subbot", 3, 1.8]],                                // 9: the first Starfish Bots
                [["boss", 1, 0, 3200], [["jellybot", "torpedo"], 8, 0.6]],              // 10
                [[["crabclaw", "repair"], 8, 1.3]],                                        // 11
                [["torpedo", 18, 0.35]],                                                // 12: a torpedo storm
                [[["subbot", "subbot", "jellybot"], 12, 0.9]],                          // 13
                [["hider", 8, 0.8], ["starfish", 4, 1.6]],                                 // 14
                [["pufferbot", 1, 0], ["torpedo", 8, 0.6]],                             // 15: the Puffer Bot (miniboss)
                [[["jellybot", "drone"], 12, 0.45]],                                    // 16
                [[["crabclaw", "clambot", "subbot"], 14, 1]],                              // 17
                [[["scout", "torpedo", "hider"], 22, 0.4]],                             // 18
                [["tesla", 3, 2], [["starfish", "clambot"], 14, 0.8]],                     // 19
                [["boss", 2, 5, 5000], [["jellybot", "subbot"], 12, 0.7]],              // 20
                [[["torpedo", "torpedo", "repair"], 21, 0.45]],                         // 21
                [[["starfish", "subbot"], 14, 1], ["jellybot", 8, 0.4]],                   // 22
                [["cyclonegolem", 1, 0], [["walker", "torpedo"], 16, 0.5]],             // 23
                [[["hider", "jellybot", "subbot", "scout"], 24, 0.5]],                  // 24
                [["pufferbot", 2, 6], ["boss", 1, 0, 6500]],                            // 25: two Puffer Bots!
                [[["crabclaw", "tesla", "clambot"], 18, 0.9]],                             // 26
                [["torpedo", 30, 0.25]],                                                // 27
                [[["jellybot", "thunderbird", "drone"], 21, 0.35], ["subbot", 6, 1.2]], // 28
                [["boss", 3, 4, 7000], [["subbot", "repair", "torpedo"], 18, 0.7]],     // 29
                [["sludgeleviathan", 2, 8], ["cyclonegolem", 1, 0], [["subbot", "torpedo", "jellybot", "splitter", "repair"], 25, 0.5]],   // 30: the big finish
              ] },
    kelpforest: { name: "The Kelp Forest", world: 2, acornDropChance: 0.09, theme: "kelp",
              about: "A long road that snakes up and down through towering kelp, and Hiders love to sneak through it. Water Frogs hit 50% harder here. Scores are worth 5.5x.",
              robotHealth: 1.6, scoreTimes: 5.5, lateToughness: { fromWave: 8, perWave: 0.06 },
              towerBoosts: { water: { damageTimes: 1.5 } },
              path: [[0,  1],  [2,  1],  [2,  10],  [5,  10],  [5,  1],  [8,  1],  [8,  10],  [11,  10],  [11,  1],  [14,  1],  [14,  10],  [17,  10],  [17,  5],  [19,  5]],
              // The road snakes up and down between tall walls of kelp. Trees are kelp, mushrooms are sea urchins, tall grass is sea grass.
              trees:     [[5,  0],  [1,  9],  [9,  0],  [13,  0],  [0,  5],  [9,  9],  [17,  0],  [4,  5],  [13,  9]],
              mushrooms: [[3,  1],  [12,  5],  [16,  5],  [7,  10],  [15,  1]],
              tallGrass: [[19,  1],  [6,  6],  [1,  2],  [10,  6],  [19,  10],  [18,  6],  [5,  11]],
              waves: [
                [[["walker", "hider"], 8, 1.0]],                                        // 1
                [["torpedo", 6, 0.9], ["clanker", 6, 0.7]],                             // 2
                [["hider", 6, 0.9], ["hermitbot", 4, 1.5]],                                // 3: the first Hermit Bots
                [["jellybot", 5, 0.6], ["subbot", 2, 2]],                               // 4
                [["boss", 1, 0, 2600], ["hider", 6, 0.8]],                              // 5
                [[["torpedo", "walker", "hider"], 15, 0.6]],                            // 6
                [["octobot", 3, 2], ["subbot", 5, 1.3]],                                   // 7: the first Octo-Bots
                [["jellybot", 10, 0.35]],                                               // 8: a swarm of Jelly Drones
                [[["hider", "eelbot", "tesla"], 12, 0.9]],                                 // 9: the first Electric Eel Bots
                [["yetimech", 1, 0], ["torpedo", 10, 0.5]],                             // 10
                [[["subbot", "hermitbot"], 10, 1.1]],                                      // 11
                [["drone", 6, 0.6], ["jellybot", 6, 0.5], ["hider", 6, 0.7]],           // 12
                [[["gustrunner", "torpedo"], 16, 0.45]],                                // 13
                [["eelbot", 4, 1.8], [["hider", "subbot"], 10, 0.9]],                      // 14
                [["seaturtle", 1, 0], ["jellybot", 8, 0.4]],                            // 15: the Sea Turtle Fortress (miniboss)
                [[["octobot", "hider"], 12, 1]],                                           // 16
                [["torpedo", 24, 0.3]],                                                 // 17
                [[["balloonbot", "jellybot"], 12, 0.6], ["tank", 5, 1.3]],              // 18
                [[["hermitbot", "repair", "octobot"], 18, 0.8]],                           // 19
                [["boss", 2, 4, 6000], ["glaciergolem", 1, 0]],                         // 20
                [[["hider", "scout", "torpedo", "gustrunner"], 28, 0.35]],              // 21
                [[["eelbot", "subbot", "tesla"], 15, 1]],                                  // 22
                [["skyblimp", 1, 0], ["hider", 12, 0.6]],                               // 23
                [[["jellybot", "thunderbird", "balloonbot"], 20, 0.4]],                 // 24
                [["seaturtle", 1, 0], ["yetimech", 1, 0], [["subbot", "hider"], 14, 0.7]],   // 25: the Sea Turtle Fortress again
                [[["octobot", "hermitbot", "repair"], 18, 0.9]],                           // 26
                [["cyclonegolem", 2, 7], [["torpedo", "jellybot"], 16, 0.45]],          // 27
                [[["hider", "subbot", "eelbot", "octobot"], 24, 0.6]],                     // 28
                [["pharaohmachine", 1, 0], ["boss", 2, 4, 8000], ["jellybot", 12, 0.35]],   // 29
                [["glaciergolem", 2, 8], ["pharaohmachine", 1, 0], [["hider", "subbot", "torpedo", "jellybot", "repair"], 28, 0.45]],   // 30: the big finish
              ] },
    clambay: { name: "The Giant Clam Bay", world: 2, acornDropChance: 0.09, theme: "bay",
              about: "A sunny bay full of giant clams and seashells. The robots come from the right, and the road spirals into the middle of the bay, where your treehouse sits. Crabs feel right at home here!",
              robotHealth: 1.9, scoreTimes: 5.6, lateToughness: { fromWave: 8, perWave: 0.06 },
              towerBoosts: { crab: { damageTimes: 1.5 } },
              path: [[19, 8], [16, 8], [16, 11], [1, 11], [1, 6], [6, 6], [6, 1], [13, 1], [13, 7], [10, 7]],
              // The road spirals in from the RIGHT to the treehouse in the middle of the bay. Trees are giant clams, mushrooms are sea anemones.
              trees:     [[3, 3], [16, 4], [9, 9], [2, 8], [18, 1], [11, 4], [4, 9], [8, 3]],
              mushrooms: [[14, 10], [0, 2], [8, 9], [15, 2], [3, 7]],
              tallGrass: [[11, 9], [0, 9], [18, 5], [9, 4], [5, 3], [17, 10], [12, 0]],
              waves: [
                [["clambot", 4, 1.5], ["walker", 6, 0.9]],                              // 1: Clam Bots!
                [["crabclaw", 5, 1.1]],                                                 // 2
                [[["starfish", "scout"], 10, 0.8]],                                     // 3
                [["clambot", 6, 1], ["torpedo", 6, 0.6]],                               // 4
                [["boss", 1, 0, 2800], [["clambot", "crabclaw"], 8, 0.9]],              // 5
                [[["jellybot", "starfish"], 10, 0.7]],                                  // 6
                [["hermitbot", 6, 1.1], ["subbot", 3, 1.6]],                            // 7
                [[["clambot", "clambot", "repair"], 12, 0.9]],                          // 8
                [["octobot", 3, 2], [["crabclaw", "scout"], 10, 0.6]],                  // 9
                [["seaturtle", 1, 0], [["clambot", "starfish"], 10, 0.7]],              // 10: the Sea Turtle Fortress visits
                [[["crabclaw", "tank"], 12, 1]],                                        // 11
                [["mantabot", 6, 0.7], ["clambot", 6, 0.8]],                            // 12
                [[["starfish", "starfish", "hermitbot"], 15, 0.7]],                     // 13
                [["eelbot", 4, 1.6], [["clambot", "subbot"], 10, 0.8]],                 // 14
                [["pufferbot", 2, 5], [["crabclaw", "clambot"], 10, 0.7]],              // 15: two Puffer Bots
                [[["anglerbot", "clambot", "repair"], 15, 0.8]],                        // 16
                [["torpedo", 20, 0.3], ["clambot", 6, 0.8]],                            // 17
                [[["barnaclebot", "crabclaw", "starfish"], 18, 0.7]],                   // 18
                [["boss", 2, 5, 6000], [["clambot", "hermitbot"], 12, 0.7]],            // 19
                [["seaturtle", 1, 0], ["pufferbot", 1, 0], [["clambot", "octobot"], 12, 0.8]],   // 20
                [[["mantabot", "jellybot", "thunderbird"], 20, 0.4]],                   // 21
                [[["clambot", "crabclaw", "tesla", "repair"], 20, 0.7]],                // 22
                [["sludgeleviathan", 1, 0], [["starfish", "eelbot"], 14, 0.6]],         // 23
                [[["clambot", "clambot", "anglerbot", "barnaclebot"], 22, 0.6]],        // 24
                [["seaturtle", 2, 8], [["crabclaw", "subbot"], 16, 0.6]],               // 25
                [[["hermitbot", "starfish", "octobot", "clambot"], 26, 0.5]],           // 26
                [["cyclonegolem", 1, 0], ["pufferbot", 2, 6], [["clambot", "torpedo"], 16, 0.5]],   // 27
                [[["tank", "clambot", "eelbot", "repair"], 26, 0.55]],                  // 28
                [["boss", 3, 4, 9000], ["seaturtle", 1, 0], [["clambot", "crabclaw", "starfish"], 20, 0.5]],   // 29
                [["clamtitan", 1, 0], [["clambot", "crabclaw", "hermitbot", "starfish"], 24, 0.6]],   // 30: the TITAN CLAM
              ] },
    // ---- World 2: Pirate Waters and Volcanic Vents ----
    piratecove: { name: "Pirate Cove", world: 2, acornDropChance: 0.09, theme: "cove",
              robotHealth: 2.1, scoreTimes: 6.0, lateToughness: { fromWave: 8, perWave: 0.06 }, towerBoosts: { crab: { damageTimes: 1.3 } },
              about: "A pirates' hideout on a sea floor covered in gold coins and treasure chests. The road is a wooden boardwalk that winds back and forth through the loot.",
              path: [[0, 3], [5, 3], [5, 9], [9, 9], [9, 2], [14, 2], [14, 8], [17, 8]],
              goldPiles: [[0, 5], [0, 9], [16, 0], [17, 4]],   // big heaps of gold on the sides (each covers 3 x 2 squares)
              trees: [[15,  1],  [3,  0],  [11,  10],  [19,  1],  [6,  6],  [15,  10],  [10,  6],  [19,  10],  [5,  2]], mushrooms: [[1,  11],  [18,  6],  [5,  11],  [0,  7],  [9,  11]], tallGrass: [[17,  2],  [4,  7],  [13,  11],  [8,  7],  [17,  11],  [12,  7],  [7,  3]],
              waves: [
                [["piratebot", 4, 1.42], ["walker", 2, 1.12]],                                         // 1: first piratebot
                [["walker", 7, 1.09]],                                                                 // 2
                [["kegbot", 4, 1.37], ["tank", 4, 1.07]],                                              // 3: first kegbot
                [["parrotbot", 4, 0.83], ["walker", 5, 1.04]],                                         // 4
                [["boss", 1, 0, 3200], ["parrotbot", 4, 1.31], ["walker", 2, 1.01]],                   // 5: boss
                [[["crabclaw", "parrotbot"], 10, 0.98]],                                               // 6
                [[["tank", "scout"], 11, 0.95]],                                                       // 7
                [["parrotbot", 6, 0.74], [["repair", "walker"], 6, 0.93]],                             // 8
                [[["parrotbot", "kegbot"], 13, 0.9]],                                                  // 9
                [["pufferbot", 1, 0], [["scout", "hermitbot"], 8, 0.87]],                              // 10: pufferbot
                [[["parrotbot", "kegbot"], 15, 0.84]],                                                 // 11
                [[["parrotbot", "jellybot"], 8, 0.65], [["scout", "walker"], 8, 0.81]],                // 12
                [[["repair", "parrotbot"], 17, 0.79]],                                                 // 13
                [[["walker", "piratebot"], 18, 0.76]],                                                 // 14
                [["boss", 2, 6, 4500], [["tank", "kegbot"], 11, 0.73]],                                // 15: boss
                [[["parrotbot", "jellybot"], 9, 0.56], [["crabclaw", "repair", "piratebot"], 10, 0.7]],   // 16
                [[["scout", "subbot", "repair"], 20, 0.67]],                                           // 17
                [[["walker", "crabclaw", "tank"], 21, 0.65]],                                          // 18
                [[["crabclaw", "hermitbot", "scout"], 22, 0.62]],                                      // 19
                [["seaturtle", 1, 0], [["parrotbot", "jellybot"], 7, 0.47], [["scout", "hermitbot", "torpedo"], 7, 0.59]],   // 20: seaturtle
                [[["tank", "kegbot", "hermitbot"], 24, 0.56]],                                         // 21
                [[["subbot", "crabclaw", "tank"], 25, 0.53]],                                          // 22
                [[["hermitbot", "piratebot", "kegbot"], 26, 0.51]],                                    // 23
                [[["parrotbot", "jellybot"], 13, 0.38], [["kegbot", "hermitbot", "torpedo", "repair"], 14, 0.48]],   // 24
                [["pufferbot", 2, 6], ["boss", 1, 0, 7000], [["piratebot", "repair", "crabclaw", "tank"], 17, 0.45]],   // 25: pufferbot
                [[["piratebot", "scout", "torpedo", "tank"], 28, 0.42]],                               // 26
                [[["torpedo", "kegbot", "crabclaw", "hermitbot"], 29, 0.39]],                          // 27
                [[["jellybot", "parrotbot"], 15, 0.3], [["hermitbot", "subbot", "piratebot", "torpedo"], 15, 0.37]],   // 28
                [[["kegbot", "parrotbot", "crabclaw", "repair"], 31, 0.34]],                           // 29
                [["boss", 2, 6, 10000], ["seaturtle", 1, 0], ["pufferbot", 1, 0], [["piratebot", "kegbot", "piratebot", "parrotbot"], 26, 0.45]],   // 30: FINALE
              ] },
    skullisland: { name: "Skull Island Lagoon", world: 2, acornDropChance: 0.09, theme: "lagoon",
              robotHealth: 2.3, scoreTimes: 6.4, lateToughness: { fromWave: 8, perWave: 0.06 },
              tunnel: { x: 8, y: 3, w: 5, h: 5 },   // the giant skull rock in the middle: robots inside its tunnel can't be hit
              about: "A spooky, dark lagoon under Skull Island, full of skull-shaped rocks and old bones. Robots come from TWO factories on the left, meet in the middle and walk THROUGH a giant skull rock, where your towers can't hit them!",
              path: [[0, 2], [7, 2], [7, 6], [13, 6], [13, 10], [16, 10]],
              extraPaths: [[[0,  10],  [4,  10],  [4,  6],  [7,  6]]],
              trees: [[15,  6],  [2,  11],  [10,  2],  [19,  6],  [6,  11],  [14,  2],  [1,  7],  [10,  11],  [18,  2]], mushrooms: [[5,  7],  [14,  11],  [0,  3],  [9,  7],  [18,  11]], tallGrass: [[4,  3],  [8,  3],  [17,  7],  [12,  3],  [16,  3],  [3,  8],  [7,  8]],
              waves: [
                [["skelebot", 4, 1.42], ["parrotbot", 2, 1.12]],                                       // 1: first skelebot
                [["anglerbot", 7, 1.09]],                                                              // 2
                [["piratebot", 4, 1.37], ["skelebot", 4, 1.07]],                                       // 3: first piratebot
                [["parrotbot", 4, 0.83], ["starfish", 5, 1.04]],                                       // 4
                [["pufferbot", 1, 0], ["kegbot", 4, 1.31], ["parrotbot", 2, 1.01]],                    // 5: pufferbot
                [[["hider", "crabclaw"], 10, 0.98]],                                                   // 6
                [[["starfish", "kegbot"], 11, 0.95]],                                                  // 7
                [["parrotbot", 6, 0.74], [["anglerbot", "eelbot"], 6, 0.93]],                          // 8
                [[["parrotbot", "skelebot"], 13, 0.9]],                                                // 9
                [["boss", 1, 0, 5000], [["anglerbot", "tank"], 8, 0.87]],                              // 10: boss
                [[["parrotbot", "skelebot"], 15, 0.84]],                                               // 11
                [[["parrotbot", "mantabot"], 8, 0.65], [["parrotbot", "hider"], 8, 0.81]],             // 12
                [[["skelebot", "crabclaw"], 17, 0.79]],                                                // 13
                [[["splitter", "hider"], 18, 0.76]],                                                   // 14
                [["seaturtle", 1, 0], [["starfish", "skelebot"], 11, 0.73]],                           // 15: seaturtle
                [[["parrotbot", "mantabot"], 9, 0.56], [["tank", "starfish", "kegbot"], 10, 0.7]],     // 16
                [[["tank", "anglerbot", "starfish"], 20, 0.67]],                                       // 17
                [[["tank", "starfish", "eelbot"], 21, 0.65]],                                          // 18
                [[["splitter", "starfish", "piratebot"], 22, 0.62]],                                   // 19
                [["boss", 2, 5, 7000], [["mantabot", "parrotbot"], 7, 0.47], [["parrotbot", "tank", "splitter"], 7, 0.59]],   // 20: boss
                [[["splitter", "kegbot", "tank"], 24, 0.56]],                                          // 21
                [[["kegbot", "crabclaw", "starfish"], 25, 0.53]],                                      // 22
                [[["splitter", "crabclaw", "anglerbot"], 26, 0.51]],                                   // 23
                [[["parrotbot", "mantabot"], 13, 0.38], [["piratebot", "hider", "skelebot", "eelbot"], 14, 0.48]],   // 24
                [["cyclonegolem", 1, 0], ["pufferbot", 1, 0], [["tank", "eelbot", "starfish", "piratebot"], 17, 0.45]],   // 25: cyclonegolem
                [[["starfish", "eelbot", "crabclaw", "tank"], 28, 0.42]],                              // 26
                [[["parrotbot", "crabclaw", "anglerbot", "eelbot"], 29, 0.39]],                        // 27
                [[["parrotbot", "mantabot"], 15, 0.3], [["tank", "piratebot", "parrotbot", "anglerbot"], 15, 0.37]],   // 28
                [[["starfish", "crabclaw", "kegbot", "piratebot"], 31, 0.34]],                         // 29
                [["captainbarnacle", 1, 0], [["skelebot", "piratebot", "kegbot", "skelebot"], 24, 0.6]],             // 30: FINALE: Captain Barnacle
              ] },
    ghostship: { name: "The Ghost Ship", world: 2, acornDropChance: 0.09, theme: "ghost",
              robotHealth: 2.0, scoreTimes: 6.8, lateToughness: { fromWave: 8, perWave: 0.06 }, towerBoosts: { nightowl: { damageTimes: 1.4 } },
              about: "The rotting deck of a ghost ship that sank long ago. Ghost lanterns glow green, cannons point every way, and the robots follow a trail of glowing ghost slime from the right.",
              path: [[19, 10], [13, 10], [13, 6], [2, 6], [2, 1], [9, 1], [9, 4], [17, 4], [17, 1]],
              trees: [[3,  2],  [7,  2],  [16,  6],  [3,  11],  [11,  2],  [7,  11],  [15,  2],  [2,  7],  [11,  11]], mushrooms: [[19,  2],  [6,  7],  [15,  11],  [1,  3],  [10,  7]], tallGrass: [[19,  11],  [5,  3],  [14,  7],  [18,  7],  [13,  3],  [0,  8],  [4,  8]],
              waves: [
                [["ghostbot", 4, 1.42], ["tank", 2, 1.12]],                                            // 1: first ghostbot
                [["jellybot", 4, 1.09]],                                                               // 2
                [["skelebot", 4, 1.37], ["skelebot", 4, 1.07]],                                        // 3: first skelebot
                [["parrotbot", 2, 0.83], ["ghostbot", 5, 1.04]],                                       // 4
                [["boss", 1, 0, 4500], ["parrotbot", 2, 1.31], ["octobot", 2, 1.01]],                  // 5: boss
                [[["hider", "tank"], 10, 0.98]],                                                       // 6
                [[["skelebot", "hider"], 11, 0.95]],                                                   // 7
                [["parrotbot", 3, 0.74], [["anglerbot", "kegbot"], 6, 0.93]],                          // 8
                [[["jellybot", "repair"], 13, 0.9]],                                                   // 9
                [["seaturtle", 1, 0], [["hider", "parrotbot"], 8, 0.87]],                              // 10: seaturtle
                [[["ghostbot", "skelebot"], 15, 0.84]],                                                // 11
                [[["jellybot", "parrotbot"], 4, 0.65], [["tank", "kegbot"], 8, 0.81]],                 // 12
                [[["octobot", "jellybot"], 17, 0.79]],                                                 // 13
                [[["anglerbot", "repair"], 18, 0.76]],                                                 // 14
                [["pufferbot", 2, 6], [["octobot", "anglerbot"], 11, 0.73]],                           // 15: pufferbot
                [[["parrotbot", "mantabot"], 4, 0.56], [["tank", "jellybot", "skelebot"], 10, 0.7]],   // 16
                [[["ghostbot", "repair", "tank"], 20, 0.67]],                                          // 17
                [[["octobot", "skelebot", "piratebot"], 21, 0.65]],                                    // 18
                [[["ghostbot", "octobot", "anglerbot"], 22, 0.62]],                                    // 19
                [["boss", 2, 5, 9000], ["ghostbot", 6, 0.8], [["mantabot", "parrotbot"], 4, 0.47], [["ghostbot", "repair", "piratebot"], 7, 0.59]],   // 20: boss
                [[["kegbot", "piratebot", "tank"], 24, 0.56]],                                         // 21
                [[["repair", "kegbot", "ghostbot"], 25, 0.53]],                                        // 22
                [[["kegbot", "repair", "piratebot"], 26, 0.51]],                                       // 23
                [[["jellybot", "parrotbot"], 6, 0.38], [["piratebot", "kegbot", "ghostbot", "hider"], 14, 0.48]],   // 24
                [["cyclonegolem", 1, 0], ["seaturtle", 1, 0], [["hider", "skelebot", "tank", "ghostbot"], 17, 0.45]],   // 25: cyclonegolem
                [[["kegbot", "piratebot", "skelebot", "hider"], 28, 0.42]],                            // 26
                [[["repair", "parrotbot", "octobot", "tank"], 29, 0.39]],                              // 27
                [[["parrotbot", "mantabot"], 8, 0.3], [["parrotbot", "skelebot", "repair", "piratebot"], 15, 0.37]],   // 28
                [[["tank", "kegbot", "hider", "ghostbot"], 31, 0.34]],                                 // 29
                [["ghostcaptain", 1, 0], [["ghostbot", "skelebot", "piratebot", "kegbot"], 24, 0.6]],   // 30: FINALE
              ] },
    steamfields: { name: "Steam Fields", world: 2, acornDropChance: 0.09, theme: "steam",
              robotHealth: 3.6, robotSpeed: 1.3, scoreTimes: 7.2, lateToughness: { fromWave: 8, perWave: 0.1 },
              about: "A sea floor of little vents puffing hot steam, crusted with yellow sulfur and giant tube worms. The road crosses over itself in the middle!",
              path: [[0, 6], [14, 6], [14, 1], [6, 1], [6, 10], [17, 10], [17, 3]],
              trees: [[8,  2],  [4,  11],  [12,  2],  [8,  11],  [3,  7],  [12,  11],  [7,  7],  [16,  11],  [2,  3]], mushrooms: [[11,  7],  [15,  7],  [10,  3],  [19,  7],  [1,  8]], tallGrass: [[18,  3],  [5,  8],  [0,  4],  [9,  8],  [4,  4],  [13,  8],  [3,  0]],
              waves: [
                [["steambot", 6, 1.42], ["walker", 2, 1.12]],                                          // 1: first steambot
                [["subbot", 10, 1.09]],                                                                 // 2
                [["wormbot", 6, 1.37], ["clambot", 6, 1.07]],                                          // 3: first wormbot
                [["mantabot", 8, 0.83], ["barnaclebot", 7, 1.04]],                                     // 4
                [["boss", 1, 0, 5000], ["subbot", 8, 1.01]],                                           // 5: boss
                [[["tank", "torpedo"], 14, 0.98]],                                                     // 6
                [[["walker", "torpedo"], 15, 0.95]],                                                   // 7
                [["mantabot", 14, 0.74], [["tesla", "tank"], 8, 0.93]],                                 // 8
                [[["steambot", "clambot"], 18, 0.9]],                                                  // 9
                [["pufferbot", 1, 0], [["repair", "steambot"], 11, 0.87]],                              // 10: pufferbot
                [[["subbot", "barnaclebot"], 21, 0.84]],                                               // 11
                [[["mantabot", "jellybot"], 18, 0.65], [["barnaclebot", "torpedo"], 11, 0.81]],          // 12
                [[["repair", "tank"], 24, 0.79]],                                                      // 13
                [[["tank", "steambot"], 25, 0.76]],                                                    // 14
                [["boss", 2, 6, 7500], [["wormbot", "tank"], 15, 0.73]],                               // 15: boss
                [[["mantabot", "jellybot"], 20, 0.56], [["torpedo", "clambot", "wormbot"], 14, 0.7]],   // 16
                [[["octobot", "subbot", "barnaclebot"], 28, 0.67]],                                    // 17
                [[["walker", "steambot", "wormbot"], 29, 0.65]],                                       // 18
                [[["wormbot", "barnaclebot", "tank"], 31, 0.62]],                                      // 19
                [["cyclonegolem", 1, 0], [["mantabot", "jellybot"], 15, 0.47], [["octobot", "clambot", "steambot"], 10, 0.59]],   // 20: cyclonegolem
                [[["tank", "repair", "barnaclebot"], 34, 0.56]],                                       // 21
                [[["tesla", "steambot", "torpedo"], 35, 0.53]],                                        // 22
                [[["tesla", "barnaclebot", "wormbot"], 36, 0.51]],                                     // 23
                [[["mantabot", "jellybot"], 29, 0.38], [["steambot", "subbot", "tesla", "clambot"], 20, 0.48]],   // 24
                [["seaturtle", 1, 0], ["pufferbot", 1, 0], [["steambot", "wormbot", "barnaclebot", "tank"], 24, 0.45]],   // 25: seaturtle
                [[["subbot", "tesla", "tank", "torpedo"], 39, 0.42]],                                  // 26
                [[["walker", "steambot", "tank", "subbot"], 41, 0.39]],                                // 27
                [[["jellybot", "mantabot"], 34, 0.3], [["barnaclebot", "wormbot", "steambot", "tank"], 21, 0.37]],   // 28
                [[["repair", "barnaclebot", "tesla", "wormbot"], 43, 0.34]],                           // 29
                [["boss", 3, 5, 12000], ["cyclonegolem", 1, 0], [["steambot", "wormbot", "barnaclebot", "tesla"], 42, 0.4]],   // 30: FINALE
              ] },
    blacksmoker: { name: "Black Smoker Canyon", world: 2, acornDropChance: 0.09, theme: "smoker",
              robotHealth: 4.6, scoreTimes: 7.6, lateToughness: { fromWave: 8, perWave: 0.06 }, towerBoosts: { water: { damageTimes: 1.3 } },
              about: "A deep canyon of black rock with glowing orange cracks and tall chimneys pouring black smoke. The road snakes up and down the canyon from the right.",
              path: [[19, 5], [16, 5], [16, 1], [11, 1], [11, 10], [7, 10], [7, 2], [3, 2], [3, 8]],
              trees: [[13,  2],  [0,  7],  [9,  11],  [17,  2],  [4,  7],  [13,  11],  [8,  7],  [17,  11],  [12,  7]], mushrooms: [[16,  7],  [15,  3],  [19,  3],  [6,  8],  [1,  4]], tallGrass: [[10,  8],  [5,  4],  [14,  8],  [0,  0],  [9,  4],  [18,  8],  [4,  0]],
              waves: [
                [["smokerbot", 4, 1.42], ["anglerbot", 2, 1.12]],                                      // 1: first smokerbot
                [["clambot", 7, 1.09]],                                                                // 2
                [["magmacrab", 4, 1.37], ["clambot", 4, 1.07]],                                        // 3: first magmacrab
                [["mantabot", 4, 0.83], ["tank", 5, 1.04]],                                            // 4
                [["pufferbot", 1, 0], ["steambot", 4, 1.31], ["tank", 2, 1.01]],                       // 5: pufferbot
                [[["anglerbot", "fireproof"], 10, 0.98]],                                              // 6
                [[["smokerbot", "clambot"], 11, 0.95]],                                                // 7
                [["mantabot", 6, 0.74], [["steambot", "anglerbot"], 6, 0.93]],                         // 8
                [[["steambot", "eelbot"], 13, 0.9]],                                                   // 9
                [["magmaking", 1, 0], [["smokerbot", "steambot"], 8, 0.87]],                           // 10: magmaking
                [[["smokerbot", "anglerbot"], 15, 0.84]],                                              // 11
                [[["mantabot", "emberbat"], 8, 0.65], [["wormbot", "clambot"], 8, 0.81]],              // 12
                [[["steambot", "clambot"], 17, 0.79]],                                                 // 13
                [[["anglerbot", "hider"], 18, 0.76]],                                                  // 14
                [["boss", 2, 5, 9000], [["clambot", "anglerbot"], 11, 0.73]],                          // 15: boss
                [[["emberbat", "mantabot"], 9, 0.56], [["anglerbot", "eelbot", "steambot"], 10, 0.7]],   // 16
                [[["magmacrab", "hider", "obsidian"], 20, 0.67]],                                      // 17
                [[["obsidian", "fireproof", "wormbot"], 21, 0.65]],                                    // 18
                [[["clambot", "steambot", "smokerbot"], 22, 0.62]],                                    // 19
                [["seaturtle", 1, 0], ["pufferbot", 1, 0], [["emberbat", "mantabot"], 7, 0.47], [["wormbot", "anglerbot", "clambot"], 7, 0.59]],   // 20: seaturtle
                [[["steambot", "magmacrab", "smokerbot"], 24, 0.56]],                                  // 21
                [[["clambot", "magmacrab", "smokerbot"], 25, 0.53]],                                   // 22
                [[["fireproof", "obsidian", "hider"], 26, 0.51]],                                      // 23
                [[["emberbat", "mantabot"], 13, 0.38], [["wormbot", "smokerbot", "obsidian", "hider"], 14, 0.48]],   // 24
                [["cyclonegolem", 2, 8], [["steambot", "clambot", "wormbot", "anglerbot"], 17, 0.45]],   // 25: cyclonegolem
                [[["clambot", "anglerbot", "wormbot", "fireproof"], 28, 0.42]],                        // 26
                [[["wormbot", "hider", "fireproof", "anglerbot"], 29, 0.39]],                          // 27
                [[["mantabot", "emberbat"], 15, 0.3], [["wormbot", "tank", "eelbot", "magmacrab"], 15, 0.37]],   // 28
                [[["clambot", "obsidian", "magmacrab", "tank"], 31, 0.34]],                            // 29
                [["magmaking", 2, 8], ["boss", 2, 6, 14000], [["smokerbot", "magmacrab", "obsidian", "wormbot"], 30, 0.38]],   // 30: FINALE
              ] },
    seavolcano: { name: "The Undersea Volcano", world: 2, acornDropChance: 0.09, theme: "seavolcano",
              robotHealth: 2.2, scoreTimes: 8.0, lateToughness: { fromWave: 8, perWave: 0.06 }, towerBoosts: { water: { damageTimes: 1.4 } },
              about: "The heart of the Volcanic Vents: black rock with red-hot magma glowing through the cracks. The map is a perfect mirror: robots come from BOTH sides on two matching roads, and only meet at your treehouse in the middle.",
              mirror: true, base: [9, 7],   // the left road is copied onto the right side, so both halves match exactly
              path: [[0, 3], [3, 3], [3, 10], [6, 10], [6, 6], [8, 6], [8, 8], [9, 8]],   // (a little longer than it used to be)
              trees: [[1, 2], [6, 2], [2, 8], [8, 4]], mushrooms: [[3, 1], [6, 6], [1, 11]], tallGrass: [[0, 0], [8, 1], [2, 6], [6, 11], [9, 11]],
              waves: [
                [["magmacrab", 4, 1.42], ["steambot", 2, 1.12]],                                       // 1: first magmacrab
                [["steambot", 7, 1.09]],                                                               // 2
                [["wormbot", 4, 1.37], ["magmacube", 4, 1.07]],                                        // 3: first wormbot
                [["emberbat", 4, 0.83], ["eelbot", 5, 1.04]],                                          // 4
                [["boss", 1, 0, 7000], ["smokerbot", 4, 1.31], ["diver", 2, 1.01]],                    // 5: boss
                [[["fireproof", "tank"], 10, 0.98]],                                                   // 6
                [[["diver", "magmacube"], 11, 0.95]],                                                  // 7
                [["emberbat", 6, 0.74], [["tank", "fireproof"], 6, 0.93]],                             // 8
                [[["steambot", "repair"], 13, 0.9]],                                                   // 9
                [["magmaking", 1, 0], [["magmacrab", "repair"], 8, 0.87]],                             // 10: magmaking
                [[["smokerbot", "fireproof"], 15, 0.84]],                                              // 11
                [[["emberbat", "mantabot"], 8, 0.65], [["magmacube", "smokerbot"], 8, 0.81]],          // 12
                [[["wormbot", "repair"], 17, 0.79]],                                                   // 13
                [[["wormbot", "magmacube"], 18, 0.76]],                                                // 14
                [["pufferbot", 2, 6], ["seaturtle", 1, 0], [["fireproof", "steambot"], 11, 0.73]],     // 15: pufferbot
                [[["mantabot", "emberbat"], 9, 0.56], [["diver", "repair", "eelbot"], 10, 0.7]],       // 16
                [[["anglerbot", "smokerbot", "repair"], 20, 0.67]],                                    // 17
                [[["obsidian", "eelbot", "magmacrab"], 21, 0.65]],                                     // 18
                [[["anglerbot", "magmacube", "steambot"], 22, 0.62]],                                  // 19
                [["volcanoheart", 1, 0], [["mantabot", "emberbat"], 7, 0.47], [["obsidian", "smokerbot", "diver"], 7, 0.59]],   // 20: volcanoheart
                [[["eelbot", "magmacrab", "tank"], 24, 0.56]],                                         // 21
                [[["magmacube", "obsidian", "steambot"], 25, 0.53]],                                   // 22
                [[["magmacrab", "smokerbot", "tank"], 26, 0.51]],                                      // 23
                [[["emberbat", "mantabot"], 13, 0.38], [["tank", "steambot", "magmacube", "wormbot"], 14, 0.48]],   // 24
                [["magmaking", 2, 8], ["boss", 1, 0, 14000], [["diver", "magmacrab", "fireproof", "magmacube"], 17, 0.45]],   // 25: magmaking
                [[["smokerbot", "steambot", "eelbot", "tank"], 28, 0.42]],                             // 26
                [[["magmacrab", "repair", "diver", "fireproof"], 29, 0.39]],                           // 27
                [[["emberbat", "mantabot"], 15, 0.3], [["wormbot", "fireproof", "magmacube", "diver"], 15, 0.37]],   // 28
                [[["steambot", "magmacrab", "smokerbot", "eelbot"], 31, 0.34]],                        // 29
                [["magmaserpent", 1, 0], [["magmacrab", "smokerbot", "fireproof", "magmacube"], 26, 0.5]],   // 30: FINALE
              ] },
    // ---- World 2: Lost Atlantis (35 waves each) and The Abyss (37, 37 and 40 waves) ----
    poseidongates: { name: "Poseidon's Gates", world: 2, acornDropChance: 0.1, theme: "atlantis",
              robotHealth: 4.9, scoreTimes: 8.4, lateToughness: { fromWave: 8, perWave: 0.06 },   // 35 waves
              about: "The entrance to Lost Atlantis: white marble floors, golden tridents and tall columns. The road is a golden mosaic that weaves up and down, and two GIANT golden tridents send out extra robots. Spend Maple Leaves to smash them!",
              path: [[0, 9], [3, 9], [3, 2], [8, 2], [8, 9], [12, 9], [12, 2], [16, 2], [16, 8]],
              // Two giant golden tridents stand in the middle of the board and send out EXTRA robots (like the Tundra's castle).
              // Tap one to smash it with Maple Leaves: each smash stops 1 of every 4 of its extras; smashed 4 times, it's broken for good.
              tridents: {
                every: 3,              // for every 3rd robot in a wave, a trident sends out an extra one (never a Boss); the two tridents take turns
                fromWave: 2,           // the tridents start sending extras on this wave
                breakCost: 150,        // leaves to smash a trident once
                breakSteps: 4,         // smash it this many times to break it completely
                spots: [
                  { at: [5, 3], path: [[5, 6], [5, 8], [8, 8]] },     // the trident's top-left square (it's 2 wide, 3 tall); its road out of the door joins the main road
                  { at: [10, 2], path: [[10, 5], [10, 7], [12, 7]] },
                ],
              },
              trees: [[2, 1], [5, 4], [10, 4], [14, 4], [18, 1], [5, 11], [10, 11], [18, 10], [6, 7]], mushrooms: [[1, 6], [10, 1], [14, 7], [19, 4], [6, 0]], tallGrass: [[0, 2], [4, 6], [10, 7], [14, 11], [18, 6], [2, 11], [7, 11]],
              waves: [
                [["guardbot", 4, 1.42], ["magmacrab", 2, 1.12]],                                       // 1: first guardbot
                [["eelbot", 7, 1.09]],                                                                 // 2
                [["tritonbot", 4, 1.37], ["tank", 4, 1.07]],                                           // 3: first tritonbot
                [["parrotbot", 4, 0.83], ["guardbot", 5, 1.04]],                                       // 4
                [["boss", 1, 0, 8000], ["seahorsebot", 4, 1.31], ["tank", 2, 1.01]],                   // 5: boss
                [[["piratebot", "repair"], 10, 0.98]],                                                 // 6
                [[["piratebot", "steambot"], 11, 0.95]],                                               // 7
                [["parrotbot", 6, 0.74], [["eelbot", "piratebot"], 6, 0.93]],                          // 8
                [[["magmacrab", "eelbot"], 13, 0.9]],                                                  // 9
                [["pufferbot", 1, 0], [["tritonbot", "steambot"], 8, 0.87]],                           // 10: pufferbot
                [[["piratebot", "seahorsebot"], 15, 0.84]],                                            // 11
                [[["parrotbot", "mantabot"], 8, 0.65], [["tank", "magmacrab"], 8, 0.81]],              // 12
                [[["piratebot", "eelbot"], 17, 0.79]],                                                 // 13
                [[["magmacrab", "piratebot"], 18, 0.76]],                                              // 14
                [["seaturtle", 1, 0], [["hermitbot", "anglerbot"], 11, 0.73]],                         // 15: seaturtle
                [[["mantabot", "parrotbot"], 9, 0.56], [["tritonbot", "anglerbot", "eelbot"], 10, 0.7]],   // 16
                [[["steambot", "piratebot", "tritonbot"], 20, 0.67]],                                  // 17
                [[["hermitbot", "repair", "magmacrab"], 21, 0.65]],                                    // 18
                [[["hermitbot", "steambot", "anglerbot"], 22, 0.62]],                                  // 19
                [["boss", 2, 5, 14000], [["mantabot", "parrotbot"], 7, 0.47], [["anglerbot", "tritonbot", "hermitbot"], 7, 0.59]],   // 20: boss
                [[["hermitbot", "anglerbot", "guardbot"], 24, 0.56]],                                  // 21
                [[["eelbot", "piratebot", "tank"], 25, 0.53]],                                         // 22
                [[["tritonbot", "magmacrab", "guardbot"], 26, 0.51]],                                  // 23
                [[["mantabot", "parrotbot"], 13, 0.38], [["guardbot", "steambot", "seahorsebot", "hermitbot"], 14, 0.48]],   // 24
                [["cyclonegolem", 1, 0], ["pufferbot", 1, 0], [["anglerbot", "seahorsebot", "steambot", "tritonbot"], 17, 0.45]],   // 25: cyclonegolem
                [[["seahorsebot", "anglerbot", "magmacrab", "eelbot"], 28, 0.42]],                     // 26
                [[["seahorsebot", "eelbot", "tank", "steambot"], 29, 0.39]],                           // 27
                [[["parrotbot", "mantabot"], 15, 0.3], [["tritonbot", "hermitbot", "guardbot", "magmacrab"], 15, 0.37]],   // 28
                [[["tank", "eelbot", "tritonbot", "repair"], 31, 0.34]],                               // 29
                [["magmaking", 1, 0], ["boss", 1, 0, 20000], [["hermitbot", "seahorsebot", "repair", "piratebot"], 19, 0.31]],   // 30: magmaking
                [[["tank", "eelbot", "seahorsebot", "tritonbot"], 33, 0.3]],                           // 31
                [[["parrotbot", "mantabot"], 17, 0.24], [["magmacrab", "anglerbot", "tritonbot", "guardbot"], 17, 0.3]],   // 32
                [[["tank", "hermitbot", "magmacrab", "eelbot"], 35, 0.3]],                             // 33
                [[["guardbot", "piratebot", "steambot", "magmacrab"], 36, 0.3]],                       // 34
                [["boss", 3, 5, 24000], ["seaturtle", 2, 10], [["guardbot", "tritonbot", "seahorsebot", "guardbot"], 32, 0.38]],   // 35: FINALE
              ] },
    crystalpalace: { name: "The Crystal Palace", world: 2, acornDropChance: 0.1, theme: "crystalpal",
              robotHealth: 5.8, scoreTimes: 8.8, lateToughness: { fromWave: 8, perWave: 0.06 }, towerBoosts: { wizard: { damageTimes: 1.3 } },   // 35 waves
              about: "A palace made entirely of glowing crystal. The road of blue crystal glass spirals around and around, deeper and deeper into the middle where your treehouse waits.",
              path: [[0, 1], [17, 1], [17, 10], [2, 10], [2, 4], [14, 4], [14, 7], [6, 7]],
              trees: [[19, 4], [19, 9], [0, 7], [8, 5], [11, 5], [5, 8], [10, 8], [15, 11], [4, 11]], mushrooms: [[1, 3], [19, 0], [15, 5], [9, 2], [0, 11]], tallGrass: [[4, 0], [12, 0], [3, 5], [16, 8], [12, 11], [8, 11], [4, 2]],
              waves: [
                [["crystalbot", 4, 1.42], ["crystalbot", 2, 1.12]],                                    // 1: first crystalbot
                [["clambot", 7, 1.09]],                                                                // 2
                [["marblebot", 4, 1.37], ["crystalbot", 4, 1.07]],                                     // 3: first marblebot
                [["shardbot", 4, 0.83], ["smokerbot", 5, 1.04]],                                       // 4
                [["pufferbot", 1, 0], ["guardbot", 4, 1.31], ["smokerbot", 2, 1.01]],                  // 5: pufferbot
                [[["starfish", "tritonbot"], 10, 0.98]],                                               // 6
                [[["clambot", "crystalbot"], 11, 0.95]],                                               // 7
                [["shardbot", 6, 0.74], [["marblebot", "seahorsebot"], 6, 0.93]],                      // 8
                [[["guardbot", "smokerbot"], 13, 0.9]],                                                // 9
                [["boss", 1, 0, 12000], [["seahorsebot", "hider"], 8, 0.87]],                          // 10: boss
                [[["seahorsebot", "tank"], 15, 0.84]],                                                 // 11
                [[["jellybot", "mantabot"], 8, 0.65], [["clambot", "tritonbot"], 8, 0.81]],            // 12
                [[["hider", "clambot"], 17, 0.79]],                                                    // 13
                [[["seahorsebot", "crystalbot"], 18, 0.76]],                                           // 14
                [["seaturtle", 1, 0], ["crystalbot", 8, 0.7], [["splitter", "starfish"], 11, 0.73]],   // 15: seaturtle
                [[["shardbot", "mantabot"], 9, 0.56], [["smokerbot", "seahorsebot", "hider"], 10, 0.7]],   // 16
                [[["tank", "hider", "guardbot"], 20, 0.67]],                                           // 17
                [[["seahorsebot", "clambot", "tank"], 21, 0.65]],                                      // 18
                [[["tank", "tritonbot", "smokerbot"], 22, 0.62]],                                      // 19
                [["cyclonegolem", 1, 0], [["mantabot", "shardbot"], 7, 0.47], [["crystalbot", "hider", "guardbot"], 7, 0.59]],   // 20: cyclonegolem
                [[["crystalbot", "smokerbot", "seahorsebot"], 24, 0.56]],                              // 21
                [[["splitter", "smokerbot", "guardbot"], 25, 0.53]],                                   // 22
                [[["guardbot", "crystalbot", "tank"], 26, 0.51]],                                      // 23
                [[["jellybot", "shardbot"], 13, 0.38], [["splitter", "marblebot", "tank", "smokerbot"], 14, 0.48]],   // 24
                [["boss", 2, 5, 20000], [["tritonbot", "starfish", "splitter", "seahorsebot"], 17, 0.45]],   // 25: boss
                [[["guardbot", "crystalbot", "hider", "marblebot"], 28, 0.42]],                        // 26
                [[["tank", "smokerbot", "tritonbot", "splitter"], 29, 0.39]],                          // 27
                [[["jellybot", "shardbot"], 15, 0.3], [["marblebot", "guardbot", "seahorsebot", "splitter"], 15, 0.37]],   // 28
                [[["starfish", "tritonbot", "marblebot", "guardbot"], 31, 0.34]],                      // 29
                [["seaturtle", 2, 8], ["pufferbot", 2, 8], [["guardbot", "tritonbot", "hider", "tank"], 19, 0.31]],   // 30: seaturtle
                [[["tank", "smokerbot", "tritonbot", "seahorsebot"], 33, 0.3]],                        // 31
                [[["jellybot", "mantabot"], 17, 0.24], [["tritonbot", "crystalbot", "smokerbot", "clambot"], 17, 0.3]],   // 32
                [[["tritonbot", "smokerbot", "clambot", "splitter"], 35, 0.3]],                        // 33
                [[["smokerbot", "guardbot", "starfish", "tritonbot"], 36, 0.3]],                       // 34
                [["boss", 3, 5, 28000], ["cyclonegolem", 1, 0], [["crystalbot", "marblebot", "shardbot", "tritonbot"], 34, 0.36]],   // 35: FINALE
              ] },
    atlantisthrone: { name: "The Throne of Atlantis", world: 2, acornDropChance: 0.1, theme: "throne",
              robotHealth: 3.7, scoreTimes: 9.2, lateToughness: { fromWave: 8, perWave: 0.06 }, towerBoosts: { pegasus: { damageTimes: 1.3 } },   // 35 waves
              about: "The throne room of the lost king of Atlantis, all royal blue and gold. Robots march in from BOTH sides along matching red carpets, past the giant golden throne, to your treehouse in the middle.",
              mirror: true, base: [9, 8], throne: { x: 8, y: 0, w: 4, h: 3 },   // the giant throne at the top (nothing can be built there)
              path: [[0, 2], [5, 2], [5, 6], [2, 6], [2, 10], [7, 10], [7, 9], [9, 9]],
              trees: [[0, 4], [3, 4], [7, 4], [4, 8], [7, 6]], mushrooms: [[1, 8], [8, 11], [3, 0]], tallGrass: [[0, 11], [6, 0], [4, 11], [9, 5]],
              waves: [
                [["marblebot", 4, 1.42], ["marblebot", 2, 1.12]],                                      // 1: first marblebot
                [["guardbot", 7, 1.09]],                                                               // 2
                [["tritonbot", 4, 1.37], ["marblebot", 4, 1.07]],                                      // 3: first tritonbot
                [["shardbot", 4, 0.83], ["marblebot", 5, 1.04]],                                       // 4
                [["boss", 1, 0, 14000], ["crystalbot", 4, 1.31], ["seahorsebot", 2, 1.01]],            // 5: boss
                [[["guardbot", "wormbot"], 10, 0.98]],                                                 // 6
                [[["guardbot", "seahorsebot"], 11, 0.95]],                                             // 7
                [["shardbot", 6, 0.74], [["repair", "seahorsebot"], 6, 0.93]],                         // 8
                [[["wormbot", "marblebot"], 13, 0.9]],                                                 // 9
                [["seaturtle", 1, 0], [["steambot", "seahorsebot"], 8, 0.87]],                         // 10: seaturtle
                [[["skelebot", "tritonbot"], 15, 0.84]],                                               // 11
                [[["parrotbot", "shardbot"], 8, 0.65], [["tritonbot", "tank"], 8, 0.81]],              // 12
                [[["steambot", "repair"], 17, 0.79]],                                                  // 13
                [[["marblebot", "ghostbot"], 18, 0.76]],                                               // 14
                [["cyclonegolem", 1, 0], ["guardbot", 8, 0.6], [["crystalbot", "tank"], 11, 0.73]],    // 15: cyclonegolem
                [[["mantabot", "parrotbot"], 9, 0.56], [["wormbot", "seahorsebot", "tritonbot"], 10, 0.7]],   // 16
                [[["skelebot", "tritonbot", "seahorsebot"], 20, 0.67]],                                // 17
                [[["tank", "tritonbot", "seahorsebot"], 21, 0.65]],                                    // 18
                [[["steambot", "skelebot", "marblebot"], 22, 0.62]],                                   // 19
                [["boss", 2, 5, 26000], [["parrotbot", "shardbot"], 7, 0.47], [["wormbot", "seahorsebot", "repair"], 7, 0.59]],   // 20: boss
                [[["guardbot", "marblebot", "seahorsebot"], 24, 0.56]],                                // 21
                [[["crystalbot", "tank", "guardbot"], 25, 0.53]],                                      // 22
                [[["guardbot", "ghostbot", "repair"], 26, 0.51]],                                      // 23
                [[["parrotbot", "shardbot"], 13, 0.38], [["tritonbot", "ghostbot", "skelebot", "guardbot"], 14, 0.48]],   // 24
                [["magmaking", 1, 0], ["pufferbot", 1, 0], [["tritonbot", "seahorsebot", "guardbot", "wormbot"], 17, 0.45]],   // 25: magmaking
                [[["tank", "wormbot", "tritonbot", "repair"], 28, 0.42]],                              // 26
                [[["marblebot", "ghostbot", "tritonbot", "guardbot"], 29, 0.39]],                      // 27
                [[["shardbot", "parrotbot"], 15, 0.3], [["seahorsebot", "guardbot", "tank", "tritonbot"], 15, 0.37]],   // 28
                [[["wormbot", "crystalbot", "tank", "seahorsebot"], 31, 0.34]],                        // 29
                [["seaturtle", 2, 8], ["boss", 1, 0, 34000], [["wormbot", "tank", "seahorsebot", "skelebot"], 19, 0.31]],   // 30: seaturtle
                [[["seahorsebot", "steambot", "wormbot", "ghostbot"], 33, 0.3]],                       // 31
                [[["shardbot", "mantabot"], 17, 0.24], [["marblebot", "skelebot", "guardbot", "tank"], 17, 0.3]],   // 32
                [[["guardbot", "marblebot", "tank", "crystalbot"], 35, 0.3]],                          // 33
                [[["steambot", "repair", "guardbot", "marblebot"], 36, 0.3]],                          // 34
                [["sunkenking", 1, 0], [["guardbot", "marblebot", "tritonbot", "crystalbot"], 28, 0.55]],   // 35: FINALE
              ] },
    twilightdrop: { name: "The Twilight Drop", world: 2, acornDropChance: 0.1, theme: "twilight",
              robotHealth: 6.0, scoreTimes: 9.6, lateToughness: { fromWave: 8, perWave: 0.06 }, towerBoosts: { nightowl: { damageTimes: 1.3 } },   // 37 waves
              about: "The edge of the deep sea, where the sunlight runs out. Glowing jellyfish and sea pens light the way as the road goes down, step by step, like a giant staircase into the dark.",
              path: [[0, 1], [4, 1], [4, 3], [8, 3], [8, 5], [12, 5], [12, 7], [16, 7], [16, 10], [11, 10]],
              trees: [[2, 4], [6, 6], [10, 8], [14, 10], [18, 9], [7, 1], [11, 2], [15, 4], [3, 9]], mushrooms: [[1, 7], [10, 0], [14, 2], [18, 4], [7, 10]], tallGrass: [[0, 4], [5, 8], [9, 7], [13, 1], [17, 1], [19, 11], [2, 11]],
              waves: [
                [["lanternbot", 4, 1.42], ["tritonbot", 2, 1.12]],                                     // 1: first lanternbot
                [["eelbot", 7, 1.09]],                                                                 // 2
                [["gulperbot", 4, 1.37], ["lanternbot", 4, 1.07]],                                     // 3: first gulperbot
                [["phantomjelly", 4, 0.83], ["guardbot", 5, 1.04]],                                    // 4
                [["boss", 1, 0, 16000], ["phantomjelly", 4, 1.31], ["steambot", 2, 1.01]],             // 5: boss
                [[["tank", "hider"], 10, 0.98]],                                                       // 6
                [[["eelbot", "hider"], 11, 0.95]],                                                     // 7
                [["phantomjelly", 6, 0.74], [["hider", "tank"], 6, 0.93]],                             // 8
                [[["tank", "phantomjelly"], 13, 0.9]],                                                 // 9
                [["rayqueen", 1, 0], [["guardbot", "repair"], 8, 0.87]],                              // 10: rayqueen
                [[["hider", "tank"], 15, 0.84]],                                                       // 11
                [[["shardbot", "phantomjelly"], 8, 0.65], [["eelbot", "phantomjelly"], 8, 0.81]],      // 12
                [[["repair", "tank"], 17, 0.79]],                                                      // 13
                [[["steambot", "tank"], 18, 0.76]],                                                    // 14
                [["seaturtle", 1, 0], ["lanternbot", 8, 0.6], [["divebot", "eelbot"], 11, 0.73]],      // 15: seaturtle
                [[["shardbot", "phantomjelly"], 9, 0.56], [["tritonbot", "phantomjelly", "hider"], 10, 0.7]],   // 16
                [[["divebot", "phantomjelly", "tritonbot"], 20, 0.67]],                                // 17
                [[["tank", "steambot", "hider"], 21, 0.65]],                                           // 18
                [[["gulperbot", "tank", "guardbot"], 22, 0.62]],                                       // 19
                [["boss", 2, 5, 30000], [["mantabot", "phantomjelly"], 7, 0.47], [["gulperbot", "divebot", "guardbot"], 7, 0.59]],   // 20: boss
                [[["tritonbot", "guardbot", "gulperbot"], 24, 0.56]],                                  // 21
                [[["tank", "anglerbot", "phantomjelly"], 25, 0.53]],                                   // 22
                [[["lanternbot", "anglerbot", "steambot"], 26, 0.51]],                                 // 23
                [[["phantomjelly", "mantabot"], 13, 0.38], [["divebot", "hider", "guardbot", "anglerbot"], 14, 0.48]],   // 24
                [["cyclonegolem", 1, 0], [["steambot", "lanternbot", "anglerbot", "repair"], 17, 0.45]],   // 25: cyclonegolem
                [[["guardbot", "eelbot", "tritonbot", "divebot"], 28, 0.42]],                          // 26
                [[["anglerbot", "repair", "phantomjelly", "eelbot"], 29, 0.39]],                       // 27
                [[["shardbot", "mantabot"], 15, 0.3], [["guardbot", "tank", "hider", "gulperbot"], 15, 0.37]],   // 28
                [[["tritonbot", "divebot", "hider", "steambot"], 31, 0.34]],                           // 29
                [["rayqueen", 1, 0], ["seaturtle", 1, 0], [["divebot", "eelbot", "gulperbot", "tritonbot"], 19, 0.31]],    // 30: rayqueen
                [[["lanternbot", "eelbot", "guardbot", "tank"], 33, 0.3]],                             // 31
                [[["shardbot", "mantabot"], 17, 0.24], [["divebot", "hider", "tank", "eelbot"], 17, 0.3]],   // 32
                [[["hider", "anglerbot", "gulperbot", "guardbot"], 35, 0.3]],                          // 33
                [[["lanternbot", "repair", "steambot", "divebot"], 36, 0.3]],                          // 34
                [["boss", 2, 5, 40000], ["pufferbot", 1, 0], [["guardbot", "hider", "tritonbot", "anglerbot"], 22, 0.3]],   // 35: boss
                [[["phantomjelly", "mantabot"], 18, 0.24], [["anglerbot", "lanternbot", "gulperbot", "phantomjelly"], 19, 0.3]],   // 36
                [["boss", 3, 5, 50000], ["seaturtle", 1, 0], [["lanternbot", "gulperbot", "phantomjelly", "divebot"], 36, 0.34]],   // 37: FINALE
              ] },
    midnighttrench: { name: "The Midnight Trench", world: 2, acornDropChance: 0.1, theme: "midnight",
              robotHealth: 7.0, scoreTimes: 10.0, lateToughness: { fromWave: 8, perWave: 0.06 },   // 37 waves
              about: "A long, dark trench where the only light comes from glowing sea creatures. The road zig-zags back and forth across the whole trench from the right, past giant old whale bones.",
              path: [[19, 2], [2, 2], [2, 5], [17, 5], [17, 8], [2, 8], [2, 10], [9, 10]],
              trees: [[5, 0], [11, 0], [17, 0], [6, 3], [13, 3], [8, 6], [14, 6], [5, 11], [14, 11]], mushrooms: [[0, 4], [19, 7], [0, 10], [10, 4], [12, 9]], tallGrass: [[2, 0], [9, 0], [4, 3], [16, 3], [4, 7], [12, 7], [18, 10]],
              waves: [
                [["squidbot", 4, 1.42], ["smokerbot", 2, 1.12]],                                       // 1: first squidbot
                [["smokerbot", 7, 1.09]],                                                              // 2
                [["isopodbot", 4, 1.37], ["wormbot", 4, 1.07]],                                        // 3: first isopodbot
                [["phantomjelly", 4, 0.83], ["gulperbot", 5, 1.04]],                                   // 4
                [["pufferbot", 1, 0], ["divebot", 4, 1.31], ["crystalbot", 2, 1.01]],                  // 5: pufferbot
                [[["wormbot", "splitter"], 10, 0.98]],                                                 // 6
                [[["splitter", "isopodbot"], 11, 0.95]],                                               // 7
                [["phantomjelly", 6, 0.74], [["wormbot", "squidbot"], 6, 0.93]],                       // 8
                [[["tank", "splitter"], 13, 0.9]],                                                     // 9
                [["boss", 1, 0, 22000], [["marblebot", "squidbot"], 8, 0.87]],                         // 10: boss
                [[["isopodbot", "splitter"], 15, 0.84]],                                               // 11
                [[["mantabot", "parrotbot"], 8, 0.65], [["gulperbot", "crystalbot"], 8, 0.81]],        // 12
                [[["marblebot", "isopodbot"], 17, 0.79]],                                              // 13
                [[["splitter", "divebot"], 18, 0.76]],                                                 // 14
                [["cyclonegolem", 1, 0], [["crystalbot", "splitter"], 11, 0.73]],                      // 15: cyclonegolem
                [[["phantomjelly", "mantabot"], 9, 0.56], [["gulperbot", "lanternbot", "isopodbot"], 10, 0.7]],   // 16
                [[["splitter", "isopodbot", "wormbot"], 20, 0.67]],                                    // 17
                [[["marblebot", "smokerbot", "squidbot"], 21, 0.65]],                                  // 18
                [[["tank", "marblebot", "wormbot"], 22, 0.62]],                                        // 19
                [["seaturtle", 1, 0], ["squidbot", 6, 0.8], [["phantomjelly", "mantabot"], 7, 0.47], [["tank", "wormbot", "crystalbot"], 7, 0.59]],   // 20: seaturtle
                [[["divebot", "marblebot", "gulperbot"], 24, 0.56]],                                   // 21
                [[["tank", "gulperbot", "smokerbot"], 25, 0.53]],                                      // 22
                [[["wormbot", "tank", "squidbot"], 26, 0.51]],                                         // 23
                [[["mantabot", "phantomjelly"], 13, 0.38], [["tank", "squidbot", "splitter", "lanternbot"], 14, 0.48]],   // 24
                [["boss", 2, 5, 36000], [["isopodbot", "divebot", "tank", "smokerbot"], 17, 0.45]],    // 25: boss
                [[["smokerbot", "divebot", "squidbot", "tank"], 28, 0.42]],                            // 26
                [[["wormbot", "marblebot", "divebot", "gulperbot"], 29, 0.39]],                        // 27
                [[["mantabot", "parrotbot"], 15, 0.3], [["divebot", "gulperbot", "squidbot", "splitter"], 15, 0.37]],   // 28
                [[["wormbot", "divebot", "isopodbot", "marblebot"], 31, 0.34]],                        // 29
                [["magmaking", 1, 0], ["pufferbot", 1, 0], [["tank", "splitter", "crystalbot", "squidbot"], 19, 0.31]],   // 30: magmaking
                [[["wormbot", "lanternbot", "divebot", "splitter"], 33, 0.3]],                         // 31
                [[["mantabot", "phantomjelly"], 17, 0.24], [["splitter", "wormbot", "smokerbot", "tank"], 17, 0.3]],   // 32
                [[["isopodbot", "crystalbot", "squidbot", "gulperbot"], 35, 0.3]],                     // 33
                [[["tank", "wormbot", "lanternbot", "gulperbot"], 36, 0.3]],                           // 34
                [["seaturtle", 2, 8], ["boss", 1, 0, 50000], [["crystalbot", "divebot", "squidbot", "marblebot"], 22, 0.3]],   // 35: seaturtle
                [[["phantomjelly", "mantabot"], 18, 0.24], [["wormbot", "splitter", "smokerbot", "tank"], 19, 0.3]],   // 36
                [["megalodon", 1, 0], [["squidbot", "isopodbot", "divebot", "gulperbot"], 30, 0.45]],   // 37: FINALE
              ] },
    abyss: { name: "The Abyss", world: 2, acornDropChance: 0.1, theme: "abyss",
              robotHealth: 3.4, scoreTimes: 10.5, lateToughness: { fromWave: 8, perWave: 0.06 }, towerBoosts: { phoenix: { damageTimes: 1.3 } },   // 40 waves
              about: "The very bottom of the ocean, the darkest place in the game. It's SO dark you can only see what your towers light up, and the robots' glowing eyes. Robots come from BOTH sides, and giant tentacles reach up out of the dark.",
              path: [[19, 6], [14, 6], [14, 1], [6, 1], [6, 10], [13, 10], [13, 8]],
              extraPaths: [[[0, 4], [3, 4], [3, 8], [6, 8]]],
              trees: [[1, 1], [10, 3], [17, 2], [9, 7], [17, 10], [1, 10], [10, 11], [17, 8], [3, 6]], mushrooms: [[11, 5], [18, 4], [4, 1], [0, 7], [16, 0]], tallGrass: [[8, 3], [12, 3], [8, 6], [2, 2], [19, 11], [4, 11], [15, 11]],
              waves: [
                [["isopodbot", 4, 1.42], ["gulperbot", 2, 1.12]],                                      // 1: first isopodbot
                [["divebot", 7, 1.09]],                                                                // 2
                [["squidbot", 4, 1.37], ["gulperbot", 4, 1.07]],                                       // 3: first squidbot
                [["phantomjelly", 4, 0.83], ["guardbot", 5, 1.04]],                                    // 4
                [["boss", 1, 0, 26000], ["lanternbot", 4, 1.31], ["squidbot", 2, 1.01]],               // 5: boss
                [[["marblebot", "isopodbot"], 10, 0.98]],                                              // 6
                [[["divebot", "marblebot"], 11, 0.95]],                                                // 7
                [["phantomjelly", 6, 0.74], [["isopodbot", "phantomjelly"], 6, 0.93]],                 // 8
                [[["phantomjelly", "repair"], 13, 0.9]],                                               // 9
                [["seaturtle", 1, 0], [["lanternbot", "ghostbot"], 8, 0.87]],                          // 10: seaturtle
                [[["isopodbot", "ghostbot"], 15, 0.84]],                                               // 11
                [[["phantomjelly", "mantabot"], 8, 0.65], [["isopodbot", "gulperbot"], 8, 0.81]],      // 12
                [[["phantomjelly", "divebot"], 17, 0.79]],                                             // 13
                [[["guardbot", "isopodbot"], 18, 0.76]],                                               // 14
                [["boss", 2, 5, 40000], [["magmacrab", "tank"], 11, 0.73]],                            // 15: boss
                [[["mantabot", "shardbot"], 9, 0.56], [["guardbot", "repair", "squidbot"], 10, 0.7]],   // 16
                [[["divebot", "tank", "magmacrab"], 20, 0.67]],                                        // 17
                [[["marblebot", "repair", "lanternbot"], 21, 0.65]],                                   // 18
                [[["gulperbot", "tank", "repair"], 22, 0.62]],                                         // 19
                [["cyclonegolem", 1, 0], ["pufferbot", 1, 0], [["phantomjelly", "shardbot"], 7, 0.47], [["repair", "squidbot", "isopodbot"], 7, 0.59]],   // 20: cyclonegolem
                [[["magmacrab", "guardbot", "repair"], 24, 0.56]],                                     // 21
                [[["lanternbot", "gulperbot", "marblebot"], 25, 0.53]],                                // 22
                [[["tank", "phantomjelly", "guardbot"], 26, 0.51]],                                    // 23
                [[["phantomjelly", "shardbot"], 13, 0.38], [["guardbot", "phantomjelly", "isopodbot", "repair"], 14, 0.48]],   // 24
                [["megalodon", 1, 0], [["marblebot", "phantomjelly", "tank", "guardbot"], 17, 0.45]],   // 25: megalodon
                [[["divebot", "lanternbot", "phantomjelly", "guardbot"], 28, 0.42]],                   // 26
                [[["ghostbot", "marblebot", "tank", "guardbot"], 29, 0.39]],                           // 27
                [[["shardbot", "phantomjelly"], 15, 0.3], [["isopodbot", "squidbot", "marblebot", "guardbot"], 15, 0.37]],   // 28
                [[["tank", "phantomjelly", "marblebot", "ghostbot"], 31, 0.34]],                       // 29
                [["magmaking", 2, 8], [["repair", "guardbot", "gulperbot", "divebot"], 19, 0.31]],     // 30: magmaking
                [[["lanternbot", "isopodbot", "gulperbot", "phantomjelly"], 33, 0.3]],                 // 31
                [[["mantabot", "shardbot"], 17, 0.24], [["isopodbot", "squidbot", "divebot", "repair"], 17, 0.3]],   // 32
                [[["guardbot", "divebot", "magmacrab", "marblebot"], 35, 0.3]],                        // 33
                [[["divebot", "repair", "gulperbot", "marblebot"], 36, 0.3]],                          // 34
                [["seaturtle", 2, 8], ["boss", 2, 5, 60000], [["guardbot", "isopodbot", "divebot", "squidbot"], 22, 0.3]],   // 35: seaturtle
                [[["mantabot", "phantomjelly"], 18, 0.24], [["gulperbot", "guardbot", "ghostbot", "repair"], 19, 0.3]],   // 36
                [[["repair", "phantomjelly", "isopodbot", "lanternbot"], 38, 0.3]],                    // 37
                [[["ghostbot", "lanternbot", "divebot", "guardbot"], 39, 0.3]],                        // 38
                [[["isopodbot", "gulperbot", "tank", "ghostbot"], 40, 0.3]],                           // 39
                [["leviathan", 1, 0], [["isopodbot", "squidbot", "phantomjelly", "gulperbot"], 34, 0.5]],   // 40: FINALE
              ] },
  },
};
/* ===================== end of PJ's settings ===================== */
