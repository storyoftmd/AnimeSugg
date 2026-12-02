/* AnimeScout power-system breakdowns.
   Written in our own words. Character pictures are looked up on AniList by name.
   Item format: {n: name, d: description, u: [character names], s: true if it's a spoiler} */
window.POWERS = [
{
  key: 'stands', name: 'Stands', franchise: "JoJo's Bizarre Adventure", color: '#b06bff',
  match: /jojo/i, search: "JoJo's Bizarre Adventure", wiki: 'https://jojo.fandom.com/wiki/Stand',
  intro: "A Stand is a person's fighting spirit given a body: a ghostly figure (or object) that stands beside its user and has one unique ability. Stands first appear in Part 3, Stardust Crusaders. Before that, Parts 1–2 use the Ripple, a breathing technique that channels sunlight-like energy.",
  rules: [
    'Usually only Stand users can see or touch Stands.',
    "Hurt the Stand and you hurt the user — damage is shared.",
    'Close-range Stands hit hard but stay near their user; long-range Stands travel far but are weaker.',
    'Each Stand is graded A to E on Power, Speed, Range, Durability, Precision and Potential.',
    '"Stand users attract other Stand users" — they keep running into each other.'
  ],
  groups: [
    {title: 'Iconic Stands', items: [
      {n: 'Star Platinum', d: 'Incredible speed, strength and precision. Later learns to stop time for a few seconds.', u: ['Jotaro Kujo']},
      {n: 'The World', d: 'A powerful close-range Stand that can stop time.', u: ['Dio Brando']},
      {n: 'Crazy Diamond', d: "Repairs and restores anything it touches — except its own user's wounds.", u: ['Josuke Higashikata']},
      {n: 'Killer Queen', d: 'Turns anything it touches into a bomb.', u: ['Yoshikage Kira']},
      {n: 'Gold Experience', d: 'Gives life to objects, turning them into plants and animals.', u: ['Giorno Giovanna']},
      {n: 'King Crimson', d: 'Erases a slice of time so only its user remembers what happened.', u: ['Diavolo']},
      {n: 'Hermit Purple', d: 'Thorny vines used for spirit photography and tracking.', u: ['Joseph Joestar']},
      {n: 'Stone Free', d: 'Unravels its user\'s body into string that can be woven into anything.', u: ['Jolyne Cujoh']}
    ]},
    {title: 'Kinds of Stands', items: [
      {n: 'Close-range power', d: 'Humanoid fighters with huge power and speed.', u: ['Jotaro Kujo', 'Josuke Higashikata']},
      {n: 'Long-range', d: 'Can travel far from the user, usually with less power.', u: ['Noriaki Kakyoin']},
      {n: 'Act Stands', d: 'Grow into new forms ("Acts") as the user grows.', u: ['Koichi Hirose']},
      {n: 'Requiem', d: 'A rare evolution unlocked by the Stand Arrow — far beyond normal limits.', u: ['Giorno Giovanna', 'Jean Pierre Polnareff'], s: true}
    ]}
  ],
  ladder: {title: 'Notable power heights', note: 'JoJo has no official ranks; these are the big leaps the story shows.', tiers: [
    {n: 'Ripple (Hamon) users', d: 'Breathing technique from Parts 1–2.', u: ['Jonathan Joestar', 'Joseph Joestar']},
    {n: 'Stand users', d: 'Every main character from Part 3 on.', u: ['Jotaro Kujo']},
    {n: 'Time manipulators', d: 'Stopping, erasing or rewinding time.', u: ['Dio Brando', 'Diavolo']},
    {n: 'Requiem Stands', d: 'Abilities that rewrite the rules themselves.', u: ['Giorno Giovanna'], s: true}
  ]}
},
{
  key: 'chakra', name: 'Chakra', franchise: 'Naruto & Boruto', color: '#ff8a3d',
  match: /naruto|boruto/i, search: 'Naruto', wiki: 'https://naruto.fandom.com/wiki/Chakra',
  intro: "Chakra is the mix of a ninja's physical energy and spiritual energy. Ninja mold it with hand signs to perform jutsu — from simple clones to giant fireballs — and it flows through a network of channels inside the body.",
  rules: [
    'Three main skill sets: Ninjutsu (chakra techniques), Genjutsu (illusions) and Taijutsu (hand-to-hand).',
    'Five basic chakra natures: Fire, Wind, Lightning, Earth and Water.',
    'Kekkei Genkai are bloodline abilities that mix natures — like Wood Style (Earth + Water).',
    'Sage Mode borrows natural energy from the world around you.',
    'Tailed Beasts are huge chakra creatures sealed inside people called Jinchūriki.'
  ],
  groups: [
    {title: 'Chakra natures', items: [
      {n: 'Fire Style', d: 'Fireballs and flames — an Uchiha specialty.', u: ['Sasuke Uchiha', 'Madara Uchiha']},
      {n: 'Wind Style', d: 'Cutting blades of air. Wind beats Lightning.', u: ['Naruto Uzumaki', 'Temari']},
      {n: 'Lightning Style', d: 'Fast, piercing attacks like Chidori.', u: ['Kakashi Hatake', 'Killer Bee']},
      {n: 'Water Style', d: 'Water dragons, prisons and walls.', u: ['Kisame Hoshigaki', 'Tobirama Senju']},
      {n: 'Earth Style', d: 'Walls, golems and moving the ground itself.', u: ['Kakuzu']},
      {n: 'Wood Style', d: 'A rare Kekkei Genkai that grows forests at will.', u: ['Hashirama Senju', 'Yamato']}
    ]},
    {title: 'Special powers', items: [
      {n: 'Sage Mode', d: 'Absorbs natural energy for huge boosts in strength and senses.', u: ['Jiraiya', 'Naruto Uzumaki']},
      {n: 'Jinchūriki', d: 'Hosts of the Tailed Beasts, with enormous chakra.', u: ['Naruto Uzumaki', 'Gaara', 'Killer Bee']},
      {n: 'Eight Gates', d: 'Forcing open chakra limiters for massive power — at a heavy cost.', u: ['Might Guy', 'Rock Lee']}
    ]}
  ],
  eyes: [
    {n: 'Sharingan', d: 'Red eyes of the Uchiha clan. Read movement, see chakra, copy techniques and cast illusions.', u: ['Sasuke Uchiha', 'Itachi Uchiha', 'Kakashi Hatake']},
    {n: 'Mangekyō Sharingan', d: 'An awakened Sharingan with unique powers like Amaterasu, Tsukuyomi and the giant Susanoo.', u: ['Itachi Uchiha', 'Obito Uchiha', 'Madara Uchiha']},
    {n: 'Rinnegan', d: 'Ripple-patterned eyes with control over every chakra nature and the Six Paths techniques.', u: ['Nagato', 'Madara Uchiha', 'Sasuke Uchiha']},
    {n: 'Byakugan', d: 'White eyes of the Hyūga clan with near 360° vision that sees chakra points.', u: ['Hinata Hyuga', 'Neji Hyuga']},
    {n: 'Jōgan', d: 'A mysterious eye that sees chakra flow and hidden things.', u: ['Boruto Uzumaki'], s: true}
  ],
  ladder: {title: 'Ninja ranks', tiers: [
    {n: 'Academy student', d: 'Learning the basics.'},
    {n: 'Genin', d: 'New ninja on three-person teams.', u: ['Naruto Uzumaki', 'Sakura Haruno']},
    {n: 'Chūnin', d: 'Squad leaders, promoted by exam.', u: ['Shikamaru Nara']},
    {n: 'Jōnin', d: 'Elite ninja and team captains.', u: ['Kakashi Hatake', 'Might Guy']},
    {n: 'Kage', d: 'The leader and strongest ninja of a village.', u: ['Hiruzen Sarutobi', 'Tsunade', 'Gaara']},
    {n: 'Beyond Kage', d: 'Legendary power: Six Paths chakra and the Ōtsutsuki.', u: ['Naruto Uzumaki', 'Kaguya Otsutsuki'], s: true}
  ]}
},
{
  key: 'quirks', name: 'Quirks', franchise: 'My Hero Academia', color: '#2ec4b6',
  match: /my hero academia|boku no hero|vigilante.*hero/i, search: 'My Hero Academia', wiki: 'https://myheroacademia.fandom.com/wiki/Quirk',
  intro: "About 80% of people are born with a Quirk — one unique superpower that usually shows up by age four. Pro heroes use them to save people; villains use them for crime. People without one are called Quirkless.",
  rules: [
    'Most Quirks are inherited, often mixing both parents\' powers.',
    'Quirks have limits — overusing them hurts the body.',
    'Using a Quirk in public without a Hero License is illegal.',
    'Quirks get stronger with training, and can "awaken" into something new.'
  ],
  groups: [
    {title: 'The three Quirk types', items: [
      {n: 'Emitter', d: 'Release energy or effects from the body — fire, ice, explosions, gravity.', u: ['Shoto Todoroki', 'Katsuki Bakugo', 'Ochaco Uraraka']},
      {n: 'Transformation', d: 'Change the body temporarily, like hardening skin.', u: ['Eijiro Kirishima', 'Itsuka Kendo']},
      {n: 'Mutant', d: 'Always-on changes to the body, like frog or animal traits.', u: ['Tsuyu Asui', 'Mezo Shoji']}
    ]},
    {title: 'Legendary Quirks', items: [
      {n: 'One For All', d: 'A stockpiling power passed from holder to holder, growing with each one.', u: ['Izuku Midoriya', 'All Might']},
      {n: 'All For One', d: 'Steals Quirks and gives them to others.', u: ['All For One']},
      {n: 'Half-Cold Half-Hot', d: 'Ice from the right side, fire from the left.', u: ['Shoto Todoroki']},
      {n: 'Hellflame', d: 'Creates and controls blazing-hot flames.', u: ['Endeavor']}
    ]}
  ],
  ladder: {title: 'Hero ranks', tiers: [
    {n: 'Hero course students', d: 'Training at schools like U.A. High.', u: ['Izuku Midoriya']},
    {n: 'Provisional license', d: 'Students allowed to use Quirks in emergencies.'},
    {n: 'Pro heroes', d: 'Licensed heroes with agencies.', u: ['Shota Aizawa']},
    {n: 'Top 10 heroes', d: 'Ranked on the Hero Billboard Chart.', u: ['Hawks', 'Best Jeanist']},
    {n: 'No. 1 hero', d: 'The Symbol of Peace.', u: ['All Might', 'Endeavor']}
  ]}
},
{
  key: 'nen', name: 'Nen', franchise: 'Hunter x Hunter', color: '#5cc97b',
  match: /hunter\s*x\s*hunter/i, search: 'Hunter x Hunter', wiki: 'https://hunterxhunter.fandom.com/wiki/Nen',
  intro: "Nen is the skill of controlling your aura — the life energy everyone gives off. Everyone has aura, but only trained users can wield it to boost their bodies or create unique abilities.",
  rules: [
    'Four basics: Ten (keep aura in), Zetsu (hide it), Ren (power it up) and Hatsu (your personal ability).',
    'Advanced moves include Gyo (aura in the eyes), En (sensing area) and Ko (all aura in one spot).',
    'Your Nen type is found with the water divination test.',
    'Vows and limits: setting rules on your ability makes it much stronger.'
  ],
  groups: [
    {title: 'The six Nen types', items: [
      {n: 'Enhancer', d: 'Strengthens the body and objects — simple and powerful.', u: ['Gon Freecss', 'Uvogin']},
      {n: 'Transmuter', d: 'Changes aura\'s properties, like electricity or rubbery gum.', u: ['Killua Zoldyck', 'Hisoka Morow']},
      {n: 'Emitter', d: 'Separates aura from the body and fires it.', u: ['Razor', 'Franklin Bordeau']},
      {n: 'Conjurer', d: 'Creates objects out of aura.', u: ['Kurapika', 'Kortopi']},
      {n: 'Manipulator', d: 'Controls people, animals or objects.', u: ['Illumi Zoldyck', 'Shalnark']},
      {n: 'Specialist', d: 'Rare abilities that fit no other type.', u: ['Chrollo Lucilfer', 'Neferpitou']}
    ]}
  ],
  eyes: [
    {n: 'Scarlet Eyes', d: 'The Kurta clan\'s eyes turn red with strong emotion, unlocking Emperor Time — every Nen type at full strength, at a huge cost to life span.', u: ['Kurapika']}
  ],
  ladder: {title: 'Hunter ranks', note: 'Nen strength itself has no official scale.', tiers: [
    {n: 'Licensed Hunter', d: 'Passed the Hunter Exam.', u: ['Gon Freecss', 'Leorio Paradinight']},
    {n: 'Single-star Hunter', d: 'Made a notable achievement in their field.'},
    {n: 'Double-star Hunter', d: 'Single-star Hunters who mentored another star.', u: ['Ging Freecss']},
    {n: 'Triple-star Hunter', d: 'Multiple great achievements.'},
    {n: 'Chairman', d: 'Leader of the Hunter Association.', u: ['Isaac Netero']}
  ]}
},
{
  key: 'cursed-energy', name: 'Cursed Energy', franchise: 'Jujutsu Kaisen', color: '#6a7dff',
  match: /jujutsu kaisen/i, search: 'Jujutsu Kaisen', wiki: 'https://jujutsu-kaisen.fandom.com/wiki/Cursed_Energy',
  intro: "Cursed energy is born from negative emotions like fear and hatred. Leaked energy becomes Curses — monsters invisible to most people. Jujutsu sorcerers learn to channel their own cursed energy to fight them.",
  rules: [
    'Most sorcerers are born with one Cursed Technique — their personal ability.',
    'Reverse Cursed Technique turns negative energy positive to heal.',
    'Domain Expansion traps the enemy in a barrier where your technique always hits.',
    'Binding Vows trade a restriction for more power.',
    'Black Flash: a perfectly timed strike that hits with distorted, boosted force.'
  ],
  groups: [
    {title: 'Famous techniques', items: [
      {n: 'Limitless', d: 'Controls space at the atomic level: an untouchable barrier, blue and red forces, and Hollow Purple.', u: ['Satoru Gojo']},
      {n: 'Ten Shadows', d: 'Summons ten kinds of shikigami from shadows.', u: ['Megumi Fushiguro']},
      {n: 'Straw Doll', d: 'Hammer and nails that link damage to the target.', u: ['Nobara Kugisaki']},
      {n: 'Cursed Speech', d: 'Words become commands.', u: ['Toge Inumaki']},
      {n: 'Ratio', d: 'Creates a weak point on anything at a 7:3 ratio.', u: ['Kento Nanami']},
      {n: 'Boogie Woogie', d: 'Swaps places with a clap.', u: ['Aoi Todo']},
      {n: 'Idle Transfiguration', d: 'Reshapes souls — and the bodies attached to them.', u: ['Mahito']}
    ]},
    {title: 'Domain Expansions', items: [
      {n: 'Unlimited Void', d: 'Floods the target with infinite information.', u: ['Satoru Gojo']},
      {n: 'Malevolent Shrine', d: 'Endless slashing attacks across a huge area.', u: ['Ryomen Sukuna']},
      {n: 'Coffin of the Iron Mountain', d: 'Traps enemies inside a volcano.', u: ['Jogo']},
      {n: 'Chimera Shadow Garden', d: 'Floods the area with shadows for endless shikigami.', u: ['Megumi Fushiguro']}
    ]}
  ],
  eyes: [
    {n: 'Six Eyes', d: 'Perceives cursed energy in perfect detail, which makes it possible to use Limitless with almost no waste.', u: ['Satoru Gojo']}
  ],
  ladder: {title: 'Sorcerer & curse grades', tiers: [
    {n: 'Grade 4', d: 'The weakest level — basic sorcerers and curses.'},
    {n: 'Grade 3', d: 'Students early in their training.'},
    {n: 'Grade 2', d: 'Capable fighters.', u: ['Panda']},
    {n: 'Grade 1', d: 'Elite sorcerers.', u: ['Kento Nanami', 'Aoi Todo']},
    {n: 'Special Grade', d: 'Beyond the scale — a class of their own.', u: ['Satoru Gojo', 'Yuta Okkotsu', 'Ryomen Sukuna']}
  ]}
},
{
  key: 'devil-fruits', name: 'Devil Fruits & Haki', franchise: 'One Piece', color: '#ff3b5c',
  match: /one piece/i, search: 'One Piece', wiki: 'https://onepiece.fandom.com/wiki/Devil_Fruit',
  intro: "Devil Fruits are rare fruits that grant one power each — at the cost of never being able to swim again. Haki is the other great power: a hidden strength of will that anyone can train.",
  rules: [
    'Each Devil Fruit gives one power, and a person can only eat one.',
    'Fruit users sink in the sea, and Seastone weakens them.',
    'Fruits can "awaken" to affect the world around the user.',
    'Haki lets fighters hit fruit users who would otherwise be untouchable.'
  ],
  groups: [
    {title: 'Devil Fruit types', items: [
      {n: 'Paramecia', d: 'All kinds of superhuman powers — the most common type.', u: ['Trafalgar Law', 'Boa Hancock']},
      {n: 'Zoan', d: 'Transform into an animal or a hybrid. Mythical Zoans are the rarest.', u: ['Rob Lucci', 'Tony Tony Chopper', 'Marco']},
      {n: 'Logia', d: 'Become an element like fire, smoke or sand.', u: ['Portgas D. Ace', 'Smoker', 'Crocodile']},
      {n: "Luffy's fruit", d: 'Known as the Gomu Gomu no Mi — later revealed to be the Mythical Zoan Hito Hito no Mi, Model: Nika.', u: ['Monkey D. Luffy'], s: true}
    ]},
    {title: 'The three kinds of Haki', items: [
      {n: 'Observation Haki', d: 'Senses people and predicts attacks — even glimpses of the future.', u: ['Charlotte Katakuri', 'Monkey D. Luffy']},
      {n: 'Armament Haki', d: 'Invisible armor that can also hit fruit users.', u: ['Roronoa Zoro', 'Monkey D. Luffy']},
      {n: "Conqueror's Haki", d: 'A rare power of will that knocks out the weak — the mark of a king.', u: ['Shanks', 'Monkey D. Luffy', 'Boa Hancock']}
    ]}
  ],
  ladder: {title: 'Top of the world', note: 'Bounties are the most common way fans compare pirates.', tiers: [
    {n: 'Rookie pirates', d: 'New crews on the Grand Line.'},
    {n: 'Supernovas', d: 'Rookies with bounties over 100 million berries.', u: ['Trafalgar Law', 'Eustass Kid']},
    {n: 'Navy Admirals', d: 'The strongest Marine officers.', u: ['Kuzan', 'Borsalino', 'Sakazuki']},
    {n: 'Four Emperors', d: 'The pirates ruling the New World.', u: ['Shanks', 'Kaido', 'Charlotte Linlin']}
  ]}
},
{
  key: 'breathing', name: 'Breathing Styles', franchise: 'Demon Slayer', color: '#29b6f6',
  match: /demon slayer|kimetsu no yaiba/i, search: 'Demon Slayer', wiki: 'https://kimetsu-no-yaiba.fandom.com/wiki/Breathing_Styles',
  intro: "Demon Slayers can't match demons on raw power, so they use Total Concentration Breathing: special breathing that floods the body with oxygen, giving superhuman strength and speed. Each style has its own forms, shown with elemental effects.",
  rules: [
    'All styles come from the original Sun Breathing.',
    'Nichirin swords change color to match the user\'s style.',
    'Total Concentration: Constant keeps the breathing going even in sleep.',
    'The Demon Slayer Mark appears when a user pushes past their limits.'
  ],
  groups: [
    {title: 'Breathing styles', items: [
      {n: 'Sun / Hinokami Kagura', d: 'The original and strongest style.', u: ['Tanjiro Kamado', 'Yoriichi Tsugikuni']},
      {n: 'Water', d: 'Flowing, adaptable forms.', u: ['Giyu Tomioka', 'Tanjiro Kamado']},
      {n: 'Flame', d: 'Powerful, fiery strikes.', u: ['Kyojuro Rengoku']},
      {n: 'Thunder', d: 'Lightning-fast draw attacks.', u: ['Zenitsu Agatsuma']},
      {n: 'Beast', d: 'Self-taught, wild dual-sword style.', u: ['Inosuke Hashibira']},
      {n: 'Insect', d: 'Quick stabs filled with poison.', u: ['Shinobu Kocho']},
      {n: 'Mist', d: 'Confusing, hard-to-follow movement.', u: ['Muichiro Tokito']},
      {n: 'Love', d: 'Flexible whip-like blade strikes.', u: ['Mitsuri Kanroji']},
      {n: 'Sound', d: 'Explosive dual cleavers.', u: ['Tengen Uzui']},
      {n: 'Serpent', d: 'Winding, curving slashes.', u: ['Obanai Iguro']},
      {n: 'Stone', d: 'Heavy axe and flail.', u: ['Gyomei Himejima']},
      {n: 'Wind', d: 'Violent whirlwind slashes.', u: ['Sanemi Shinazugawa']},
      {n: 'Moon', d: 'Crescent blades — used by a demon.', u: ['Kokushibo']}
    ]},
    {title: 'Demon powers', items: [
      {n: 'Blood Demon Art', d: 'Each strong demon\'s unique ability.', u: ['Rui', 'Daki']},
      {n: 'Twelve Kizuki', d: 'The six Lower Moons and six Upper Moons — the strongest demons.', u: ['Akaza', 'Doma']},
      {n: 'Demon King', d: 'The first demon, who creates all others.', u: ['Muzan Kibutsuji']}
    ]}
  ],
  ladder: {title: 'Demon Slayer Corps ranks', tiers: [
    {n: 'Mizunoto (lowest)', d: 'New swordsmen after Final Selection.', u: ['Tanjiro Kamado']},
    {n: 'Middle ranks', d: 'Ten ranks in total, climbing with demon kills.'},
    {n: 'Kinoe (highest rank)', d: 'The top regular rank.'},
    {n: 'Hashira', d: 'The nine strongest swordsmen.', u: ['Kyojuro Rengoku', 'Giyu Tomioka', 'Shinobu Kocho']}
  ]}
},
{
  key: 'zanpakuto', name: 'Zanpakutō & Spiritual Power', franchise: 'Bleach', color: '#ffa62b',
  match: /bleach/i, search: 'Bleach', wiki: 'https://bleach.fandom.com/wiki/Zanpakut%C5%8D',
  intro: "Soul Reapers fight with Zanpakutō — swords with a living spirit and name. Power comes from Reiatsu (spiritual pressure). Hollows, Arrancar and Quincy each have their own versions of power.",
  rules: [
    'Shikai: say your sword\'s name to release its first form.',
    'Bankai: the final release — usually 5 to 10 times stronger.',
    'Captains are expected to have Bankai.',
    'Hollows evolve by consuming others; Arrancar break their masks for Soul Reaper-like power.'
  ],
  groups: [
    {title: 'Famous Zanpakutō', items: [
      {n: 'Zangetsu', d: 'A giant cleaver; its Bankai is a sleek, ultra-fast black blade.', u: ['Ichigo Kurosaki']},
      {n: 'Senbonzakura', d: 'Scatters into a thousand tiny blades like cherry blossoms.', u: ['Byakuya Kuchiki']},
      {n: 'Hyōrinmaru', d: 'The strongest ice-type sword.', u: ['Toshiro Hitsugaya']},
      {n: 'Ryūjin Jakka', d: 'The oldest and strongest fire-type sword.', u: ['Shigekuni Genryuusai Yamamoto']},
      {n: 'Kyōka Suigetsu', d: 'Complete hypnosis of all five senses.', u: ['Sousuke Aizen']},
      {n: 'Sode no Shirayuki', d: 'A beautiful ice sword.', u: ['Rukia Kuchiki']}
    ]},
    {title: 'Other powers', items: [
      {n: 'Hollow masks', d: 'Hollow power unlocked by a Soul Reaper.', u: ['Ichigo Kurosaki', 'Shinji Hirako']},
      {n: 'Espada', d: 'The ten strongest Arrancar.', u: ['Ulquiorra Cifer', 'Grimmjow Jaegerjaquez']},
      {n: 'Quincy', d: 'Spirit-energy archers.', u: ['Uryu Ishida', 'Yhwach']},
      {n: 'Fullbring', d: 'Drawing out the soul of objects.', u: ['Kugo Ginjo']}
    ]}
  ],
  ladder: {title: 'Soul Reaper & Hollow ranks', tiers: [
    {n: 'Unseated officer', d: 'Regular members of the 13 Court Guard Squads.'},
    {n: 'Seated officer', d: 'Numbered ranks inside a squad.'},
    {n: 'Lieutenant', d: 'Second-in-command, usually with Shikai.', u: ['Renji Abarai']},
    {n: 'Captain', d: 'Squad leaders, usually with Bankai.', u: ['Byakuya Kuchiki', 'Kenpachi Zaraki']},
    {n: 'Head Captain', d: 'Commander of all squads.', u: ['Shigekuni Genryuusai Yamamoto']}
  ]}
},
{
  key: 'grimoires', name: 'Magic & Grimoires', franchise: 'Black Clover', color: '#ff6f91',
  match: /black clover/i, search: 'Black Clover', wiki: 'https://blackclover.fandom.com/wiki/Grimoire',
  intro: "In the Clover Kingdom almost everyone has magic, and at 15 they receive a grimoire — a spellbook that fits their magic attribute. Magic Knights protect the kingdom in squads.",
  rules: [
    'Most grimoires have three leaves; four-leaf grimoires bring good fortune.',
    'Five-leaf grimoires hold a devil.',
    'Mana is everyone\'s magic power; Mana Zone and Mana Skin are advanced uses.',
    'Each person has one main magic attribute.'
  ],
  groups: [
    {title: 'Magic attributes', items: [
      {n: 'Anti-Magic', d: 'Cancels magic itself — from a five-leaf grimoire, with no mana at all.', u: ['Asta']},
      {n: 'Wind', d: 'Fast, sharp gusts and a wind spirit.', u: ['Yuno']},
      {n: 'Water', d: 'Shields and the water spirit Undine.', u: ['Noelle Silva']},
      {n: 'Fire', d: 'Powerful flames and a fire spirit.', u: ['Fuegoleon Vermillion']},
      {n: 'Spatial', d: 'Portals that move people across distance.', u: ['Finral Roulacase']},
      {n: 'Lightning', d: 'Super-speed and electric attacks.', u: ['Luck Voltia']},
      {n: 'Time', d: 'Stores and controls time.', u: ['Julius Novachrono']}
    ]}
  ],
  ladder: {title: 'Magic Knight ranks', tiers: [
    {n: 'Junior Magic Knight', d: 'New recruits, from 5th class up.', u: ['Asta']},
    {n: 'Intermediate & Senior', d: 'Rising ranks earned with stars.'},
    {n: 'Vice Captain', d: 'Second-in-command of a squad.'},
    {n: 'Squad Captain', d: 'Leaders of the nine squads.', u: ['Yami Sukehiro']},
    {n: 'Wizard King', d: 'The strongest mage and protector of the kingdom.', u: ['Julius Novachrono']}
  ]}
},
{
  key: 'ki', name: 'Ki & Transformations', franchise: 'Dragon Ball', color: '#ffc93d',
  match: /dragon ball/i, search: 'Dragon Ball', wiki: 'https://dragonball.fandom.com/wiki/Ki',
  intro: "Ki is life energy that fighters use to fly, sense others and fire energy blasts. Saiyans can also transform, multiplying their power in leaps that fans love to compare.",
  rules: [
    'Ki can be sensed — hiding it lets fighters sneak up on enemies.',
    'Saiyans grow stronger after recovering from near-death.',
    'Fusion (dance or Potara earrings) combines two fighters into one.',
    'Gods use a divine ki that mortals can\'t sense at first.'
  ],
  groups: [
    {title: 'Famous techniques', items: [
      {n: 'Kamehameha', d: 'The classic energy wave.', u: ['Son Goku', 'Son Gohan']},
      {n: 'Kaio-ken', d: 'Multiplies power at the cost of strain on the body.', u: ['Son Goku']},
      {n: 'Spirit Bomb', d: 'Gathers energy from all living things.', u: ['Son Goku']},
      {n: 'Final Flash', d: 'Vegeta\'s signature beam.', u: ['Vegeta']},
      {n: 'Fusion', d: 'Two fighters become one far stronger fighter.', u: ['Gogeta', 'Vegetto']}
    ]}
  ],
  ladder: {title: 'Saiyan transformation ladder', tiers: [
    {n: 'Great Ape', d: 'Giant ape form under a full moon.'},
    {n: 'Super Saiyan', d: 'Golden hair, a huge power multiplier.', u: ['Son Goku', 'Vegeta']},
    {n: 'Super Saiyan 2 & 3', d: 'Further boosts with more strain.', u: ['Son Gohan', 'Son Goku']},
    {n: 'Super Saiyan God & Blue', d: 'Divine ki.', u: ['Son Goku', 'Vegeta']},
    {n: 'Ultra Instinct & Ultra Ego', d: 'Angel-like instinct and destroyer-like power.', u: ['Son Goku', 'Vegeta']}
  ]}
},
{
  key: 'alchemy', name: 'Alchemy', franchise: 'Fullmetal Alchemist', color: '#e65050',
  match: /fullmetal alchemist|hagane no renkinjutsushi/i, search: 'Fullmetal Alchemist', wiki: 'https://fma.fandom.com/wiki/Alchemy',
  intro: "Alchemy is the science of understanding matter, breaking it down and rebuilding it into something new. It follows one law above all: Equivalent Exchange — to gain something, something of equal value must be lost.",
  rules: [
    'Three steps: understand the material, break it down, rebuild it.',
    'A transmutation circle is normally needed to focus the energy.',
    'Human transmutation is forbidden — and it always costs dearly.',
    'Those who have seen the Gate of Truth can transmute just by clapping.'
  ],
  groups: [
    {title: 'Famous alchemists', items: [
      {n: 'Fullmetal Alchemist', d: 'Transmutes without a circle, often turning his automail arm into a blade.', u: ['Edward Elric']},
      {n: 'Flame Alchemist', d: 'Snaps sparks into precise explosions of fire.', u: ['Roy Mustang']},
      {n: 'Strong Arm Alchemist', d: 'Punches alchemy through stone.', u: ['Alex Louis Armstrong']},
      {n: 'Soul bonding', d: 'A soul attached to a suit of armor.', u: ['Alphonse Elric']},
      {n: 'Alkahestry', d: 'An eastern art that uses the earth\'s flow — good for healing.', u: ['May Chang']}
    ]},
    {title: 'Homunculi', items: [
      {n: 'The seven sins', d: 'Artificial humans powered by Philosopher\'s Stones, each named after a sin.', u: ['Lust', 'Greed', 'Envy', 'King Bradley']}
    ]}
  ],
  ladder: {title: 'Military rank', note: 'State Alchemists hold the rank of Major or higher.', tiers: [
    {n: 'Alchemist', d: 'Anyone trained in the science.', u: ['Izumi Curtis']},
    {n: 'State Alchemist', d: 'Passed the national exam and given a title.', u: ['Edward Elric']},
    {n: 'Gate of Truth', d: 'Seen the Truth — transmutes without a circle.', u: ['Edward Elric', 'Izumi Curtis']}
  ]}
},
{
  key: 'titans', name: 'The Nine Titans', franchise: 'Attack on Titan', color: '#c2394b',
  match: /attack on titan|shingeki no kyojin/i, search: 'Attack on Titan', wiki: 'https://attackontitan.fandom.com/wiki/Nine_Titans',
  intro: "Titans are giant man-eating humanoids. Nine special Titan powers are passed from person to person — each with its own ability — and whoever holds one can turn into a Titan at will. Big story spoilers are hidden below.",
  rules: [
    'A Titan Shifter turns into a Titan by injuring themselves with a clear goal in mind.',
    'Holders live only 13 years after inheriting the power (the Curse of Ymir).',
    'The power passes to the next person who eats the holder.',
    'Soldiers fight Titans with ODM gear, aiming for the nape of the neck.'
  ],
  groups: [
    {title: 'The Nine Titans', items: [
      {n: 'Attack Titan', d: 'Fights for freedom and can see memories across time.', u: ['Eren Yeager'], s: true},
      {n: 'Colossal Titan', d: 'Enormous and gives off huge blasts of steam.', u: ['Bertholdt Hoover', 'Armin Arlert'], s: true},
      {n: 'Armored Titan', d: 'Covered in hardened plates.', u: ['Reiner Braun'], s: true},
      {n: 'Female Titan', d: 'Agile, can harden parts of its body and call other Titans.', u: ['Annie Leonhart'], s: true},
      {n: 'Beast Titan', d: 'Ape-like, throws objects with deadly aim.', u: ['Zeke Yeager'], s: true},
      {n: 'Jaw Titan', d: 'Small, fast, with crushing jaws.', u: ['Ymir', 'Porco Galliard'], s: true},
      {n: 'Cart Titan', d: 'Four-legged with huge stamina.', u: ['Pieck Finger'], s: true},
      {n: 'War Hammer Titan', d: 'Builds weapons out of hardened Titan material.', u: ['Lara Tybur'], s: true},
      {n: 'Founding Titan', d: 'Can control other Titans — the most important of all.', u: ['Eren Yeager'], s: true}
    ]},
    {title: 'Humans', items: [
      {n: 'Ackerman power', d: 'A bloodline with superhuman fighting ability.', u: ['Levi Ackerman', 'Mikasa Ackerman']}
    ]}
  ]
},
{
  key: 'kagune', name: 'Kagune', franchise: 'Tokyo Ghoul', color: '#9d6bff',
  match: /tokyo ghoul/i, search: 'Tokyo Ghoul', wiki: 'https://tokyoghoul.fandom.com/wiki/Kagune',
  intro: "Ghouls look human but can only survive by eating humans. Their weapon is the kagune: a predatory organ that bursts out of the body. Ghoul investigators fight back with quinque — weapons made from defeated ghouls' kagune.",
  rules: [
    'Kagune come out of different spots on the back, depending on type.',
    'Ghouls who eat other ghouls can grow a monstrous kakuja.',
    'Ghouls\' eyes turn black and red (kakugan) when they are hungry or fighting.',
    'Ghouls are rated by danger, from C up to SSS.'
  ],
  groups: [
    {title: 'Kagune types', items: [
      {n: 'Ukaku', d: 'Shoulder-blade wings that fire crystal shards — fast but tires quickly.', u: ['Touka Kirishima']},
      {n: 'Koukaku', d: 'Heavy, armor-like shield and blade.', u: ['Shu Tsukiyama']},
      {n: 'Rinkaku', d: 'Scale-like tentacles that regenerate fast.', u: ['Ken Kaneki', 'Rize Kamishiro']},
      {n: 'Bikaku', d: 'A tail — balanced in attack and defense.', u: ['Nishiki Nishio']}
    ]}
  ],
  eyes: [
    {n: 'Kakugan', d: 'A ghoul\'s eyes turn black with red pupils when hungry or fighting. Half-ghouls may have just one.', u: ['Ken Kaneki']}
  ]
},
{
  key: 'devils', name: 'Devils & Contracts', franchise: 'Chainsaw Man', color: '#ff7a3d',
  match: /chainsaw man/i, search: 'Chainsaw Man', wiki: 'https://chainsaw-man.fandom.com/wiki/Devils',
  intro: "Devils are born from human fears, and the more people fear something, the stronger its devil is. Humans can make contracts with devils, trading something precious for their power.",
  rules: [
    'A devil\'s power grows with how much people fear its name.',
    'Contracts trade body parts, life span or other costs for power.',
    'Fiends are devils who take over human corpses.',
    'Hybrids are humans who can turn into a devil form.'
  ],
  groups: [
    {title: 'Notable devil powers', items: [
      {n: 'Chainsaw Devil', d: 'A hybrid who sprouts chainsaws from his head and arms.', u: ['Denji', 'Pochita']},
      {n: 'Blood Fiend', d: 'Shapes her own blood into weapons.', u: ['Power']},
      {n: 'Fox, Curse and Future contracts', d: 'A devil hunter who makes several contracts.', u: ['Aki Hayakawa']},
      {n: 'Control Devil', d: 'Controls those she sees as beneath her.', u: ['Makima'], s: true}
    ]}
  ]
},
{
  key: 'psychic', name: 'Psychic Powers', franchise: 'Mob Psycho 100', color: '#29b6f6',
  match: /mob psycho/i, search: 'Mob Psycho 100', wiki: 'https://mob-psycho-100.fandom.com/wiki/Psychic_Powers',
  intro: "Espers have psychic powers like telekinesis and spirit exorcism. Mob is one of the strongest ever — so he keeps his emotions bottled up, because when they reach 100%, his power explodes.",
  rules: [
    "Mob's emotion meter fills as he gets stressed; at 100% something happens, depending on the emotion.",
    'Psychic power doesn\'t make you a better person — the show\'s big theme.',
    'Evil spirits can possess people and feed on belief.'
  ],
  groups: [
    {title: 'Key characters', items: [
      {n: 'Mob\'s power', d: 'Enormous telekinesis and exorcism, tied to his emotions.', u: ['Shigeo Kageyama']},
      {n: 'Self-proclaimed psychic', d: 'No powers at all — just quick wit and people skills.', u: ['Arataka Reigen']},
      {n: 'Rival esper', d: 'A confident psychic who learns humility.', u: ['Teruki Hanazawa']},
      {n: 'Evil spirit', d: 'A spirit who sticks around Mob.', u: ['Ekubo']},
      {n: 'Claw', d: 'An organization of espers who want to rule the world.', u: ['Touichirou Suzuki']}
    ]}
  ]
},
{
  key: 'hunter-ranks', name: 'Hunters & Gates', franchise: 'Solo Leveling', color: '#5a6cff',
  match: /solo leveling|ore dake level up/i, search: 'Solo Leveling', wiki: 'https://solo-leveling.fandom.com/wiki/Hunter',
  intro: "Gates to monster dungeons appeared around the world, and some people awakened powers to fight inside them. They're called Hunters and ranked by strength. One weak Hunter gets a mysterious System that lets him level up like a game.",
  rules: [
    'Gates are ranked E to S by danger.',
    'If a Gate isn\'t cleared in time, monsters break out into the city.',
    'Most Hunters\' rank never changes after awakening.',
    'Hunters have classes: Fighter, Mage, Assassin, Tanker, Healer and Ranger.'
  ],
  groups: [
    {title: 'Key powers', items: [
      {n: 'The System', d: 'Quests, levels and stats — letting one Hunter grow without limit.', u: ['Sung Jinwoo']},
      {n: 'Shadow extraction', d: '"Arise" — turning defeated enemies into a loyal shadow army.', u: ['Sung Jinwoo', 'Igris'], s: true},
      {n: 'S-rank Hunters', d: 'The top fighters of each country.', u: ['Cha Hae-In', 'Baek Yoonho']}
    ]}
  ],
  ladder: {title: 'Hunter ranks', tiers: [
    {n: 'E-rank', d: 'The weakest Hunters.', u: ['Sung Jinwoo']},
    {n: 'D to B-rank', d: 'Most working Hunters.'},
    {n: 'A-rank', d: 'Elite guild members.'},
    {n: 'S-rank', d: 'The strongest — rare and famous.', u: ['Cha Hae-In']},
    {n: 'National Level', d: 'Hunters strong enough to be a country\'s greatest asset.', u: ['Thomas Andre']}
  ]}
},
{
  key: 'geass', name: 'Geass', franchise: 'Code Geass', color: '#e65050',
  match: /code geass/i, search: 'Code Geass', wiki: 'https://codegeass.fandom.com/wiki/Geass',
  intro: "Geass is a supernatural power given by immortal Code bearers. It appears as a glowing red bird-shaped sigil, usually in the eye, and grants each person a different ability — at a heavy price.",
  rules: [
    'Each person\'s Geass is different and reflects their wishes.',
    'Many eye Geass can only be used with eye contact.',
    'Geass grows stronger with use and may lose its off switch.',
    'Code bearers are immortal and can grant Geass to others.'
  ],
  groups: [
    {title: 'Known Geass', items: [
      {n: 'Absolute Obedience', d: 'One command, through eye contact, that must be obeyed.', u: ['Lelouch Lamperouge']},
      {n: 'Mind reading', d: 'Hears the thoughts of everyone nearby.', u: ['Mao']},
      {n: 'Time freeze', d: 'Stops people\'s perception of time in an area.', u: ['Rolo Lamperouge']},
      {n: 'Memory rewriting', d: 'Changes people\'s memories.', u: ['Charles zi Britannia'], s: true},
      {n: 'Code bearer', d: 'Immortal, and the one who grants Geass.', u: ['C.C.']}
    ]}
  ],
  eyes: [
    {n: 'Geass sigil', d: 'A red, bird-shaped mark that glows in the eye when the power is used.', u: ['Lelouch Lamperouge', 'Rolo Lamperouge']}
  ]
}
,{
  key: 'pyrokinesis', name: 'Pyrokinesis', franchise: 'Fire Force', color: '#ff7a3d',
  match: /fire force|enen no shouboutai/i, search: 'Fire Force', wiki: 'https://fireforce.fandom.com/wiki/Pyrokinesis',
  intro: "People are suddenly bursting into flames and turning into fiery monsters called Infernals. Special Fire Force companies fight them — many members are pyrokinetics who can control or create fire.",
  rules: [
    'Spontaneous human combustion turns people into Infernals — "First Generation" cases.',
    'Second Generation pyrokinetics control fire that already exists but cannot create it.',
    'Third Generation pyrokinetics create flames from their own bodies.',
    'A rare, mysterious Adolla Burst flame lies behind it all.'
  ],
  groups: [
    {title: 'Company 8 and friends', items: [
      {n: 'Devil\'s Footprints', d: 'Third Generation flames from the feet for super-speed and flight.', u: ['Shinra Kusakabe']},
      {n: 'Plasma knight', d: 'A Third Generation plasma "sword" powered by believing he\'s a knight.', u: ['Arthur Boyle']},
      {n: 'Flame shaping', d: 'Second Generation control of fire, plus a fierce fighting style.', u: ['Maki Oze']},
      {n: 'Cat Tails', d: 'Third Generation flame tails.', u: ['Tamaki Kotatsu']},
      {n: 'No powers at all', d: 'Company 8\'s captain trains his body to keep up with pyrokinetics.', u: ['Akitaru Obi']},
      {n: 'Both generations', d: 'Can both create and control flames — one of the strongest fighters.', u: ['Benimaru Shinmon']}
    ]}
  ],
  ladder: {title: 'The generations', tiers: [
    {n: 'First Generation', d: 'Humans who spontaneously combust and become Infernals.'},
    {n: 'Second Generation', d: 'Control existing fire.', u: ['Maki Oze']},
    {n: 'Third Generation', d: 'Create fire from the body.', u: ['Shinra Kusakabe', 'Arthur Boyle']},
    {n: 'Adolla Burst', d: 'A pure, special flame held by very few.', u: ['Shinra Kusakabe', 'Sho Kusakabe'], s: true}
  ]}
},
{
  key: 'sins', name: 'Sacred Treasures & Magic', franchise: 'The Seven Deadly Sins', color: '#c56bff',
  match: /seven deadly sins|nanatsu no taizai|four knights of the apocalypse/i, search: 'The Seven Deadly Sins', wiki: 'https://nanatsu-no-taizai.fandom.com/wiki/Magic',
  intro: "In Britannia, almost every powerful being has one special magic. The Seven Deadly Sins are a band of knights, each named after a sin and an animal sign, each with a unique magic and a Sacred Treasure weapon.",
  rules: [
    'Each person has one magic, often tied to who they are.',
    'Power Level is shown as one number made of magic, strength and spirit.',
    'Five races: humans, giants, fairies, goddesses and demons.',
    'Sacred Treasures are weapons made just for each Sin.'
  ],
  groups: [
    {title: 'The Seven Deadly Sins', items: [
      {n: 'Dragon\'s Sin of Wrath', d: 'Full Counter — sends magic attacks back twice as strong.', u: ['Meliodas']},
      {n: 'Serpent\'s Sin of Envy', d: 'Creation — controls the earth, a giant of great strength.', u: ['Diane']},
      {n: 'Fox\'s Sin of Greed', d: 'Snatch — steals objects and even strength. Also immortal.', u: ['Ban']},
      {n: 'Grizzly\'s Sin of Sloth', d: 'Disaster — the Fairy King\'s spear takes many forms.', u: ['King']},
      {n: 'Goat\'s Sin of Lust', d: 'Invasion — reads and rewrites minds.', u: ['Gowther']},
      {n: 'Boar\'s Sin of Gluttony', d: 'Infinity — makes spells last forever.', u: ['Merlin']},
      {n: 'Lion\'s Sin of Pride', d: 'Sunshine — grows stronger as the sun rises, peaking at noon.', u: ['Escanor']}
    ]}
  ],
  ladder: {title: 'Power level', note: 'Power level adds up magic, strength and spirit. These are the big leaps.', tiers: [
    {n: 'Knights', d: 'Regular soldiers of the kingdom.'},
    {n: 'Holy Knights', d: 'Elite magic knights.', u: ['Gilthunder']},
    {n: 'Deadly Sins', d: 'The legendary order.', u: ['Meliodas', 'Escanor']},
    {n: 'The Ten Commandments', d: 'The Demon King\'s elite warriors.', u: ['Zeldris', 'Estarossa'], s: true}
  ]}
},
{
  key: 'servants', name: 'Servants & the Holy Grail War', franchise: 'Fate series', color: '#5a6cff',
  match: /^fate|fate\/|today'?s menu for the emiya/i, search: 'Fate', wiki: 'https://typemoon.fandom.com/wiki/Servant',
  intro: "In a Holy Grail War, seven mages called Masters summon Servants — legendary heroes from history and myth — and fight until one pair remains to claim the wish-granting Grail.",
  rules: [
    'Each Servant fits one of seven classes.',
    'A Noble Phantasm is a Servant\'s ultimate weapon or legend made real.',
    'Masters get three Command Seals: absolute orders a Servant must obey.',
    'Servants are graded from E up to A, with EX beyond measure.'
  ],
  groups: [
    {title: 'The seven classes', items: [
      {n: 'Saber', d: 'Sword fighters — often the strongest class.', u: ['Saber']},
      {n: 'Archer', d: 'Ranged fighters with strong independent action.', u: ['Archer', 'Gilgamesh']},
      {n: 'Lancer', d: 'Fast spear fighters.', u: ['Lancer']},
      {n: 'Rider', d: 'Heroes with legendary mounts and vehicles.', u: ['Rider']},
      {n: 'Caster', d: 'Magic users.', u: ['Caster']},
      {n: 'Assassin', d: 'Stealthy killers.', u: ['Assassin']},
      {n: 'Berserker', d: 'Maddened warriors with huge raw power.', u: ['Berserker']}
    ]},
    {title: 'Famous Noble Phantasms', items: [
      {n: 'Excalibur', d: 'The sword of King Arthur, unleashed as a beam of light.', u: ['Saber']},
      {n: 'Gate of Babylon', d: 'A vault of every legendary treasure, fired like a barrage.', u: ['Gilgamesh']},
      {n: 'Unlimited Blade Works', d: 'A world filled with copied swords.', u: ['Archer', 'Shirou Emiya']},
      {n: 'Gáe Bolg', d: 'A cursed spear that always pierces the heart.', u: ['Lancer']}
    ]},
    {title: 'Masters', items: [
      {n: 'Command Seals', d: 'Three marks on the hand, each an order a Servant can\'t refuse.', u: ['Shirou Emiya', 'Rin Tohsaka', 'Kiritsugu Emiya']}
    ]}
  ]
},
{
  key: 'mages', name: 'Magic & Mages', franchise: "Frieren: Beyond Journey's End", color: '#5cc97b',
  match: /frieren|sousou no frieren/i, search: 'Frieren', wiki: 'https://frieren.fandom.com/wiki/Magic',
  intro: "In Frieren's world, magic is a lifelong craft. Mages measure each other by mana, study spells for decades, and the best can hide their true strength.",
  rules: [
    'Mages sense each other\'s mana — and skilled mages can suppress theirs to look weaker.',
    'Demons tend to be proud of their mana and rarely hide it.',
    'Once a spell is widely studied, defenses against it follow.',
    'Magic is imagination: what you can picture clearly, you can cast.'
  ],
  groups: [
    {title: 'Key magic', items: [
      {n: 'Zoltraak', d: 'Once the deadliest killing spell, it became basic offensive magic once everyone learned it.', u: ['Fern', 'Frieren']},
      {n: 'Defensive magic', d: 'Barriers that block offensive magic — but use lots of mana.', u: ['Fern']},
      {n: 'Mana suppression', d: 'Hiding your true mana level for years — Frieren\'s secret weapon.', u: ['Frieren']},
      {n: 'Scales of Obedience', d: 'A demon spell that enslaves those with less mana.', u: ['Aura']},
      {n: 'Cutting magic', d: 'Cuts anything the caster imagines can be cut.', u: ['Ubel']}
    ]},
    {title: 'The party', items: [
      {n: 'Elf mage', d: 'A thousand-year-old mage who loves collecting spells.', u: ['Frieren']},
      {n: 'Apprentice', d: 'Fast, precise and a prodigy at offensive magic.', u: ['Fern']},
      {n: 'Warrior', d: 'No magic — just enormous strength and courage.', u: ['Stark']},
      {n: 'The Hero', d: 'Leader of the original hero party.', u: ['Himmel']}
    ]}
  ],
  ladder: {title: 'Mage ranks', tiers: [
    {n: 'Fifth to second class', d: 'Licensed mages of rising skill.'},
    {n: 'First-Class Mage', d: 'The elite rank earned in the First-Class Mage Exam.', u: ['Denken', 'Fern']},
    {n: 'Great Mage', d: 'Legendary mages who shaped magic itself.', u: ['Serie', 'Flamme']}
  ]}
},
{
  key: 'sword-skills', name: 'Sword Skills & Game Systems', franchise: 'Sword Art Online', color: '#29b6f6',
  match: /sword art online/i, search: 'Sword Art Online', wiki: 'https://swordartonline.fandom.com/wiki/Sword_Skills',
  intro: "In Sword Art Online, players are trapped in virtual worlds with real stakes. Power comes from game systems — levels, stats and Sword Skills — plus rare Unique Skills given to just one player.",
  rules: [
    'In the original Aincrad death game, dying in the game meant dying for real.',
    'Sword Skills are preset moves the system helps you perform.',
    'Unique Skills are given to only one player each.',
    'Each new world has new rules: flight and magic, guns, then a whole simulated world.'
  ],
  groups: [
    {title: 'Key skills', items: [
      {n: 'Dual Blades', d: 'A Unique Skill for fighting with two swords at once.', u: ['Kirito']},
      {n: 'Holy Sword', d: 'A Unique Skill with near-perfect defense.', u: ['Heathcliff']},
      {n: 'Lightning-fast rapier', d: 'Famous for incredible speed — "the Flash".', u: ['Asuna Yuuki']},
      {n: 'Sniper', d: 'Long-range rifle skill in the gun world.', u: ['Sinon']},
      {n: 'Incarnation', d: 'In the Underworld, willpower itself can change reality.', u: ['Kirito', 'Alice Zuberg']}
    ]}
  ]
},
{
  key: 'fairy-magic', name: 'Magic & Guilds', franchise: 'Fairy Tail', color: '#ff3b5c',
  match: /fairy tail/i, search: 'Fairy Tail', wiki: 'https://fairytail.fandom.com/wiki/Magic',
  intro: "In Fiore, wizards join guilds and take on jobs. Each wizard specializes in a kind of magic, and the guild Fairy Tail is famous for its powerful — and destructive — members.",
  rules: [
    'Magic comes from a wizard\'s inner magic power and spirit.',
    'Dragon Slayers learned dragon magic and can eat their element to recover.',
    'Celestial wizards summon spirits with keys.',
    'Guilds rank their strongest members as S-Class.'
  ],
  groups: [
    {title: 'Famous magic', items: [
      {n: 'Fire Dragon Slayer', d: 'Raised by a dragon; eats fire to power up.', u: ['Natsu Dragneel']},
      {n: 'Iron, Sky & Lightning Dragon Slayers', d: 'Other Dragon Slayers with their own elements.', u: ['Gajeel Redfox', 'Wendy Marvell', 'Laxus Dreyar']},
      {n: 'Celestial Spirit Magic', d: 'Summons zodiac spirits with golden keys.', u: ['Lucy Heartfilia']},
      {n: 'Requip', d: 'Swaps armor and weapons instantly.', u: ['Erza Scarlet']},
      {n: 'Ice-Make', d: 'Shapes ice into weapons and tools.', u: ['Gray Fullbuster']},
      {n: 'Take Over', d: 'Takes on the form of demons.', u: ['Mirajane Strauss']}
    ]}
  ],
  ladder: {title: 'Wizard ranks', tiers: [
    {n: 'Guild wizards', d: 'Regular members taking jobs.', u: ['Lucy Heartfilia']},
    {n: 'S-Class wizards', d: 'Allowed to take the most dangerous jobs.', u: ['Erza Scarlet', 'Mirajane Strauss', 'Laxus Dreyar']},
    {n: 'Wizard Saints', d: 'The ten strongest wizards in the land.', u: ['Jura Neekis']},
    {n: 'Guild Master', d: 'Leader of a guild.', u: ['Makarov Dreyar']}
  ]}
},
{
  key: 'exorcists', name: 'Exorcists & Meisters', franchise: 'Blue Exorcist', color: '#6a7dff',
  match: /blue exorcist|ao no exorcist/i, search: 'Blue Exorcist', wiki: 'https://aonoexorcist.fandom.com/wiki/Exorcist',
  intro: "Demons from the world of Gehenna possess things in our world. Exorcists train at True Cross Academy and earn \"Meisters\" — qualifications in different ways of fighting demons.",
  rules: [
    'Students need a demon wound (a "Mashō") to see demons.',
    'Each exorcist can earn one or more of five Meister qualifications.',
    'Rin Okumura is a son of Satan; his blue flames are sealed in his sword.'
  ],
  groups: [
    {title: 'The five Meisters', items: [
      {n: 'Knight', d: 'Fights with swords and blades.', u: ['Rin Okumura']},
      {n: 'Dragoon', d: 'Fights with guns.', u: ['Yukio Okumura']},
      {n: 'Aria', d: 'Defeats demons by reciting their "fatal verse" from scripture.', u: ['Ryuuji Suguro']},
      {n: 'Tamer', d: 'Summons and commands familiars.', u: ['Izumo Kamiki', 'Shiemi Moriyama']},
      {n: 'Doctor', d: 'Heals demon wounds and injuries.', u: ['Yukio Okumura']}
    ]}
  ],
  ladder: {title: 'Exorcist ranks', tiers: [
    {n: 'Page', d: 'Cram school students.', u: ['Rin Okumura']},
    {n: 'Exwire', d: 'Students who passed the first exam.'},
    {n: 'Lower, Middle & Upper class', d: 'Working exorcists, each split into ranks.'},
    {n: 'Arc Knight', d: 'Elite top-class exorcists.'},
    {n: 'Paladin', d: 'The single strongest exorcist.', u: ['Shirou Fujimoto']}
  ]}
},
{
  key: 'abilities', name: 'Abilities', franchise: 'Bungo Stray Dogs', color: '#ffb020',
  match: /bungo stray dogs|bungou stray dogs/i, search: 'Bungo Stray Dogs', wiki: 'https://bungostraydogs.fandom.com/wiki/Ability',
  intro: "Some people are born with special Abilities, each named after a famous work of literature by the author the character is named after. The Armed Detective Agency and the Port Mafia both rely on them.",
  rules: [
    'Each ability is named after a book or story by the character\'s real-life namesake.',
    'Some abilities can cancel or block others.',
    'Most users have just one ability.'
  ],
  groups: [
    {title: 'Armed Detective Agency', items: [
      {n: 'Beast Beneath the Moonlight', d: 'Turns into a powerful white tiger that heals fast.', u: ['Atsushi Nakajima']},
      {n: 'No Longer Human', d: 'Cancels any ability by touch.', u: ['Osamu Dazai']},
      {n: 'The Matter of the Lone Wanderer', d: 'Turns things written in his notebook into real objects.', u: ['Doppo Kunikida']},
      {n: 'Thou Shalt Not Die', d: 'Heals people — but only when they are near death.', u: ['Akiko Yosano']},
      {n: 'Super Deduction', d: 'Solves any case in an instant… or so he says.', u: ['Ranpo Edogawa'], s: true}
    ]},
    {title: 'Port Mafia', items: [
      {n: 'Rashōmon', d: 'Turns his coat into a devouring black beast.', u: ['Ryuunosuke Akutagawa']},
      {n: 'For the Tainted Sorrow', d: 'Controls gravity of anything he touches.', u: ['Chuuya Nakahara']},
      {n: 'Demon Snow', d: 'A sword-wielding spirit that obeys a phone call.', u: ['Kyouka Izumi']}
    ]}
  ]
},
{
  key: 'combat-power', name: 'Combat Power & Kaiju Fortitude', franchise: 'Kaiju No. 8', color: '#3ddc97',
  match: /kaiju no\.? ?8|kaijuu 8/i, search: 'Kaiju No. 8', wiki: 'https://kaiju-no-8.fandom.com/wiki/Kaiju',
  intro: "Japan is attacked by kaiju so often that fighting them is a job. The Defense Force wears suits built from kaiju parts and measures every officer by how much of the suit's power they can unlock. Kaiju get measured too — on a fortitude scale of how dangerous they are.",
  rules: [
    'Combat power is shown as a percentage: how much of the suit\'s strength an officer can safely draw out.',
    'Push the suit past your limit and your own body pays the price.',
    'Fortitude rates how tough and dangerous a kaiju is — the higher the number, the bigger the disaster.',
    'Large kaiju (the "honju", or main body) often spawn smaller ones called "yoju".',
    'The most dangerous kaiju are given numbers, and the remains of defeated ones can be turned into special weapons.'
  ],
  groups: [
    {title: 'Defense Force officers', items: [
      {n: 'Released combat power', d: 'A huge share of the suit\'s strength — the reason she is famous across Japan.', u: ['Mina Ashiro']},
      {n: 'Blades in a world of guns', d: 'A sword specialist who fights up close while everyone else shoots.', u: ['Soshiro Hoshina']},
      {n: 'Top recruit', d: 'A prodigy who stood out from the very first exam, fighting with a giant axe.', u: ['Kikoru Shinomiya']},
      {n: 'Steady support', d: 'A calm recruit who keeps a cool head and covers his partner.', u: ['Reno Ichikawa']},
      {n: 'Numbers weapons', d: 'Gear made from defeated numbered kaiju. One lets its wielder read an opponent\'s next move.', u: ['Gen Narumi'], s: true}
    ]},
    {title: 'Kaiju', items: [
      {n: 'Kaiju No. 8', d: 'A man who can turn into a kaiju. In kaiju form he has enormous strength and regenerates fast — and he hides it from the Defense Force he joined.', u: ['Kafka Hibino']},
      {n: 'Fortitude 9.8', d: 'Kaiju No. 8\'s fortitude reading — one of the highest ever recorded.', u: ['Kafka Hibino']},
      {n: 'Kaiju No. 9', d: 'An unusually smart kaiju that can disguise itself as a human and plans its attacks.', u: []}
    ]}
  ],
  ladder: {title: 'Defense Force ranks', tiers: [
    {n: 'New recruits', d: 'Officers who just passed the entrance exam.', u: ['Kafka Hibino', 'Reno Ichikawa', 'Kikoru Shinomiya']},
    {n: 'Platoon leaders', d: 'Experienced officers who lead squads in the field.'},
    {n: 'Vice-captain', d: 'Second-in-command of a division.', u: ['Soshiro Hoshina']},
    {n: 'Division captain', d: 'Leads a whole division — the strongest fighters in the Force.', u: ['Mina Ashiro', 'Gen Narumi']},
    {n: 'Director-General', d: 'Head of the entire Defense Force.', u: ['Isao Shinomiya']}
  ]}
},
{
  key: 'skills', name: 'Skills & Demon Lords', franchise: 'That Time I Got Reincarnated as a Slime', color: '#4fc3f7',
  match: /reincarnated as a slime|tensei shitara slime|tensura/i, search: 'That Time I Got Reincarnated as a Slime', wiki: 'https://tensura.fandom.com/wiki/Tensei_Shitara_Slime_Datta_Ken_Wiki:Terminology_Guide',
  intro: "Reborn as a slime in a fantasy world, Rimuru grows strong through skills — abilities that the world's 'Voice of the World' announces when they are gained. Skills come in grades, and the rarest can bend the rules of reality.",
  rules: [
    'Skills are graded: common skills, extra skills, unique skills and — rarest of all — ultimate skills.',
    'Unique skills often reflect a person\'s deepest wish or personality.',
    'Giving a monster a name gives it power: named monsters can evolve into stronger forms, but naming drains the namer\'s magic.',
    'Demon lords are the most feared rulers in the world, and a few of them can trigger an evolution called the Harvest Festival.',
    'True Dragons are ancient beings of almost limitless power.'
  ],
  groups: [
    {title: 'Rimuru\'s skills', items: [
      {n: 'Predator', d: 'Swallows things — objects, magic, even monsters — to store them, analyse them and copy their abilities.', u: ['Rimuru Tempest']},
      {n: 'Great Sage', d: 'A unique skill that thinks at incredible speed, answers questions and analyses everything Rimuru eats.', u: ['Rimuru Tempest']},
      {n: 'Raphael', d: 'Great Sage evolves into an ultimate skill with a mind of its own.', u: ['Rimuru Tempest'], s: true},
      {n: 'Beelzebub', d: 'Predator grows into an ultimate skill of gluttony.', u: ['Rimuru Tempest'], s: true}
    ]},
    {title: 'Named monsters of Tempest', items: [
      {n: 'Kijin (ogres)', d: 'Ogres who became powerful kijin after Rimuru named them.', u: ['Benimaru', 'Shion', 'Shuna', 'Souei']},
      {n: 'Tempest Star Wolf', d: 'A wolf who evolved after being named and lives in Rimuru\'s shadow.', u: ['Ranga']},
      {n: 'Hobgoblins', d: 'Goblins who evolved into stronger hobgoblins once named.', u: ['Gobta']}
    ]},
    {title: 'The strongest beings', items: [
      {n: 'True Dragon', d: 'The Storm Dragon, sealed for centuries until he befriends Rimuru.', u: ['Veldora Tempest']},
      {n: 'Demon lord', d: 'One of the oldest and strongest demon lords — and a cheerful friend.', u: ['Milim Nava']},
      {n: 'True demon lord', d: 'Rimuru goes through the Harvest Festival and becomes a demon lord himself.', u: ['Rimuru Tempest'], s: true}
    ]}
  ],
  ladder: {title: 'Power ladder', note: 'A rough guide — the story itself uses monster ranks and threat levels rather than one fixed scale.', tiers: [
    {n: 'Ordinary monsters', d: 'Goblins, wolves and other unnamed monsters.'},
    {n: 'Named monsters', d: 'Monsters who evolved after receiving a name.', u: ['Gobta', 'Ranga']},
    {n: 'Monster leaders', d: 'Powerful evolved monsters who lead armies.', u: ['Benimaru', 'Shion']},
    {n: 'Demon lords', d: 'Rulers feared by entire nations.', u: ['Milim Nava']},
    {n: 'True Dragons', d: 'Beings that exist almost like forces of nature.', u: ['Veldora Tempest']}
  ]}
},
{
  key: 'magic-ranks', name: 'Magic & Sword Styles', franchise: 'Mushoku Tensei: Jobless Reincarnation', color: '#7fa8ff',
  match: /mushoku tensei/i, search: 'Mushoku Tensei', wiki: 'https://mushokutensei.fandom.com/wiki/Magic',
  intro: "In Mushoku Tensei, magic and swordsmanship are crafts with clear ranks. Rudeus, reborn with his old memories, starts training as a baby — and his huge mana and silent casting soon make him a prodigy.",
  rules: [
    'Magic and sword skills share the same seven ranks: Beginner, Intermediate, Advanced, Saint, King, Emperor and God.',
    'Most spells use a spoken chant. Casting without one is extremely rare.',
    'Training from a very young age greatly increases how much mana a person has.',
    'Swordsmen use battle aura to strengthen their bodies far beyond normal limits.',
    'There are three main sword schools: Sword God, Water God and North God style.'
  ],
  groups: [
    {title: 'Magic', items: [
      {n: 'Silent casting', d: 'Casting spells with no chant, so enemies get no warning.', u: ['Rudeus Greyrat']},
      {n: 'Water magic', d: 'A Saint-rank water mage and Rudeus\'s first teacher.', u: ['Roxy Migurdia']},
      {n: 'Attack magic', d: 'Fire, water, wind and earth spells — from small bolts to storms.', u: ['Rudeus Greyrat', 'Roxy Migurdia']},
      {n: 'Healing & detox magic', d: 'Spells that close wounds and cure poison.', u: ['Sylphiette']}
    ]},
    {title: 'Sword styles', items: [
      {n: 'Sword God style', d: 'All-out offence: strike first and strike fast.', u: ['Ghislaine Dedoldia', 'Eris Boreas Greyrat']},
      {n: 'Water God style', d: 'Defence and counters — turning the attacker\'s strength back on them.', u: ['Paul Greyrat']},
      {n: 'North God style', d: 'Flexible, unusual tricks that adapt to any fight.', u: ['Paul Greyrat']}
    ]}
  ],
  eyes: [
    {n: 'Demon Eye of Foresight', d: 'Lets its user see a moment into the future — a gift from the Demon Emperor.', u: ['Rudeus Greyrat', 'Kishirika Kishirisu']}
  ],
  ladder: {title: 'The seven ranks', note: 'Used for both magic and swordsmanship.', tiers: [
    {n: 'Beginner', d: 'Basic spells and stances.'},
    {n: 'Intermediate', d: 'Solid skill — enough for adventuring.'},
    {n: 'Advanced', d: 'Experts of their school.', u: ['Paul Greyrat']},
    {n: 'Saint', d: 'Masters recognised by their school.', u: ['Roxy Migurdia', 'Rudeus Greyrat']},
    {n: 'King', d: 'Among the best in the world.', u: ['Ghislaine Dedoldia']},
    {n: 'Emperor', d: 'Legendary skill that very few ever reach.'},
    {n: 'God', d: 'The pinnacle — the founder or head of a style.'}
  ]}
},
{
  key: 'yokai-psychics', name: 'Yokai, Aliens & Psychic Powers', franchise: 'Dandadan', color: '#ff6fb5',
  match: /dan ?da ?dan/i, search: 'Dandadan', wiki: 'https://dandadan.fandom.com/wiki/Spiritual_Power',
  intro: "Momo believes in ghosts but not aliens; Okarun believes in aliens but not ghosts. Both turn out to be real. Their powers come from psychic gifts, curses and the yokai they meet.",
  rules: [
    'Yokai, ghosts and aliens all exist — and many of them are dangerous.',
    'Psychic power can appear when someone is pushed to their limit, and can run in families.',
    'A yokai\'s curse or power can stick to a person, giving them that yokai\'s abilities.',
    'Spirit mediums can sense spirits and put up barriers against them.'
  ],
  groups: [
    {title: 'Psychics & mediums', items: [
      {n: 'Psychokinesis', d: 'Moves things — and people — with invisible force that appears as giant aura hands.', u: ['Momo Ayase']},
      {n: 'Spirit medium', d: 'A powerful medium who can sense spirits and set up protective barriers.', u: ['Seiko Ayase']}
    ]},
    {title: 'Borrowed yokai powers', items: [
      {n: 'Turbo Granny\'s curse', d: 'Gives incredible speed and a fierce transformed form.', u: ['Ken Takakura']},
      {n: 'Acrobatic Silky\'s power', d: 'Gains the yokai\'s strength and its long, powerful hair.', u: ['Aira Shiratori']},
      {n: 'The Evil Eye', d: 'A vengeful yokai that ends up living inside a boy.', u: ['Jin Enjoji'], s: true}
    ]},
    {title: 'Yokai & aliens', items: [
      {n: 'Turbo Granny', d: 'A speed-demon yokai haunting a tunnel.', u: ['Turbo Granny']},
      {n: 'Serpoians', d: 'Aliens who kidnap people and use advanced technology.', u: []}
    ]}
  ]
},
{
  key: 'tier-magic', name: 'Tier Magic', franchise: 'Overlord', color: '#9e7bff',
  match: /^overlord/i, search: 'Overlord', wiki: 'https://overlordmaruyama.fandom.com/wiki/Tier_Spells',
  intro: "Overlord's magic comes from the game YGGDRASIL. When the game shuts down, Momonga — now Ainz Ooal Gown — is pulled into a new world with his skeleton body, his guild's servants and every spell he knew, in a world where most mages can barely reach the third tier.",
  rules: [
    'Spells are ranked in tiers from 1st (weakest) to 10th (strongest).',
    'Above the tiers is Super-Tier magic, which takes time to cast and can only be used a few times a day.',
    'In YGGDRASIL, characters could reach level 100 and learn hundreds of spells.',
    'In the new world, most people never get past the 3rd tier, so higher tiers are legendary.',
    'Warriors there use martial arts — special combat techniques — instead of spells.'
  ],
  groups: [
    {title: 'Nazarick', items: [
      {n: 'Overlord', d: 'A skeletal undead magic caster who knows an enormous number of spells, up to the 10th tier and Super-Tier.', u: ['Ainz Ooal Gown']},
      {n: 'Overseer', d: 'Supervisor of the Floor Guardians and a superb defensive fighter.', u: ['Albedo']},
      {n: 'True vampire', d: 'A Floor Guardian built for battle, with magic and great strength.', u: ['Shalltear Bloodfallen']},
      {n: 'Archdevil', d: 'A brilliant strategist whose words can force weaker minds to obey.', u: ['Demiurge']},
      {n: 'Druid', d: 'A shy Floor Guardian with devastating nature and earth magic.', u: ['Mare Bello Fiore']},
      {n: 'Beast tamer', d: 'Commands powerful magical beasts.', u: ['Aura Bella Fiora']},
      {n: 'Warrior', d: 'An insect warrior who wields many weapons at once.', u: ['Cocytus']}
    ]},
    {title: 'The new world', items: [
      {n: 'Martial arts', d: 'Combat techniques that warriors use to boost speed, strength and focus.', u: ['Gazef Stronoff', 'Brain Unglaus']},
      {n: 'Talents', d: 'Rare inborn gifts — like being able to use any magic item.', u: ['Nfirea Bareare']},
      {n: '6th-tier mage', d: 'The Empire\'s greatest wizard, who spent his life chasing higher tiers.', u: ['Fluder Paradyne']}
    ]}
  ],
  ladder: {title: 'Magic tiers', tiers: [
    {n: '1st–2nd tier', d: 'What ordinary adventurer mages can cast.'},
    {n: '3rd tier', d: 'The usual limit for talented human mages in the new world.'},
    {n: '4th–6th tier', d: 'Heroic or legendary in the new world.', u: ['Fluder Paradyne']},
    {n: '7th–10th tier', d: 'Spells of YGGDRASIL\'s high-level players.', u: ['Ainz Ooal Gown']},
    {n: 'Super-Tier', d: 'Spells beyond the tiers that can change the course of a war.', u: ['Ainz Ooal Gown']}
  ]}
}
];
