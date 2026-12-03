/* AnimeScout power-system breakdowns.
   Written in our own words. Character pictures are looked up on AniList by name.
   Item format: {n: name, d: description, u: [character names], s: true if it's a spoiler} */
window.POWERS = [
{
  key: 'stands', name: 'Stands', franchise: "JoJo's Bizarre Adventure", color: '#0d9488',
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
  key: 'chakra', name: 'Chakra', franchise: 'Naruto & Boruto', color: '#0e7490',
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
  key: 'quirks', name: 'Quirks', franchise: 'My Hero Academia', color: '#475569',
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
  key: 'nen', name: 'Nen', franchise: 'Hunter x Hunter', color: '#0f766e',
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
  key: 'cursed-energy', name: 'Cursed Energy', franchise: 'Jujutsu Kaisen', color: '#64748b',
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
  key: 'devil-fruits', name: 'Devil Fruits & Haki', franchise: 'One Piece', color: '#155e75',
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
  key: 'breathing', name: 'Breathing Styles', franchise: 'Demon Slayer', color: '#115e59',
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
  key: 'zanpakuto', name: 'Zanpakutō & Spiritual Power', franchise: 'Bleach', color: '#334155',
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
  key: 'grimoires', name: 'Magic & Grimoires', franchise: 'Black Clover', color: '#0891b2',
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
  key: 'ki', name: 'Ki & Transformations', franchise: 'Dragon Ball', color: '#52606d',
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
  key: 'alchemy', name: 'Alchemy', franchise: 'Fullmetal Alchemist', color: '#0d9488',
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
  key: 'titans', name: 'The Nine Titans', franchise: 'Attack on Titan', color: '#0e7490',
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
  key: 'kagune', name: 'Kagune', franchise: 'Tokyo Ghoul', color: '#475569',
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
  key: 'devils', name: 'Devils & Contracts', franchise: 'Chainsaw Man', color: '#0f766e',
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
  key: 'psychic', name: 'Psychic Powers', franchise: 'Mob Psycho 100', color: '#64748b',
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
  key: 'hunter-ranks', name: 'Hunters & Gates', franchise: 'Solo Leveling', color: '#155e75',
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
  key: 'geass', name: 'Geass', franchise: 'Code Geass', color: '#115e59',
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
  key: 'pyrokinesis', name: 'Pyrokinesis', franchise: 'Fire Force', color: '#334155',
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
  key: 'sins', name: 'Sacred Treasures & Magic', franchise: 'The Seven Deadly Sins', color: '#0891b2',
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
  key: 'servants', name: 'Servants & the Holy Grail War', franchise: 'Fate series', color: '#52606d',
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
  key: 'mages', name: 'Magic & Mages', franchise: "Frieren: Beyond Journey's End", color: '#0d9488',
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
  key: 'sword-skills', name: 'Sword Skills & Game Systems', franchise: 'Sword Art Online', color: '#0e7490',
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
  key: 'fairy-magic', name: 'Magic & Guilds', franchise: 'Fairy Tail', color: '#475569',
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
  key: 'exorcists', name: 'Exorcists & Meisters', franchise: 'Blue Exorcist', color: '#0f766e',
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
  key: 'abilities', name: 'Abilities', franchise: 'Bungo Stray Dogs', color: '#64748b',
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
  key: 'combat-power', name: 'Combat Power & Kaiju Fortitude', franchise: 'Kaiju No. 8', color: '#155e75',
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
  key: 'skills', name: 'Skills & Demon Lords', franchise: 'That Time I Got Reincarnated as a Slime', color: '#115e59',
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
  key: 'magic-ranks', name: 'Magic & Sword Styles', franchise: 'Mushoku Tensei: Jobless Reincarnation', color: '#334155',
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
  key: 'yokai-psychics', name: 'Yokai, Aliens & Psychic Powers', franchise: 'Dandadan', color: '#0891b2',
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
  key: 'tier-magic', name: 'Tier Magic', franchise: 'Overlord', color: '#52606d',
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

/* ---------- More power systems (Dec 2026) ---------- */
window.POWERS.push({
  key: 'tao',
  name: 'Tao & the Five Elements',
  franchise: 'Hell\'s Paradise: Jigokuraku',
  color: '#0d9488',
  match: /jigokuraku|hell'?s paradise/i,
  search: 'Jigokuraku',
  wiki: 'https://jigokuraku.fandom.com/',
  intro: 'Death-row criminals are sent to a mysterious island to find the elixir of life, each watched by a Yamada Asaemon executioner. Whoever brings it back gets a pardon. But the island is ruled by the Tensen, and surviving them means learning Tao — the life force that flows through everything.',
  rules: ['Tao is life energy found in every living thing. Trained fighters can sense it and push it into attacks.', 'Every person has an affinity for one of five elements: Wood, Fire, Earth, Metal or Water.', 'Elements feed each other in one cycle and overpower each other in another.', 'Tao has two sides, yin and yang. Attacks that blend both are far stronger than either alone.', 'Tensen regenerate from almost any wound unless their core is struck with the right element.', 'Calm and balance strengthen Tao; panic and exhaustion weaken it.'],
  groups: [
    {
      title: 'How Tao works',
      items: [
        {n: 'Sensing Tao', d: 'Feeling the flow of life around you — enemies, plants, and hidden attacks.', u: ['Gabimaru', 'Sagiri Yamada Asaemon']},
        {n: 'Generating cycle', d: 'Wood feeds Fire, Fire makes Earth, Earth yields Metal, Metal gathers Water, Water nourishes Wood.', u: []},
        {n: 'Overcoming cycle', d: 'Wood breaks Earth, Earth dams Water, Water puts out Fire, Fire melts Metal, Metal cuts Wood.', u: []},
        {n: 'Yin & yang', d: 'Two opposite sides of Tao. Partners who combine them can hurt a Tensen for real.', u: ['Gabimaru', 'Sagiri Yamada Asaemon']},
        {n: 'Element affinity', d: 'Knowing your own element tells you which enemies you counter and which counter you.', u: ['Gabimaru']},
        {n: 'Balance', d: 'Too much power without control burns you out; Tao rewards steadiness.', u: ['Sagiri Yamada Asaemon']}
      ]
    },
    {
      title: 'The island & the Tensen',
      items: [
        {n: 'The island', d: 'A beautiful, nightmarish paradise southwest of Japan, rumoured to hold the elixir of immortality.', u: []},
        {n: 'Flower bodies', d: 'Earlier explorers came back with flowers growing out of their bodies — then died.', u: []},
        {n: 'Island creatures', d: 'Monsters that mix human faces, insect bodies and temple statues.', u: []},
        {n: 'Tensen', d: 'Seven immortal rulers of the island. Each has both a male and female form and heals from nearly anything.', u: ['Rien', 'Zhu Jin', 'Mu Dan']},
        {n: 'Core weakness', d: 'Hitting a Tensen\'s core with an element that overcomes theirs, using yin and yang together, can finally kill it.', u: ['Gabimaru'], s: true},
        {n: 'The elixir', d: 'The Tensen\'s search for immortality uses human beings as ingredients.', u: ['Rien'], s: true},
        {n: 'Mei', d: 'A silent girl who helps Gabimaru, tied to the Tensen in ways that come out later.', u: ['Mei'], s: true},
        {n: 'Hōko', d: 'A huge creature of the island who becomes an unexpected ally.', u: ['Hōko'], s: true}
      ]
    },
    {
      title: 'Criminals & ninjutsu',
      items: [
        {n: 'Gabimaru the Hollow', d: 'The strongest ninja of Iwagakure, so tough that every execution attempt fails. He just wants to get home to his wife.', u: ['Gabimaru']},
        {n: 'Fire ninjutsu', d: 'Gabimaru ignites oil from his own body through friction, wrapping his strikes in flame.', u: ['Gabimaru']},
        {n: 'Ninja body', d: 'Years of brutal training let him dislocate joints, endure poison and move faster than the eye.', u: ['Gabimaru']},
        {n: 'Kunoichi tricks', d: 'A cheerful, cunning ninja who survives by trickery and hidden techniques.', u: ['Yuzuriha']},
        {n: 'Bandit brothers', d: 'A ruthless bandit chief who will do anything to keep his little brother alive.', u: ['Chōbe Aza', 'Tōma Yamada Asaemon']},
        {n: 'Sword master', d: 'A brawny swordsman obsessed with being the best, who fights on even after losing his partner.', u: ['Gantetsusai Tamiya']},
        {n: 'Mountain hunter', d: 'A young woman from a persecuted mountain clan, quick and hard to catch.', u: ['Nurugai']}
      ]
    },
    {
      title: 'The Yamada Asaemon',
      items: [
        {n: 'Executioner clan', d: 'Sword-testers and executioners. Each one on the island guards — and may behead — one criminal.', u: ['Sagiri Yamada Asaemon', 'Shion Yamada Asaemon', 'Tenza Yamada Asaemon']},
        {n: 'Sagiri', d: 'The clan\'s only woman, doubting her right to kill. She learns Tao alongside Gabimaru.', u: ['Sagiri Yamada Asaemon']},
        {n: 'Shion', d: 'A laid-back swordsman and teacher, far more dangerous than he looks.', u: ['Shion Yamada Asaemon']},
        {n: 'Tenza', d: 'A strict, powerful swordsman who ends up protecting the criminal he was meant to watch.', u: ['Tenza Yamada Asaemon', 'Nurugai']},
        {n: 'Senta', d: 'A thoughtful executioner who partners with Yuzuriha.', u: ['Senta Yamada Asaemon', 'Yuzuriha']}
      ]
    }
  ],
  ladder: {
    title: 'Yamada Asaemon ranks',
    note: 'Members are numbered by skill — the lower the number, the stronger the sword.',
    tiers: [
      {n: 'Trainees', d: 'Students of the clan without a rank yet.'},
      {n: 'Lower ranks', d: 'Fully trained executioners still proving themselves.', u: ['Sagiri Yamada Asaemon']},
      {n: 'Upper ranks', d: 'The clan\'s finest swordsmen, trusted with the hardest jobs.', u: ['Shion Yamada Asaemon', 'Tenza Yamada Asaemon']},
      {n: 'Head of the clan', d: 'The leader who carries the Yamada Asaemon name.'}
    ]
  }
}, {
  key: 'weapons',
  name: 'Egoist Weapons & the Blue Lock Project',
  franchise: 'Blue Lock',
  color: '#0e7490',
  match: /blue ?lock/i,
  search: 'Blue Lock',
  wiki: 'https://bluelock.fandom.com/',
  intro: 'Blue Lock is a sports story, so its "powers" are footballing skills — but the series treats them like a power system. After Japan crashes out of the World Cup, coach Jinpachi Ego locks 300 young strikers in a facility to forge the world\'s most selfish, goal-hungry forward. To survive, each player has to find his own weapon and devour everyone else\'s.',
  rules: ['Every striker needs a "weapon" — one skill he can score with better than anyone else.', 'Ego comes first: you play to score, even if that means using your teammates.', 'Players are ranked from 1 to 300. Lose a selection and you\'re out of Blue Lock.', 'Anyone eliminated is barred from ever playing for Japan\'s national team.', 'Weapons can be copied, combined and evolved — standing still means getting eaten.', 'Results are what count: goals decide who stays.'],
  groups: [
    {
      title: 'Signature weapons',
      items: [
        {n: 'Spatial awareness', d: 'Reading where everyone is and where the ball will be, then appearing in exactly the right spot.', u: ['Yoichi Isagi']},
        {n: 'Direct shot', d: 'Shooting first-time, the moment the ball arrives, before defenders can react.', u: ['Yoichi Isagi']},
        {n: 'Monster dribbling', d: 'Free, instinctive dribbling guided by the "monster" inside him.', u: ['Meguru Bachira']},
        {n: 'Left-foot cannon', d: 'Raw power and a thunderous long-range shot.', u: ['Rensuke Kunigami']},
        {n: 'Top speed', d: 'Explosive sprinting that leaves defenders behind — once he stops fearing for his knee.', u: ['Hyoma Chigiri']},
        {n: 'Trapping', d: 'Effortless first touch that kills any ball dead, plus a genius feel for the game.', u: ['Seishiro Nagi']},
        {n: 'Chameleon', d: 'An all-rounder who copies others\' strengths and fits any role.', u: ['Reo Mikage']},
        {n: 'The King\'s shot', d: 'A powerful, arrogant dribble-and-shoot style. He sees himself as the hero of every match.', u: ['Shoei Barou']},
        {n: 'Acrobatic volleys', d: 'Wild, explosive strikes from impossible angles, fuelled by instinct.', u: ['Ryusei Shidou']},
        {n: 'Aerial power', d: 'Long legs and timing that win almost every header.', u: ['Jyubei Aryu']},
        {n: 'Physical monster', d: 'A shy, anxious player who becomes an unstoppable force with the ball.', u: ['Aoshi Tokimitsu']},
        {n: 'Analysis', d: 'Breaking down opponents\' patterns to shut them down or exploit them.', u: ['Tabito Karasu']},
        {n: 'Passing vision', d: 'A playmaker who threads passes others don\'t even see.', u: ['Yo Hiori']},
        {n: 'Flexible body', d: 'Bending into strange shapes to reach balls nobody else could.', u: ['Gin Gagamaru']},
        {n: 'Defensive grit', d: 'Relentless, never-tiring marking and harassment.', u: ['Jingo Raichi']},
        {n: 'Complete striker', d: 'Precision, power and composure — the number one in Blue Lock from day one.', u: ['Rin Itoshi']}
      ]
    },
    {
      title: 'Advanced states',
      items: [
        {n: 'Flow', d: 'Total immersion, where a player stops thinking and plays at his absolute peak.', u: ['Yoichi Isagi', 'Rin Itoshi', 'Meguru Bachira']},
        {n: 'Metavision', d: 'Seeing the whole pitch as if from above and predicting every move.', u: ['Yoichi Isagi', 'Michael Kaiser', 'Ikki Niko']},
        {n: 'Devouring', d: 'Taking a rival\'s weapon and making it part of your own game.', u: ['Yoichi Isagi']},
        {n: 'Chemical reactions', d: 'Players whose styles click in the moment, creating goals neither could score alone.', u: ['Yoichi Isagi', 'Meguru Bachira']},
        {n: 'Destructive play', d: 'Breaking down a match to bend it entirely to his own will.', u: ['Rin Itoshi'], s: true}
      ]
    },
    {
      title: 'The project & beyond',
      items: [
        {n: 'Jinpachi Ego', d: 'The strange, blunt coach behind Blue Lock, who preaches pure egoism.', u: ['Jinpachi Ego']},
        {n: 'Anri Teieri', d: 'The Football Union staffer who brings Ego in and believes in the project.', u: ['Anri Teieri']},
        {n: 'Team Z', d: 'Isagi\'s first team — the bottom of the building, forced to win to survive.', u: ['Yoichi Isagi', 'Meguru Bachira', 'Rensuke Kunigami', 'Hyoma Chigiri']},
        {n: 'Selections', d: 'Stage after stage of matches, each one cutting the number of players down.', u: []},
        {n: 'U-20 Japan match', d: 'Blue Lock\'s best face the national U-20 team with the project\'s future on the line.', u: ['Sae Itoshi', 'Oliver Aiku']},
        {n: 'Sae Itoshi', d: 'Rin\'s older brother — a world-class midfielder whose rivalry with Rin drives the story.', u: ['Sae Itoshi']},
        {n: 'Neo Egoist League', d: 'Players join top European clubs and are valued by bids from real teams around the world.', u: ['Michael Kaiser', 'Noel Noa']},
        {n: 'Noel Noa', d: 'Seen as the best striker in the world, he coaches Isagi\'s team in the league.', u: ['Noel Noa']},
        {n: 'Michael Kaiser', d: 'A star striker with a blistering shot who becomes Isagi\'s rival.', u: ['Michael Kaiser', 'Alexis Ness']}
      ]
    }
  ],
  ladder: {
    title: 'Blue Lock rankings',
    note: 'Every player has a number; it moves with every win and goal.',
    tiers: [
      {n: 'Bottom of the ranking', d: 'Isagi starts at 299th out of 300.', u: ['Yoichi Isagi']},
      {n: 'Survivors', d: 'Players who make it through each selection stage.'},
      {n: 'Top of Blue Lock', d: 'The highest-ranked strikers in the building.', u: ['Rin Itoshi', 'Ryusei Shidou']},
      {n: 'Blue Lock Eleven', d: 'The team picked to face the U-20 national side.'},
      {n: 'World-class value', d: 'In the Neo Egoist League, rank is measured by how much clubs bid for you.', u: ['Michael Kaiser']}
    ]
  }
}, {
  key: 'hitmen',
  name: 'Hitmen, the Order & the JCC',
  franchise: 'Sakamoto Days',
  color: '#475569',
  match: /sakamoto days/i,
  search: 'Sakamoto Days',
  wiki: 'https://sakamotodays.fandom.com/',
  intro: 'Taro Sakamoto was the greatest hitman of all — until he fell in love, retired, got married and gained a lot of weight running a corner shop. Now old enemies and bounty hunters keep turning up, and he has to protect his family without breaking his promise never to kill again.',
  rules: ['Japan\'s hitmen work under an organised association with its own rules and licences.', 'The Order is the association\'s elite squad — the strongest killers in Japan, sent after those who break the rules.', 'Most professional killers train at the JCC, a school for assassins.', 'Sakamoto has promised his wife he will never kill, so he must win without taking a life.', 'In this world, almost anything — chopsticks, a pen, a lollipop — can become a deadly weapon.'],
  groups: [
    {
      title: 'Sakamoto Shop',
      items: [
        {n: 'Retired legend', d: 'Even out of shape, Sakamoto is impossibly fast, strong and precise.', u: ['Taro Sakamoto']},
        {n: 'Improvised weapons', d: 'He turns whatever is to hand — shop goods, cutlery, stationery — into weapons.', u: ['Taro Sakamoto']},
        {n: 'Burn-off form', d: 'In a long, hard fight he sweats off the weight and returns to his slim, killer-era self for a while.', u: ['Taro Sakamoto']},
        {n: 'No-kill rule', d: 'His hardest limit: beat assassins without killing them, for his family\'s sake.', u: ['Taro Sakamoto', 'Aoi Sakamoto']},
        {n: 'Mind reading', d: 'Shin hears the thoughts of people nearby, so he can dodge attacks before they land.', u: ['Shin Asakura']},
        {n: 'Thought prediction', d: 'With training, Shin learns to read thoughts deeper and react a step ahead.', u: ['Shin Asakura']},
        {n: 'Drunken fist', d: 'A kung fu style that gets stronger and stranger when she has been drinking.', u: ['Lu Xiaotang']},
        {n: 'Sniper', d: 'A clumsy but deadly-accurate sniper who teams up with his bird partner.', u: ['Heisuke Mashimo']},
        {n: 'Aoi Sakamoto', d: 'Sakamoto\'s wife — not a fighter, but the one person whose rules he never breaks.', u: ['Aoi Sakamoto']}
      ]
    },
    {
      title: 'The Order',
      items: [
        {n: 'The Order', d: 'An elite group of hitmen who keep the association in line, each a one-person army.', u: ['Nagumo', 'Shishiba', 'Osaragi', 'Takamura']},
        {n: 'Nagumo', d: 'Sakamoto\'s old JCC classmate — a smiling prankster, master of disguise and lethal with a huge multi-tool blade.', u: ['Nagumo']},
        {n: 'Shishiba', d: 'A calm, heavy-hitting Order member who fights up close.', u: ['Shishiba']},
        {n: 'Takamura', d: 'The oldest member of the Order, a swordsman of terrifying skill.', u: ['Takamura']},
        {n: 'Osaragi', d: 'A blunt, unpredictable Order member who fights with an oversized weapon.', u: ['Osaragi']}
      ]
    },
    {
      title: 'JCC & the hitman world',
      items: [
        {n: 'The JCC', d: 'The academy where Japan\'s assassins are trained, tested and licensed.', u: ['Taro Sakamoto', 'Nagumo']},
        {n: 'JCC exam', d: 'A deadly entrance test the shop crew joins to dig up information.', u: ['Shin Asakura', 'Lu Xiaotang', 'Akira Akao']},
        {n: 'Bounties', d: 'A huge price on Sakamoto\'s head brings wave after wave of killers to his shop.', u: ['Taro Sakamoto']},
        {n: 'Akira Akao', d: 'A JCC student looking for the truth about her family.', u: ['Akira Akao']},
        {n: 'Rion Akao', d: 'Sakamoto and Nagumo\'s old classmate, whose fate ties the story together.', u: ['Rion Akao'], s: true}
      ]
    },
    {
      title: 'Enemies',
      items: [
        {n: 'Slur', d: 'The mysterious leader of a group trying to overturn the hitman world.', u: ['Slur']},
        {n: 'Escaped prisoners', d: 'Slur frees dangerous killers from a special prison to fight for him.', u: ['Slur'], s: true},
        {n: 'Slur\'s true nature', d: 'Who Slur really is — and what he has done — is one of the series\' big reveals.', u: ['Slur'], s: true}
      ]
    }
  ]
});

/* ---------- Extra entries for existing systems (Dec 2026) ----------
   Each key lists groups. If a group title matches an existing one, its items are added to it; otherwise it's a new group.
   Pages show the first few items of each group, with "Show all" and a search box. */
(function (more, ladders) {
  for (const [key, groups] of Object.entries(more)) {
    const p = window.POWERS.find(x => x.key === key); if (!p) continue;
    for (const g of groups) { const ex = p.groups.find(x => x.title === g.title); if (ex) ex.items.push(...g.items); else p.groups.push(g); }
  }
  for (const [key, l] of Object.entries(ladders)) { const p = window.POWERS.find(x => x.key === key); if (p) p.ladder = l; }
})({
  stands: [
    {
      title: 'Part 3: Stardust Crusaders',
      items: [
        {n: 'Magician\'s Red', d: 'A bird-headed fighter that creates and shapes fire hot enough to melt steel, including flame "ankhs" and heat-sensing detectors.', u: ['Muhammad Avdol']},
        {n: 'Hierophant Green', d: 'A long-range Stand that can stretch into thin tendrils, slip inside people to control them, and fire a spray of Emerald Splash.', u: ['Noriaki Kakyoin']},
        {n: 'Silver Chariot', d: 'A knight with a lightning-fast rapier. It can shed its armor to move so fast it seems to split into copies.', u: ['Jean Pierre Polnareff']},
        {n: 'The Fool', d: 'A Stand made of sand that can take almost any shape, from gliders to decoys.', u: ['Iggy']},
        {n: 'Emperor', d: 'A revolver whose bullets are part of the Stand, so their path can bend in mid-air toward the target.', u: ['Hol Horse']},
        {n: 'Geb', d: 'A water Stand that strikes from a huge distance, guided by its blind user\'s sharp hearing.', u: ['N\'Doul']},
        {n: 'Death Thirteen', d: 'A reaper that attacks people inside their dreams — and they forget it all when they wake up.', u: ['Mannish Boy']},
        {n: 'Cream', d: 'Swallows its user and turns into a void that erases anything it passes through.', u: ['Vanilla Ice']}
      ]
    },
    {
      title: 'Part 4: Diamond is Unbreakable',
      items: [
        {n: 'The Hand', d: 'Its right hand scrapes away whatever it swipes — even the space between two things, pulling them together.', u: ['Okuyasu Nijimura']},
        {n: 'Echoes', d: 'An Act Stand that grows from sticking sound effects onto things (Act 1) to making objects heavy (Act 3).', u: ['Koichi Hirose']},
        {n: 'Heaven\'s Door', d: 'Opens people up like books so their memories can be read — and new orders written in.', u: ['Rohan Kishibe']},
        {n: 'Bad Company', d: 'A tiny army of soldiers, tanks and helicopters that fire real (if miniature) weapons.', u: ['Keicho Nijimura']},
        {n: 'Red Hot Chili Pepper', d: 'Lives inside electricity and travels through power lines, getting stronger the more power it drains.', u: ['Akira Otoishi']},
        {n: 'Pearl Jam', d: 'Hides in food and cures whatever ails the person who eats it, in very gross ways.', u: ['Tonio Trussardi']},
        {n: 'Harvest', d: 'Hundreds of tiny Stands that swarm out to collect things or attack together.', u: ['Shigekiyo Yangu']},
        {n: 'Love Deluxe', d: 'Lets its user control her own hair, growing and moving it like extra limbs.', u: ['Yukako Yamagishi']},
        {n: 'Bites the Dust', d: 'A third bomb that loops time back an hour whenever someone tries to reveal its user\'s secret.', u: ['Yoshikage Kira'], s: true}
      ]
    },
    {
      title: 'Part 5: Golden Wind',
      items: [
        {n: 'Sticky Fingers', d: 'Puts zippers on anything it hits — walls, floors, even its own body — to open hidden spaces.', u: ['Bruno Bucciarati']},
        {n: 'Moody Blues', d: 'Replays what happened in a spot by taking the form of anyone who was there.', u: ['Leone Abbacchio']},
        {n: 'Sex Pistols', d: 'Six tiny Stands that ride on bullets and kick them in new directions.', u: ['Guido Mista']},
        {n: 'Aerosmith', d: 'A small fighter plane armed with machine guns and a bomb, which tracks targets by their breath.', u: ['Narancia Ghirga']},
        {n: 'Purple Haze', d: 'Releases a deadly virus from capsules on its fists — so dangerous its user rarely dares to use it.', u: ['Pannacotta Fugo']},
        {n: 'Spice Girl', d: 'Makes anything it touches soft and rubbery, so solid things bounce instead of breaking.', u: ['Trish Una']},
        {n: 'The Grateful Dead', d: 'Releases a gas that rapidly ages everyone nearby; cold slows it down.', u: ['Prosciutto']},
        {n: 'White Album', d: 'A suit of ice armor that freezes the air around it to near absolute zero.', u: ['Ghiaccio']},
        {n: 'Metallica', d: 'Controls iron, including the iron in a victim\'s blood, turning it into razors and needles inside them.', u: ['Risotto Nero']},
        {n: 'Gold Experience Requiem', d: 'An evolved Gold Experience that returns any action against it to zero.', u: ['Giorno Giovanna'], s: true}
      ]
    },
    {
      title: 'Part 6: Stone Ocean',
      items: [
        {n: 'Whitesnake', d: 'Pulls memories and Stands out of people as discs, which can be stored or put into someone else.', u: ['Enrico Pucci']},
        {n: 'Weather Report', d: 'Controls the weather around its user, from wind and rain to sudden lightning.', u: ['Weather Report']},
        {n: 'Foo Fighters', d: 'A colony of plankton that gained a mind and takes a human form, but needs water to survive.', u: ['Foo Fighters']},
        {n: 'Diver Down', d: 'Dives into objects and people, storing energy inside them or rearranging them from within.', u: ['Narciso Anasui']},
        {n: 'Burning Down the House', d: 'Lets its user enter the "ghosts" of objects and rooms that have been destroyed.', u: ['Emporio Alniño']},
        {n: 'C-Moon', d: 'Turns gravity around its user inside out, so things fall away from it and turn inside out when struck.', u: ['Enrico Pucci'], s: true},
        {n: 'Made in Heaven', d: 'Speeds up time itself for everything except living beings, toward a reset of the universe.', u: ['Enrico Pucci'], s: true}
      ]
    },
    {
      title: 'Part 7–8: Steel Ball Run & JoJolion',
      items: [
        {n: 'Tusk', d: 'Fires spinning fingernails like bullets. An Act Stand that grows stronger as its user masters the Spin.', u: ['Johnny Joestar']},
        {n: 'Scary Monsters', d: 'Turns its user — and others — into dinosaurs with sharp senses for movement.', u: ['Diego Brando']},
        {n: 'D4C', d: 'Lets its user slip between parallel worlds and bring people or things back from them.', u: ['Funny Valentine']},
        {n: 'In a Silent Way', d: 'Turns sounds into solid objects that release their effect when touched.', u: ['Sandman']},
        {n: 'Cream Starter', d: 'A spray can of flesh that can seal wounds, patch bodies or smother an enemy.', u: ['Hot Pants']},
        {n: 'Tusk Act 4', d: 'The final Act, using perfect Spin to send an endless rotation that keeps pulling the target in.', u: ['Johnny Joestar'], s: true},
        {n: 'Soft & Wet', d: 'Releases bubbles that "steal" a property from whatever they pop on, such as sight or friction.', u: ['Josuke Higashikata']},
        {n: 'Paisley Park', d: 'Guides people toward their goal through phones, maps and machines.', u: ['Yasuho Hirose']}
      ]
    }
  ],
  'cursed-energy': [
    {
      title: 'More cursed techniques',
      items: [
        {n: 'Hollow Purple', d: 'Limitless at its peak: pushing and pulling forces collide into a blast that erases everything in its path.', u: ['Satoru Gojo']},
        {n: 'Shrine (Dismantle & Cleave)', d: 'Invisible slashes. Dismantle cuts at range, while Cleave adjusts itself to slice through a target in one hit.', u: ['Ryomen Sukuna']},
        {n: 'Blood Manipulation', d: 'A Kamo clan technique that hardens, shapes and fires its user\'s own blood.', u: ['Choso', 'Noritoshi Kamo']},
        {n: 'Projection Sorcery', d: 'Splits each second into 24 frames; its user moves at extreme speed by following pre-planned movements.', u: ['Naoya Zenin', 'Naobito Zenin']},
        {n: 'Construction', d: 'Creates real objects, like bullets, from cursed energy at a heavy cost to the user.', u: ['Mai Zenin']},
        {n: 'Copy', d: 'Lets its user copy other sorcerers\' cursed techniques.', u: ['Yuta Okkotsu']},
        {n: 'Cursed Spirit Manipulation', d: 'Absorbs defeated curses and calls them out to fight as an army.', u: ['Suguru Geto']},
        {n: 'Puppet Manipulation', d: 'Controls puppets with cursed energy from far away.', u: ['Kokichi Muta']},
        {n: 'Black Flash', d: 'Cursed energy hits within a millionth of a second of a punch, making it far stronger and putting the user "in the zone".', u: ['Yuji Itadori', 'Kento Nanami']},
        {n: 'Reverse Cursed Technique', d: 'Turns cursed energy positive to heal wounds — a rare skill only a few can manage.', u: ['Shoko Ieiri', 'Satoru Gojo', 'Yuta Okkotsu']},
        {n: 'Heavenly Restriction', d: 'An unchosen trade-off at birth: giving up cursed energy (or a healthy body) for something else in return.', u: ['Toji Fushiguro', 'Maki Zenin', 'Kokichi Muta']}
      ]
    },
    {
      title: 'Domain Expansions',
      items: [
        {n: 'Self-Embodiment of Perfection', d: 'Lets its user touch the souls of everyone inside and reshape them at will.', u: ['Mahito']},
        {n: 'Horizon of the Captivating Skandha', d: 'A tropical beach where endless shikigami fish swarm the target.', u: ['Dagon']},
        {n: 'Idle Death Gamble', d: 'A pachinko-style game: hit the jackpot and its user gets near-endless cursed energy and automatic healing for a while.', u: ['Kinji Hakari']},
        {n: 'Deadly Sentencing', d: 'A courtroom where the target is put on trial. A guilty verdict can take away their technique.', u: ['Hiromi Higuruma']},
        {n: 'Authentic Mutual Love', d: 'A domain filled with swords, each holding one of its user\'s copied techniques.', u: ['Yuta Okkotsu'], s: true}
      ]
    },
    {
      title: 'Cursed tools',
      items: [
        {n: 'Inverted Spear of Heaven', d: 'A short blade that cancels any cursed technique it touches.', u: ['Toji Fushiguro']},
        {n: 'Playful Cloud', d: 'A three-part staff with no technique of its own; its power depends on the strength of whoever swings it.', u: ['Toji Fushiguro', 'Maki Zenin']},
        {n: 'Split Soul Katana', d: 'A sword that cuts the soul directly, ignoring how tough the body is.', u: ['Toji Fushiguro', 'Maki Zenin']},
        {n: 'Slaughter Demon', d: 'A cursed knife given to Yuji to use against curses.', u: ['Yuji Itadori']},
        {n: 'Sukuna\'s fingers', d: 'Twenty special grade cursed objects, each holding part of the King of Curses\' power.', u: ['Ryomen Sukuna', 'Yuji Itadori']}
      ]
    },
    {
      title: 'Special grade curses',
      items: [
        {n: 'Rika', d: 'A huge cursed spirit bound to Yuta after a childhood promise, with almost limitless cursed energy.', u: ['Rika Orimoto', 'Yuta Okkotsu']},
        {n: 'Jogo', d: 'A volcano-headed curse born from the fear of the earth, with crushing fire attacks.', u: ['Jogo']},
        {n: 'Hanami', d: 'A curse born from the fear of forests and nature, fighting with roots, flowers and wood.', u: ['Hanami']},
        {n: 'Dagon', d: 'A curse born from the fear of the sea, controlling water and sea creatures.', u: ['Dagon']},
        {n: 'Mahito', d: 'A curse born from humans\' hatred of each other, able to reshape souls with a touch.', u: ['Mahito']}
      ]
    }
  ],
  nen: [
    {
      title: 'Famous Hatsu',
      items: [
        {n: 'Jajanken', d: 'Rock-paper-scissors as attacks: Rock is a huge punch, Paper fires aura, and Scissors makes an aura blade.', u: ['Gon Freecss']},
        {n: 'Godspeed', d: 'Turns electric aura into reflexes and speed — either auto-dodging or moving at lightning speed.', u: ['Killua Zoldyck']},
        {n: 'Chain Jail', d: 'A chain that binds and blocks Nen — but its user swore to use it only on the Phantom Troupe, or die.', u: ['Kurapika']},
        {n: 'Holy Chain', d: 'A chain on the thumb that heals wounds.', u: ['Kurapika']},
        {n: 'Judgment Chain', d: 'Wraps around the heart and kills the target if they break a rule its user sets.', u: ['Kurapika']},
        {n: 'Bungee Gum', d: 'Aura with the traits of both rubber and gum: it sticks to anything and stretches back.', u: ['Hisoka Morow']},
        {n: 'Texture Surprise', d: 'Copies the look and texture of anything onto a flat surface — great for disguises and tricks.', u: ['Hisoka Morow']},
        {n: 'Skill Hunter', d: 'Steals other users\' abilities into a book and uses them, under strict conditions.', u: ['Chrollo Lucilfer']},
        {n: 'Doctor Blythe', d: 'A surgeon puppet that can repair almost any injury, while its user stays tied to it.', u: ['Neferpitou']},
        {n: 'Terpsichora', d: 'A puppet that controls its own user\'s body like a marionette for explosive bursts of speed and power.', u: ['Neferpitou']},
        {n: '100-Type Guanyin Bodhisattva', d: 'A giant goddess of aura whose hands strike faster than the eye can follow.', u: ['Isaac Netero']},
        {n: 'Zero Hand', d: 'The goddess\'s final move: every bit of aura its user has, released as one blast of light.', u: ['Isaac Netero'], s: true},
        {n: 'Big Bang Impact', d: 'A single punch packed with so much aura it leaves a crater like a small missile.', u: ['Uvogin']},
        {n: 'Double Machine Gun', d: 'Fires aura bullets from all ten fingertips, which its user cut off to make the attack stronger.', u: ['Franklin Bordeau']},
        {n: 'Black Voice', d: 'Stabs an antenna into someone and controls them through a phone.', u: ['Shalnark']},
        {n: 'Gallery Fake', d: 'Makes perfect copies of objects, which vanish after a set time.', u: ['Kortopi']},
        {n: 'Memory Bomb', d: 'Loads memories into aura bullets and fires them into others\' heads.', u: ['Pakunoda'], s: true},
        {n: 'Crazy Slots', d: 'A slot machine that picks a random weapon, and he must use whatever it gives him.', u: ['Kite']},
        {n: 'Magical Esthetician', d: 'A helper made of aura that gives massages and helps the body recover from fatigue.', u: ['Biscuit Krueger']},
        {n: 'Deep Purple', d: 'Turns pipe smoke into soldiers that fight or trap enemies.', u: ['Morel Mackernasey']},
        {n: 'Hide and Seek', d: 'Opens portals into a private room so its user can move people and things quickly.', u: ['Knov']},
        {n: 'A Hundred-Day Loan (Hakoware)', d: 'Turns hits into a debt with interest; if the target can\'t pay, their Nen is cut off.', u: ['Knuckle Bine']}
      ]
    },
    {
      title: 'Advanced Nen techniques',
      items: [
        {n: 'Gyo', d: 'Moves aura into the eyes to see hidden aura and tricks.', u: ['Gon Freecss', 'Killua Zoldyck']},
        {n: 'Shu', d: 'Extends aura into an object to make it stronger.'},
        {n: 'En', d: 'Spreads aura in a circle to sense everything inside it.', u: ['Neferpitou']},
        {n: 'In', d: 'Hides aura so even other Nen users can\'t see an ability coming.'},
        {n: 'Ken', d: 'Keeps a strong layer of aura all around the body for defense.'},
        {n: 'Ko', d: 'Puts all aura into one spot — devastating, but leaves the rest of the body bare.', u: ['Gon Freecss']},
        {n: 'Ryu', d: 'Shifts aura between body parts mid-fight to attack or defend where it matters.'}
      ]
    }
  ],
  'devil-fruits': [
    {
      title: 'Famous Paramecia',
      items: [
        {n: 'Gomu Gomu no Mi (Gum-Gum Fruit)', d: 'Turns the body into rubber that stretches, bounces and shrugs off blunt hits.', u: ['Monkey D. Luffy']},
        {n: 'Bara Bara no Mi (Chop-Chop Fruit)', d: 'Splits the body into floating pieces, so blades can\'t cut it.', u: ['Buggy']},
        {n: 'Ope Ope no Mi (Op-Op Fruit)', d: 'Creates a "Room" where its user can cut, swap and rearrange anything like a surgeon.', u: ['Trafalgar Law']},
        {n: 'Hana Hana no Mi (Flower-Flower Fruit)', d: 'Sprouts copies of body parts, like arms, on any surface nearby.', u: ['Nico Robin']},
        {n: 'Mero Mero no Mi (Love-Love Fruit)', d: 'Turns anyone who feels lust for its user into stone.', u: ['Boa Hancock']},
        {n: 'Gura Gura no Mi (Tremor-Tremor Fruit)', d: 'Makes quakes in the air and the ground — said to be able to destroy the world.', u: ['Edward Newgate']},
        {n: 'Ito Ito no Mi (String-String Fruit)', d: 'Makes strong strings for cutting, puppeting people and even making a giant cage.', u: ['Donquixote Doflamingo']},
        {n: 'Soru Soru no Mi (Soul-Soul Fruit)', d: 'Takes life span from people and puts souls into objects to make them come alive.', u: ['Charlotte Linlin']},
        {n: 'Mochi Mochi no Mi (Mochi-Mochi Fruit)', d: 'Makes and becomes sticky mochi — a special Paramecia that works almost like a Logia.', u: ['Charlotte Katakuri']},
        {n: 'Nikyu Nikyu no Mi (Paw-Paw Fruit)', d: 'Paw pads that push away anything, even pain or a person across the world.', u: ['Bartholomew Kuma']},
        {n: 'Yomi Yomi no Mi (Revive-Revive Fruit)', d: 'Brought its user back to life once after death.', u: ['Brook']},
        {n: 'Hobi Hobi no Mi (Hobby-Hobby Fruit)', d: 'Turns people into toys, and everyone forgets they existed.', u: ['Sugar']},
        {n: 'Kage Kage no Mi (Shadow-Shadow Fruit)', d: 'Steals shadows and puts them into corpses to make zombies.', u: ['Gecko Moria']},
        {n: 'Doru Doru no Mi (Wax-Wax Fruit)', d: 'Makes wax hard as steel for weapons and traps.', u: ['Galdino']},
        {n: 'Jiki Jiki no Mi (Magnet-Magnet Fruit)', d: 'Uses magnetism to pull metal into a giant body or weapons.', u: ['Eustass Kid']},
        {n: 'Bari Bari no Mi (Barrier-Barrier Fruit)', d: 'Makes barriers that block almost anything.', u: ['Bartolomeo']}
      ]
    },
    {
      title: 'Famous Zoan',
      items: [
        {n: 'Hito Hito no Mi (Human-Human Fruit)', d: 'Turned a reindeer into a human-reindeer hybrid with the ability to switch forms.', u: ['Tony Tony Chopper']},
        {n: 'Neko Neko no Mi, Model: Leopard', d: 'Turns its user into a leopard or a deadly leopard-human hybrid.', u: ['Rob Lucci']},
        {n: 'Tori Tori no Mi, Model: Phoenix', d: 'A Mythical Zoan: a blue-flamed phoenix with flames that heal.', u: ['Marco']},
        {n: 'Uo Uo no Mi, Model: Seiryu', d: 'A Mythical Zoan that turns its user into a huge Eastern dragon that breathes fire.', u: ['Kaido']},
        {n: 'Hito Hito no Mi, Model: Daibutsu', d: 'A Mythical Zoan that turns its user into a giant golden Buddha that fires shockwaves.', u: ['Sengoku']},
        {n: 'Hebi Hebi no Mi, Model: Yamata no Orochi', d: 'A Mythical Zoan that turns its user into an eight-headed serpent.', u: ['Kurozumi Orochi']},
        {n: 'Ryu Ryu no Mi, Model: Allosaurus', d: 'An Ancient Zoan that turns its user into a powerful dinosaur.', u: ['X Drake']},
        {n: 'Ryu Ryu no Mi, Model: Pteranodon', d: 'An Ancient Zoan that gives its user the wings of a pteranodon.', u: ['King']}
      ]
    },
    {
      title: 'Famous Logia',
      items: [
        {n: 'Mera Mera no Mi (Flame-Flame Fruit)', d: 'Turns the body into fire, capable of huge blasts.', u: ['Portgas D. Ace']},
        {n: 'Hie Hie no Mi (Ice-Ice Fruit)', d: 'Turns the body into ice that can freeze the sea itself.', u: ['Kuzan']},
        {n: 'Magu Magu no Mi (Magma-Magma Fruit)', d: 'Turns the body into magma, one of the most destructive Logia.', u: ['Sakazuki']},
        {n: 'Pika Pika no Mi (Glint-Glint Fruit)', d: 'Turns the body into light, moving at its speed and firing laser beams.', u: ['Borsalino']},
        {n: 'Goro Goro no Mi (Rumble-Rumble Fruit)', d: 'Turns the body into lightning, with huge electrical attacks.', u: ['Enel']},
        {n: 'Suna Suna no Mi (Sand-Sand Fruit)', d: 'Turns the body into sand and dries up anything its user touches.', u: ['Crocodile']},
        {n: 'Moku Moku no Mi (Smoke-Smoke Fruit)', d: 'Turns the body into smoke that can capture enemies.', u: ['Smoker']},
        {n: 'Yami Yami no Mi (Dark-Dark Fruit)', d: 'Controls darkness that pulls in everything, and its user can cancel other fruit powers by touch.', u: ['Marshall D. Teach']},
        {n: 'Gasu Gasu no Mi (Gas-Gas Fruit)', d: 'Turns the body into gas, which can be toxic or remove oxygen from the air.', u: ['Caesar Clown']},
        {n: 'Yuki Yuki no Mi (Snow-Snow Fruit)', d: 'Turns the body into snow for blizzards and freezing attacks.', u: ['Monet']}
      ]
    }
  ],
  quirks: [
    {
      title: 'Class 1-A Quirks',
      items: [
        {n: 'Explosion', d: 'Sweats a nitroglycerin-like liquid from the palms and sets it off at will. The hotter and sweatier he gets, the bigger the blasts.', u: ['Katsuki Bakugou']},
        {n: 'Zero Gravity', d: 'Anything touched with all five fingertip pads stops being affected by gravity. Lifting too much makes her sick.', u: ['Ochako Uraraka']},
        {n: 'Hardening', d: 'Turns his skin rock-hard and jagged, both for blocking hits and for sharper punches.', u: ['Eijirou Kirishima']},
        {n: 'Frog', d: 'Can do anything a frog can: huge jumps, sticking to walls, and a long, strong tongue.', u: ['Tsuyu Asui']},
        {n: 'Engine', d: 'Engines in his calves give him explosive running speed.', u: ['Tenya Iida']},
        {n: 'Creation', d: 'Makes any non-living object out of her body fat — as long as she knows its molecular makeup.', u: ['Momo Yaoyorozu']},
        {n: 'Electrification', d: 'Wraps his body in electricity and lets it out. Using too much short-circuits his brain for a while.', u: ['Denki Kaminari']},
        {n: 'Dark Shadow', d: 'A living shadow creature that fights for him. It grows stronger, and harder to control, in the dark.', u: ['Fumikage Tokoyami']},
        {n: 'Tape', d: 'Shoots strong sticky tape from his elbows for swinging and tying people up.', u: ['Hanta Sero']},
        {n: 'Invisibility', d: 'Her body is permanently invisible — handy for sneaking, awkward for everything else.', u: ['Tooru Hagakure']},
        {n: 'Acid', d: 'Produces acid from her skin and can control how strong and sticky it is.', u: ['Mina Ashido']},
        {n: 'Navel Laser', d: 'Fires a sparkling laser from his belly button. Holding it too long gives him a stomachache.', u: ['Yuuga Aoyama']},
        {n: 'Earphone Jack', d: 'Plugs from her earlobes pick up faint sounds or blast her heartbeat as shockwaves.', u: ['Kyouka Jirou']},
        {n: 'Tail', d: 'A thick, strong tail used as a third limb in martial arts.', u: ['Mashirao Ojiro']},
        {n: 'Pop Off', d: 'Sticky balls pulled from his head; they stick to everything except him.', u: ['Minoru Mineta']},
        {n: 'Dupli-Arms', d: 'Grows copies of body parts — eyes, ears, mouths — from the webbing on his extra arms.', u: ['Mezou Shouji']},
        {n: 'Anivoice', d: 'Can talk to animals and ask them for help.', u: ['Kouji Kouda']},
        {n: 'Sugar Rush', d: 'Eating sugar boosts his strength for a few minutes, but dulls his thinking afterward.', u: ['Rikidou Satou']}
      ]
    },
    {
      title: 'Other Students & Allies',
      items: [
        {n: 'Rewind', d: 'Turns a living body back in time, undoing injuries or more. Very hard to control.', u: ['Eri']},
        {n: 'Permeation', d: 'Lets him pass through anything, including the ground. Takes huge skill, since he can\'t see or hear while phasing.', u: ['Mirio Togata']},
        {n: 'Manifest', d: 'Takes on traits of whatever he has recently eaten — clam shells, octopus tentacles, chicken claws.', u: ['Tamaki Amajiki']},
        {n: 'Wave Motion', d: 'Turns her stamina into powerful spiraling shockwaves.', u: ['Nejire Hadou']},
        {n: 'Brainwashing', d: 'Anyone who answers him out loud falls under his control.', u: ['Hitoshi Shinsou']},
        {n: 'Big Fist', d: 'Makes her hands giant for heavy punches and grabs.', u: ['Itsuka Kendou']},
        {n: 'Copy', d: 'Touching someone lets him borrow their Quirk for a short time.', u: ['Neito Monoma']}
      ]
    },
    {
      title: 'Pro Hero Quirks',
      items: [
        {n: 'Erasure', d: 'Shuts off the Quirk of anyone he looks at. It ends the moment he blinks.', u: ['Shouta Aizawa']},
        {n: 'Fierce Wings', d: 'Big red wings whose feathers he can move one by one, as blades or to carry people.', u: ['Keigo Takami']},
        {n: 'Rabbit', d: 'Everything a rabbit can do, scaled up — huge leaps and devastating kicks.', u: ['Rumi Usagiyama']},
        {n: 'Fiber Master', d: 'Controls fibers like cloth, snaring and restraining many people at once.', u: ['Tsunagu Hakamata']},
        {n: 'Jet', d: 'Blasts air from holes in his feet to zip around at high speed.', u: ['Sorahiko Torino']},
        {n: 'Voice', d: 'An extremely loud voice that works as a sonic weapon.', u: ['Hizashi Yamada']},
        {n: 'Somnambulist', d: 'A scent from her skin puts people to sleep.', u: ['Nemuri Kayama']},
        {n: 'Cement', d: 'Shapes concrete by touch, raising walls and pillars in seconds.', u: ['Ken Ishiyama']},
        {n: 'Heal', d: 'Speeds up healing with a kiss — but uses the patient\'s own stamina.', u: ['Chiyo Shuzenji']},
        {n: 'Foresight', d: 'After touching someone, he can see their future for a set time.', u: ['Mirai Sasaki']},
        {n: 'Gigantification', d: 'Grows to giant size.', u: ['Yuu Takeyama']},
        {n: 'Fat Absorption', d: 'His soft body sinks and traps attacks, then can turn the stored fat into strength.', u: ['Taishirou Toyomitsu']},
        {n: 'Dragon', d: 'Transforms into a large, tough dragon.', u: ['Ryuuko Tatsuma']},
        {n: 'New Order', d: 'Sets new rules for anything she touches. The most powerful hero in America.', u: ['Cathleen Bate'], s: true}
      ]
    },
    {
      title: 'Villain Quirks',
      items: [
        {n: 'Decay', d: 'Anything he touches with all five fingers crumbles to dust.', u: ['Tomura Shigaraki']},
        {n: 'Cremation', d: 'Shoots intensely hot blue flames — so hot they burn his own body.', u: ['Dabi']},
        {n: 'Transform', d: 'Drinking someone\'s blood lets her take on their appearance.', u: ['Himiko Toga']},
        {n: 'Warp Gate', d: 'A body of dark mist that opens portals.', u: ['Kurogiri']},
        {n: 'Bloodcurdle', d: 'Licking someone\'s blood paralyzes them for a time.', u: ['Chizome Akaguro']},
        {n: 'Double', d: 'Creates copies of people (or himself) that act on their own but break after enough damage.', u: ['Jin Bubaigawara']},
        {n: 'Compress', d: 'Shrinks people and objects into small marbles and releases them with a snap.', u: ['Atsuhiro Sako']},
        {n: 'Overhaul', d: 'Takes apart and rebuilds anything he touches — people included.', u: ['Kai Chisaki']},
        {n: 'Stress', d: 'The more stress he feels, the bigger and stronger he gets.', u: ['Rikiya Yotsubashi']}
      ]
    }
  ],
  chakra: [
    {
      title: 'Famous jutsu',
      items: [
        {n: 'Rasengan', d: 'A spinning ball of pure chakra held in the palm. Needs no hand signs, just perfect chakra control.', u: ['Naruto Uzumaki', 'Minato Namikaze', 'Jiraiya']},
        {n: 'Rasenshuriken', d: 'A Rasengan mixed with Wind chakra that shreds at the cellular level — dangerous for its user too.', u: ['Naruto Uzumaki']},
        {n: 'Chidori', d: 'Lightning chakra gathered in one hand for a piercing thrust. Sounds like a thousand chirping birds.', u: ['Kakashi Hatake', 'Sasuke Uchiha']},
        {n: 'Lightning Blade', d: 'Kakashi\'s refined Chidori, said to have once cut a lightning bolt.', u: ['Kakashi Hatake']},
        {n: 'Kirin', d: 'Guides a real lightning strike, shaped like a dragon, from a storm cloud.', u: ['Sasuke Uchiha']},
        {n: 'Shadow Clone Jutsu', d: 'Makes solid copies of yourself. Whatever a clone learns comes back to you when it vanishes.', u: ['Naruto Uzumaki']},
        {n: 'Sexy Jutsu', d: 'A joke transformation that stuns opponents. Somehow works on the Third Hokage.', u: ['Naruto Uzumaki']},
        {n: 'Fireball Jutsu', d: 'A huge ball of fire breathed from the mouth — a rite of passage for the Uchiha.', u: ['Sasuke Uchiha', 'Itachi Uchiha']},
        {n: 'Shadow Possession Jutsu', d: 'Stretches his shadow to link with an enemy\'s, forcing them to copy his moves.', u: ['Shikamaru Nara']},
        {n: 'Mind Transfer Jutsu', d: 'Sends her mind into someone else\'s body, leaving her own body helpless.', u: ['Ino Yamanaka']},
        {n: 'Gentle Fist', d: 'The Hyūga fighting style: palm strikes that hit chakra points to shut down the body from inside.', u: ['Hinata Hyuuga', 'Neji Hyuuga']},
        {n: 'Eight Trigrams Palm Rotation', d: 'Releases chakra from every point while spinning, creating a near-perfect defensive dome.', u: ['Neji Hyuuga']},
        {n: 'Sand Coffin', d: 'Wraps an enemy in sand, then crushes it shut.', u: ['Gaara']},
        {n: 'Summoning Jutsu', d: 'Calls animals bound by contract — toads, slugs, snakes and more.', u: ['Jiraiya', 'Tsunade', 'Orochimaru', 'Naruto Uzumaki']},
        {n: 'Flying Thunder God', d: 'Teleports instantly to a special marking. The secret behind the "Yellow Flash".', u: ['Minato Namikaze', 'Tobirama Senju']},
        {n: 'Reanimation Jutsu', d: 'Brings the dead back as controllable fighters by binding their souls to a sacrifice. A forbidden technique.', u: ['Orochimaru', 'Tobirama Senju']},
        {n: 'Reaper Death Seal', d: 'Summons the Death God to seal away a soul — at the cost of the user\'s life.', u: ['Minato Namikaze', 'Hiruzen Sarutobi'], s: true},
        {n: 'Primary Lotus', d: 'Kick a foe into the air, wrap them up and drive them headfirst into the ground. Needs an opened gate.', u: ['Rock Lee', 'Might Guy']},
        {n: 'Thousand Years of Death', d: 'A "secret" Leaf finger jab to the backside. Exactly as dignified as it sounds.', u: ['Kakashi Hatake']},
        {n: 'Water Prison Jutsu', d: 'Traps someone in a sphere of water as long as the user keeps a hand in it.', u: ['Zabuza Momochi']},
        {n: 'Hidden Mist Jutsu', d: 'Covers the area in thick fog for silent killing.', u: ['Zabuza Momochi']},
        {n: 'Demonic Ice Mirrors', d: 'Surrounds a target with ice mirrors and moves between them at blinding speed.', u: ['Haku']},
        {n: 'Explosive Clay', d: 'Molds clay through mouths in his hands into creatures that explode. "Art is an explosion!"', u: ['Deidara']},
        {n: 'Puppet Technique', d: 'Controls combat puppets with chakra threads, often loaded with hidden blades and poison.', u: ['Sasori', 'Kankurou']},
        {n: 'Amaterasu', d: 'Black flames that burn whatever the user looks at and won\'t go out on their own.', u: ['Itachi Uchiha', 'Sasuke Uchiha']},
        {n: 'Tsukuyomi', d: 'An illusion where days of torment pass in a single instant outside.', u: ['Itachi Uchiha']},
        {n: 'Susanoo', d: 'A giant chakra warrior that surrounds the user as armor and weapon.', u: ['Itachi Uchiha', 'Sasuke Uchiha', 'Madara Uchiha']},
        {n: 'Kamui', d: 'Warps things into a separate dimension, or lets the user phase through attacks.', u: ['Kakashi Hatake', 'Obito Uchiha'], s: true},
        {n: 'Almighty Push', d: 'Pushes everything away with enormous force. Needs a short pause before it can be used again.', u: ['Nagato']},
        {n: 'Planetary Devastation', d: 'Creates a core that pulls in the ground around it, forming a giant sphere of rock.', u: ['Nagato', 'Madara Uchiha'], s: true},
        {n: 'Strength of a Hundred Seal', d: 'Stores chakra for years, then releases it for huge strength and instant healing.', u: ['Tsunade', 'Sakura Haruno'], s: true},
        {n: 'Tailed Beast Bomb', d: 'A ball of compressed chakra fired from a Tailed Beast\'s mouth — enough to level mountains.', u: ['Killer Bee', 'Naruto Uzumaki']},
        {n: 'Infinite Tsukuyomi', d: 'A world-wide illusion that would trap everyone in a dream.', u: ['Madara Uchiha', 'Obito Uchiha'], s: true}
      ]
    },
    {
      title: 'Tailed Beasts',
      items: [
        {n: 'Shukaku (One-Tail)', d: 'A sand tanuki with a wild personality. Its host barely slept for fear of losing control.', u: ['Gaara']},
        {n: 'Matatabi (Two-Tails)', d: 'A giant cat made of blue flames.', u: ['Yugito Nii']},
        {n: 'Isobu (Three-Tails)', d: 'A huge armored turtle that lives in the water.', u: ['Yagura']},
        {n: 'Son Gokū (Four-Tails)', d: 'A proud ape who uses lava.', u: ['Roushi']},
        {n: 'Kokuō (Five-Tails)', d: 'A horse-like beast with a dolphin head that uses boiling steam.', u: ['Han']},
        {n: 'Saiken (Six-Tails)', d: 'A giant slug that spits corrosive bubbles and acid.', u: ['Utakata']},
        {n: 'Chōmei (Seven-Tails)', d: 'A beetle-like beast with wings that can fly.', u: ['Fuu']},
        {n: 'Gyūki (Eight-Tails)', d: 'A bull with octopus tentacles. Gets along famously with its rapping host.', u: ['Killer Bee']},
        {n: 'Kurama (Nine-Tails)', d: 'The strongest Tailed Beast, a giant fox that attacked the Leaf the night Naruto was born.', u: ['Naruto Uzumaki']},
        {n: 'Ten-Tails', d: 'The original beast that all nine came from.', u: ['Obito Uchiha', 'Madara Uchiha'], s: true}
      ]
    }
  ],
  zanpakuto: [
    {
      title: 'More Zanpakutō',
      items: [
        {n: 'Zabimaru', d: 'A segmented blade that stretches like a whip. Its Bankai is a giant snake made of bone.', u: ['Renji Abarai']},
        {n: 'Haineko', d: 'The blade turns to ash that slices whatever it touches.', u: ['Rangiku Matsumoto']},
        {n: 'Suzumebachi', d: 'A stinger on the finger: hit the same spot twice and the target dies. Its Bankai is a huge missile launcher.', u: ['Suì-Fēng']},
        {n: 'Wabisuke', d: 'Each hit doubles the weight of whatever it strikes until the enemy is pinned to the ground.', u: ['Izuru Kira']},
        {n: 'Shinsō', d: 'Extends to great lengths in an instant.', u: ['Gin Ichimaru']},
        {n: 'Tobiume', d: 'Fires balls of exploding fire.', u: ['Momo Hinamori']},
        {n: 'Katen Kyōkotsu', d: 'Twin swords that make children\'s games real: whoever loses the game gets hurt.', u: ['Shunsui Kyouraku']},
        {n: 'Sōgyo no Kotowari', d: 'Twin blades joined by a cord that absorb an enemy\'s attack and send it back.', u: ['Juushirou Ukitake']},
        {n: 'Minazuki', d: 'Becomes a large flying creature that swallows the wounded to heal them.', u: ['Retsu Unohana']},
        {n: 'Ashisogi Jizō', d: 'Paralyzes whatever it cuts. Its Bankai is a giant creature that breathes poison.', u: ['Mayuri Kurotsuchi']},
        {n: 'Suzumushi', d: 'Its Bankai traps the enemy in a dome with no sight, sound, smell or spiritual sense.', u: ['Kaname Tousen']},
        {n: 'Tenken', d: 'Summons giant armored body parts that copy the swing of the sword. Its Bankai is a towering armored warrior.', u: ['Sajin Komamura']},
        {n: 'Kazeshini', d: 'Two scythes linked by a chain that spin through the air. Its owner admits he fears it.', u: ['Shuuhei Hisagi']},
        {n: 'Hōzukimaru', d: 'A spear that splits into a three-section staff.', u: ['Ikkaku Madarame']},
        {n: 'Fuji Kujaku', d: 'A four-bladed sword. Its true form uses vines that drain an enemy\'s spirit energy.', u: ['Yumichika Ayasegawa']},
        {n: 'Benihime', d: 'Fires crimson energy blasts and creates shields.', u: ['Kisuke Urahara']},
        {n: 'Sakanade', d: 'Turns the senses upside down — left becomes right, up becomes down.', u: ['Shinji Hirako']},
        {n: 'Nejibana', d: 'A trident that spins and strikes with the force of water.', u: ['Kaien Shiba']},
        {n: 'Gegetsuburi', d: 'Becomes a spiked ball on a chain.', u: ['Marechiyo Oomaeda']},
        {n: 'Engetsu', d: 'A fire sword wielded by a former captain who gave up his powers.', u: ['Isshin Kurosaki'], s: true},
        {n: 'Nozarashi', d: 'A giant cleaver whose owner never even knew its name for most of the story.', u: ['Kenpachi Zaraki'], s: true}
      ]
    },
    {
      title: 'Arrancar Resurrección',
      items: [
        {n: 'Los Lobos', d: 'The No. 1 Espada fuses with his other half, gaining spirit-energy pistols and a pack of wolves.', u: ['Coyote Starrk', 'Lilynette Gingerbuck']},
        {n: 'Arrogante', d: 'The No. 2 Espada controls aging itself — anything his power touches rots away with time.', u: ['Barragan Louisenbairn']},
        {n: 'Tiburón', d: 'The No. 3 Espada takes a shark-themed form and commands water.', u: ['Tier Harribel']},
        {n: 'Murciélago', d: 'The No. 4 Espada grows black bat wings and throws spears of green spirit energy.', u: ['Ulquiorra Cifer'], s: true},
        {n: 'Santa Teresa', d: 'The No. 5 Espada grows six arms, each holding a scythe.', u: ['Nnoitra Gilga']},
        {n: 'Pantera', d: 'The No. 6 Espada becomes a panther-like warrior with claws he can fire.', u: ['Grimmjow Jaegerjaquez']},
        {n: 'Brujería', d: 'The No. 7 Espada covers his body in eyes that take control of whatever they mark.', u: ['Zommari Rureaux']},
        {n: 'Fornicarás', d: 'The No. 8 Espada makes voodoo dolls of his enemies and damages their organs from afar.', u: ['Szayelaporro Granz']},
        {n: 'Glotonería', d: 'The No. 9 Espada eats Hollows and takes their powers.', u: ['Aaroniero Arruruerie'], s: true},
        {n: 'Ira', d: 'The No. 10 Espada grows bigger the angrier he gets.', u: ['Yammy Llargo'], s: true},
        {n: 'Gamuza', d: 'Becomes a centaur-like warrior with a huge lance.', u: ['Nelliel Tu Odelschwanck'], s: true}
      ]
    },
    {
      title: 'Combat arts',
      items: [
        {n: 'Getsuga Tenshō', d: 'A crescent wave of spiritual energy launched from the blade.', u: ['Ichigo Kurosaki']},
        {n: 'Kidō', d: 'Soul Reaper spells: numbered Hadō for attacks and Bakudō for binding and defense.', u: ['Rukia Kuchiki', 'Sousuke Aizen']},
        {n: 'Shunpo (Flash Step)', d: 'A high-speed step that looks like teleporting.', u: ['Yoruichi Shihouin', 'Byakuya Kuchiki']},
        {n: 'Cero', d: 'A beam of concentrated spiritual energy fired by Hollows and Arrancar.', u: ['Grimmjow Jaegerjaquez', 'Ulquiorra Cifer']},
        {n: 'Sonído', d: 'The Arrancar version of Flash Step.', u: ['Grimmjow Jaegerjaquez']},
        {n: 'Hierro', d: 'Arrancar skin hardened by spiritual pressure, tough enough to stop blades.', u: ['Nnoitra Gilga']}
      ]
    }
  ],
  breathing: [
    {
      title: 'Blood Demon Arts',
      items: [
        {n: 'Temari Balls', d: 'Throws heavy kemari balls with deadly force. Paired with a partner who can steer them.', u: ['Susamaru']},
        {n: 'Vector Arrows', d: 'Eyes on his palms let him fire arrows that push anything they touch in a set direction.', u: ['Yahaba']},
        {n: 'Tsuzumi Drums', d: 'Each drum on his body spins or shifts the room when he strikes it.', u: ['Kyougai']},
        {n: 'Spider Threads', d: 'Razor-sharp, steel-strong threads that cut and trap. Lower Five of the Twelve Kizuki.', u: ['Rui']},
        {n: 'Sleep and Dreams', d: 'Puts victims to sleep and lets him enter their dreams. Lower One of the Twelve Kizuki.', u: ['Enmu']},
        {n: 'Destructive Death', d: 'Martial-arts shockwaves guided by a snowflake-like compass that senses fighting spirit. Upper Three.', u: ['Akaza']},
        {n: 'Obi Sashes', d: 'Living silk sashes that slice and can store people inside them. Upper Six.', u: ['Daki']},
        {n: 'Blood Sickles', d: 'Poisonous blood shaped into spinning sickles. The other half of Upper Six.', u: ['Gyuutarou'], s: true},
        {n: 'Vase Demon Arts', d: 'Moves between vases and summons fish monsters from them. Upper Five.', u: ['Gyokko']},
        {n: 'Emotion Clones', d: 'Splits into demons that each embody one emotion — anger, joy, sorrow and more. Upper Four.', u: ['Hantengu']},
        {n: 'Cryokinesis', d: 'Freezing blood mist that damages the lungs, plus ice lotuses and ice statues. Upper Two.', u: ['Douma']},
        {n: 'Infinity Castle', d: 'Plays a biwa to rearrange a huge maze-like fortress and move people in and out of it.', u: ['Nakime'], s: true},
        {n: 'Exploding Blood', d: 'Her blood bursts into pink flames that burn demons but not humans.', u: ['Nezuko Kamado']},
        {n: 'Visual Hypnosis & Scents', d: 'Illusions and effects spread through the scent of her blood.', u: ['Tamayo']},
        {n: 'Paper Charms', d: 'Talismans that hide things from sight, or let someone see what\'s hidden.', u: ['Yushirou']},
        {n: 'Demon Thunder', d: 'A thunder-style slash carrying a cracking curse that spreads through the body.', u: ['Kaigaku'], s: true}
      ]
    }
  ],
  grimoires: [
    {
      title: 'Famous magic',
      items: [
        {n: 'Dark Magic', d: 'Darkness that swallows spells. His Dimension Slash cuts through space itself.', u: ['Yami Sukehiro']},
        {n: 'Mirror Magic', d: 'Mirrors that copy himself and bounce beams around — usually to protect his sister.', u: ['Gauche Adlai']},
        {n: 'Plant Magic', d: 'Grows magic plants for healing, shields and finding the way.', u: ['Mimosa Vermillion']},
        {n: 'Transformation Magic', d: 'Changes how people and things look, herself included.', u: ['Grey']},
        {n: 'Mercury Magic', d: 'Silver liquid metal that can fall like rain or harden into spears.', u: ['Nozel Silva']},
        {n: 'Briar Magic', d: 'A thorny mass of vines that grabs and binds enemies.', u: ['Charlotte Roselei']},
        {n: 'Thread Magic', d: 'Threads for clothes, cages and healing. Her Red Thread of Fate rewrites outcomes.', u: ['Vanessa Enoteca']},
        {n: 'Ash Magic', d: 'Lays sneaky traps made of ash.', u: ['Zora Ideale']},
        {n: 'Cotton Magic', d: 'Fluffy cotton for clouds, sheep cooks and soft (but strong) defense.', u: ['Charmy Pappitson']},
        {n: 'Steel Magic', d: 'Creates steel walls, spikes and armor.', u: ['Klaus Lunettes']},
        {n: 'Rending Magic', d: 'Blades on his body that cut through mana itself.', u: ['Jack the Ripper']},
        {n: 'Dream Magic', d: 'Pulls enemies into a dream world where she makes all the rules.', u: ['Dorothy Unsworth']},
        {n: 'Painting Magic', d: 'Paints creatures and attacks into being with a giant brush.', u: ['Rill Boismortier']},
        {n: 'Poison Magic', d: 'Creates and controls poison.', u: ['Gordon Agrippa']},
        {n: 'Recombination Magic', d: 'Rebuilds and moves the rooms of the Black Bulls hideout.', u: ['Henry Legolant']},
        {n: 'Sealing Magic', d: 'Seals wounds, objects and spells — and can unseal them too.', u: ['Secre Swallowtail'], s: true},
        {n: 'Star Magic', d: 'A rare magic tied to his true heritage.', u: ['Yuno'], s: true},
        {n: 'Body Magic', d: 'Total control over his own flesh, regenerating from almost anything.', u: ['Dante Zogratis'], s: true}
      ]
    }
  ],
  'fairy-magic': [
    {
      title: 'Famous magic',
      items: [
        {n: 'White & Shadow Dragon Slayers', d: 'The twin dragons of Sabertooth: light and shadow.', u: ['Sting Eucliffe', 'Rogue Cheney']},
        {n: 'Poison Dragon Slayer', d: 'Poison Dragon Slayer magic, plus he can hear people\'s thoughts.', u: ['Cobra']},
        {n: 'Dragon Force', d: 'The peak state of a Dragon Slayer, close to becoming a dragon.', u: ['Natsu Dragneel', 'Sting Eucliffe']},
        {n: 'Sky God Slayer', d: 'Black wind magic meant to slay gods, with healing too.', u: ['Chelia Blendy']},
        {n: 'Water Magic', d: 'Her whole body can turn into water, so physical attacks pass right through.', u: ['Juvia Lockser']},
        {n: 'Dynamic Ice-Make', d: 'Ice-Make that shapes living creatures instead of objects.', u: ['Lyon Vastia']},
        {n: 'Solid Script', d: 'Writes words in the air that become the thing they spell — "FIRE" makes fire.', u: ['Levy McGarden']},
        {n: 'Card Magic', d: 'Fortune-telling cards used for attacks and tricks.', u: ['Cana Alberona']},
        {n: 'Rune Magic', d: 'Writes magic rules into an area that anyone inside must obey.', u: ['Freed Justine']},
        {n: 'Stone Eyes', d: 'Turns anyone who looks into her eyes to stone.', u: ['Evergreen']},
        {n: 'Seith Magic', d: 'Controls souls and puts them in little wooden dolls.', u: ['Bickslow']},
        {n: 'Beast Soul', d: 'A Take Over that gives him the body of powerful beasts.', u: ['Elfman Strauss']},
        {n: 'Crash', d: 'Breaks anything he touches into pieces — even magic.', u: ['Gildarts Clive']},
        {n: 'Heavenly Body Magic', d: 'Star-powered spells, including meteors that make him super fast.', u: ['Jellal Fernandes']},
        {n: 'Earth Magic', d: 'Controls rock, hardening it into giant pillars and fists.', u: ['Jura Neekis']},
        {n: 'Titan', d: 'Grows his body to enormous size.', u: ['Makarov Dreyar']},
        {n: 'Fairy Law', d: 'A blinding light that only harms people the caster sees as enemies.', u: ['Makarov Dreyar']},
        {n: 'Aera', d: 'Wings that let Exceeds fly and carry others.', u: ['Happy', 'Carla']},
        {n: 'Arc of Time', d: 'Speeds up or rewinds time for objects.', u: ['Ultear Milkovich'], s: true},
        {n: 'Ice Devil Slayer', d: 'Black ice made to destroy demons.', u: ['Gray Fullbuster'], s: true}
      ]
    }
  ],
  'hunter-ranks': [
    {
      title: 'The System',
      items: [
        {n: 'Player', d: 'After the Double Dungeon, Jinwoo becomes the System\'s "Player" and sees game-style windows nobody else can.', u: ['Sung Jinwoo']},
        {n: 'Daily quest', d: 'Push-ups, sit-ups, squats and a long run every single day. Skipping it is not an option.', u: ['Sung Jinwoo']},
        {n: 'Penalty zone', d: 'Fail a quest and you\'re dropped into a desert to survive giant monsters for hours.', u: ['Sung Jinwoo']},
        {n: 'Levels & stats', d: 'Killing monsters gives experience. Stat points go into Strength, Agility, Sense, Vitality and Intelligence.', u: ['Sung Jinwoo']},
        {n: 'Inventory & Shop', d: 'A pocket storage space plus a store selling potions and gear for gold.', u: ['Sung Jinwoo']},
        {n: 'Instant dungeons', d: 'Private dungeons opened with System keys, where Jinwoo can farm experience alone.', u: ['Sung Jinwoo']},
        {n: 'Demon\'s Castle', d: 'A towering instant dungeon of demons whose rewards include potions that could heal his mother.', u: ['Sung Jinwoo']},
        {n: 'Job Change', d: 'A brutal trial that turns Jinwoo from a class-less Player into a Necromancer.', u: ['Sung Jinwoo', 'Igris'], s: true},
        {n: 'Reawakening', d: 'Jinwoo is re-tested and comes out S-rank — something that almost never happens.', u: ['Sung Jinwoo']}
      ]
    },
    {
      title: 'Shadow army & Monarch skills',
      items: [
        {n: 'Shadow Exchange', d: 'Instantly swaps places with any of his shadows, wherever they are.', u: ['Sung Jinwoo']},
        {n: 'Shadow storage', d: 'Shadows sink into his own shadow and travel with him, ready to be summoned.', u: ['Sung Jinwoo']},
        {n: 'Ruler\'s Authority', d: 'An invisible force that grabs, crushes and throws things from a distance.', u: ['Sung Jinwoo']},
        {n: 'Stealth & Bloodlust', d: 'Vanish from sight, or flood the area with killing intent that freezes enemies in fear.', u: ['Sung Jinwoo']},
        {n: 'Igris', d: 'The Blood-Red Commander: a knight Jinwoo had to beat in his Job Change, now his elite swordsman.', u: ['Igris']},
        {n: 'Tank', d: 'A giant ice bear from a Red Gate that serves as a heavy brawler.', u: ['Tank']},
        {n: 'Iron', d: 'A loud, shield-carrying shadow made from an A-rank Hunter.', u: ['Iron'], s: true},
        {n: 'Tusk', d: 'A high orc shaman who becomes a shadow mage with powerful spells.', u: ['Tusk']},
        {n: 'Beru', d: 'The Ant King from Jeju Island — terrifyingly fast, and fanatically loyal once extracted.', u: ['Beru'], s: true},
        {n: 'Kaisel', d: 'A flying wyvern shadow Jinwoo rides into battle.', u: ['Kaisel']},
        {n: 'Bellion', d: 'The Grand Marshal, strongest of the shadows, who served the previous Shadow Monarch.', u: ['Bellion'], s: true}
      ]
    },
    {
      title: 'Gates & dungeons',
      items: [
        {n: 'Gates', d: 'Glowing portals ranked E to S. Kill the boss inside and the Gate closes.', u: []},
        {n: 'Dungeon break', d: 'When a Gate is left uncleared too long, its monsters escape into the real world.', u: []},
        {n: 'Red Gates', d: 'Gates that seal shut once you enter. Nobody can leave until the boss is dead, and time runs differently inside.', u: ['Sung Jinwoo']},
        {n: 'Double Dungeon', d: 'A hidden second dungeon inside an easy D-rank Gate, with a temple of killer statues.', u: ['Sung Jinwoo']},
        {n: 'Jeju Island', d: 'An S-rank dungeon break years ago left the island overrun by giant ants that eat Hunters.', u: ['Beru', 'Cha Hae-In']},
        {n: 'Guilds', d: 'Hunter companies that hire Hunters and buy the rights to raid Gates.', u: ['Baek Yoonho', 'Choi Jong-In', 'Yoo Jinho']}
      ]
    },
    {
      title: 'Monarchs & Rulers',
      items: [
        {n: 'Rulers', d: 'Beings of light who serve the Absolute Being and fight the Monarchs.', u: [], s: true},
        {n: 'Monarchs', d: 'Kings of chaos, each leading an army of monsters. The Gates are part of their war.', u: [], s: true},
        {n: 'Shadow Monarch', d: 'Ashborn, ruler of death, chose Jinwoo as the successor to his power.', u: ['Ashborn', 'Sung Jinwoo'], s: true},
        {n: 'Monarch of White Flames', d: 'The demon king waiting at the top of the Demon\'s Castle.', u: ['Baran'], s: true},
        {n: 'Monarch of Plagues', d: 'The queen of insects behind the ants on Jeju Island.', u: ['Querehsha'], s: true},
        {n: 'Monarch of Destruction', d: 'The King of Dragons and the strongest Monarch.', u: ['Antares'], s: true},
        {n: 'The Architect', d: 'The creator of the System, which was built to make Jinwoo a vessel.', u: ['Architect'], s: true}
      ]
    }
  ],
  mages: [
    {
      title: 'Core techniques',
      items: [
        {n: 'Mana concealment', d: 'Frieren has kept her mana suppressed for over a thousand years, so enemies misjudge her every time.', u: ['Frieren', 'Fern']},
        {n: 'Mana sensing', d: 'Reading an opponent\'s mana to guess their strength — useful, but easy to fool.', u: ['Frieren', 'Fern']},
        {n: 'Fast casting', d: 'Fern\'s true weapon: firing ordinary spells faster and more precisely than opponents can react.', u: ['Fern']},
        {n: 'Flying magic', d: 'Once a demon spell, now used by human mages to fly.', u: ['Frieren', 'Fern']},
        {n: 'Goddess magic', d: 'Priest magic drawn from holy scripture — healing, curse removal and more.', u: ['Heiter', 'Sein']}
      ]
    },
    {
      title: 'Famous & favourite spells',
      items: [
        {n: 'Flower-field spell', d: 'A spell that makes flowers bloom. Flamme loved it, and Frieren keeps it close.', u: ['Flamme', 'Frieren']},
        {n: 'Odd everyday spells', d: 'Frieren collects tiny spells — cleaning rust off statues, finding lost things, making sweets — as eagerly as battle magic.', u: ['Frieren']},
        {n: 'Clone magic', d: 'Creates copies of the caster so convincing that rivals fight a decoy.', u: ['Land']},
        {n: 'Water & ice magic', d: 'A pair of friends who control water and ice, working best together.', u: ['Kanne', 'Lawine']},
        {n: 'Restraint magic', d: 'Binding spells that pin an enemy in place.', u: ['Methode']},
        {n: 'Brute-force spellcasting', d: 'A veteran court mage who wins by stubbornness and, when the mana runs out, his fists.', u: ['Denken']},
        {n: 'Mimic detection', d: 'Frieren\'s spell for spotting mimic chests is 99% reliable — she still opens them.', u: ['Frieren']}
      ]
    },
    {
      title: 'Demons',
      items: [
        {n: 'How demons think', d: 'Demons mimic human speech to trick people, but feel no real empathy.', u: []},
        {n: 'Aura the Guillotine', d: 'One of the Seven Sages of Destruction, leading an army of headless soldiers.', u: ['Aura']},
        {n: 'Blood magic', d: 'A demon who shapes his own blood into blades and spears.', u: ['Lügner']},
        {n: 'Copying magic', d: 'A demon who copies the fighting styles of warriors from their remembered mana.', u: ['Linie']},
        {n: 'Mana threads', d: 'Near-invisible threads that slice through anything.', u: ['Draht']},
        {n: 'Qual the Corruption', d: 'The demon who invented Zoltraak, sealed for 80 years — only to find his spell is now common.', u: ['Qual']},
        {n: 'Macht of the Golden Land', d: 'A Sage of Destruction whose curse turned a whole city to gold.', u: ['Macht'], s: true}
      ]
    },
    {
      title: 'Great mages',
      items: [
        {n: 'Serie', d: 'An ancient elf who knows almost every spell and oversees the Continental Magic Association.', u: ['Serie']},
        {n: 'Flamme', d: 'Frieren\'s teacher, remembered as the founder of human magic. She taught Frieren to hide her mana.', u: ['Flamme']},
        {n: 'Frieren the Slayer', d: 'Demons call her this because she has killed more of them than any other mage.', u: ['Frieren']}
      ]
    }
  ]
}, {
  'hunter-ranks': {
    title: 'Hunter ranks',
    note: 'Gates use the same E to S scale.',
    tiers: [
      {n: 'E-rank', d: 'Barely stronger than a normal person. Jinwoo was called the weakest of them all.', u: ['Sung Jinwoo']},
      {n: 'D-rank', d: 'Low-level raid members.', u: ['Yoo Jinho']},
      {n: 'C-rank & B-rank', d: 'Solid professionals who fill out most raid teams.'},
      {n: 'A-rank', d: 'Elite guild Hunters and Association agents.', u: ['Woo Jinchul']},
      {n: 'S-rank', d: 'A handful per country — celebrities and guild leaders.', u: ['Cha Hae-In', 'Choi Jong-In', 'Baek Yoonho']},
      {n: 'National Level', d: 'Hunters so strong they count as a country\'s strategic weapon.', u: ['Thomas Andre', 'Liu Zhigang']},
      {n: 'Shadow Monarch', d: 'Beyond any human ranking.', u: ['Sung Jinwoo'], s: true}
    ]
  }
});
