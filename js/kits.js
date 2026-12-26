/* ============================================================
   ONE MORE KIT: words and links you may want to edit.
   Photos do NOT go here. They go in the photos folder.
   ============================================================ */

const LINKS = {
  facebook: "https://www.facebook.com/onemorekitplz",
  instagram: "https://www.instagram.com/one_more_kit/", // empty shows "Coming soon"
  youtube: "https://www.youtube.com/@OneMoreKitPlz",
  website: "https://alaminifty.com/",
  fpl: "https://fantasy.premierleague.com",
  email: "itsonemorekit@gmail.com"  // quiz winners and dares are sent here
};
/* Delivers the forms to the email above. The first message ever sent asks you to click "Activate" in your inbox, once. */
const MAILER = "https://formsubmit.co/ajax/";

const COLLECTION_SIZE = "150+";
const GROUPS = [["all", "Everything"], ["premier-league", "Premier League"], ["national-teams", "National teams"], ["european-clubs", "European clubs"], ["other", "The rest"]];
/* Zipped bags shown until real photos arrive, per group */
/* Covers shown before photos arrive. The name on each cover is the club or nation the shirt will belong to. */
/* Shirts shown flat inside their covers. Front photos only, cut out on a transparent background. */
const SHIRTS = {
  "Crystal Palace": { front: "images/shirts/crystal-palace.webp" },
  "Brighton & Hove Albion": { front: "images/shirts/brighton.webp" },
  "Manchester United": { front: "images/shirts/man-utd.webp" },
  "Aston Villa": { front: "images/shirts/aston-villa.webp" },
  "Tottenham Hotspur": { front: "images/shirts/tottenham.webp" },
  "West Ham United": { front: "images/shirts/west-ham.webp" },
  "Leeds United": { front: "images/shirts/leeds.webp" },
  "West Bromwich Albion": { front: "images/shirts/west-brom.webp" },
  "AFC Bournemouth": { front: "images/shirts/bournemouth.webp" },
  "Uruguay": { front: "images/shirts/uruguay.webp" },
  "Argentina": { front: "images/shirts/argentina.webp" },
  "England": { front: "images/shirts/england.webp" },
  "France": { front: "images/shirts/france.webp" },
  "AFC Ajax": { front: "images/shirts/ajax.webp" },
  "FC Porto": { front: "images/shirts/fc-porto.webp" },
  "FC Cosmos": { front: "images/shirts/fc-cosmos.webp" }
};

/* Covers shown before photos arrive. Each cover shows its club or nation crest. */
const EMPTY_BAGS = {
  "premier-league": [
    { name: "Crystal Palace", logo: "images/logos/crystal-palace.webp" },
    { name: "Brighton & Hove Albion", logo: "images/logos/brighton.webp" },
    { name: "Manchester United", logo: "images/logos/man-utd.webp" },
    { name: "West Ham United", logo: "images/logos/west-ham.webp" },
    { name: "Leeds United", logo: "images/logos/leeds.webp" },
    { name: "Aston Villa", logo: "images/logos/aston-villa.webp" },
    { name: "Tottenham Hotspur", logo: "images/logos/tottenham.webp" },
    { name: "West Bromwich Albion", logo: "images/logos/west-brom.webp" },
    { name: "AFC Bournemouth", logo: "images/logos/bournemouth.webp" }
  ],
  "national-teams": [
    { name: "Uruguay", logo: "images/logos/uruguay.webp" },
    { name: "Argentina", logo: "images/logos/argentina.webp" },
    { name: "England", logo: "images/logos/england.webp" },
    { name: "France", logo: "images/logos/france.webp" }
  ],
  "european-clubs": [
    { name: "AFC Ajax", logo: "images/logos/ajax.png" },
    { name: "FC Porto", logo: "images/logos/fc-porto.webp" }
  ],
  "other": [
    { name: "FC Cosmos", logo: "images/logos/fc-cosmos.png" },
    { name: "", logo: "" }
  ]
};


/* DARES. The popped ball picks one. Each finishes "Until United win five in a row, I must..." */
const WINS_NEEDED = 5;
const DARES = [
  "do 100 push-ups and post the video. All of it. Including the bit at 63.",
  "buy zero new kits. Not one. Not even a “technically it was a gift”.",
  "wear a rival’s shirt for a full matchday, outside, with no jacket.",
  "sing Glory Glory Man United before breakfast, on camera, with feeling.",
  "captain a defender in FPL and defend the decision publicly.",
  "explain offside to a stranger using only tea cups and biscuits.",
  "write United a love letter and read it out in a post-match interview voice.",
  "do 20 squats for every goal United concede, and post the leg report."
];

/* THE QUIZ. Every match picks 2 zooms, 2 numbers and 1 VAR check, and avoids repeats. `answer` counts from 0. */
const QUIZ = {
  zoom: [
    { d: { p:"checks", a:"#FFFFFF", b:"#E0202E", t:"#1F3F8F" }, zoom:[3.6,50,58], options:["Croatia","Poland","Austria"], answer:0, fact:"Croatia’s checks come from the national coat of arms. You can spot them from across the street." },
    { d: { p:"halves", a:"#D41F33", b:"#FFFFFF", t:"#FFFFFF" }, zoom:[3.8,50,62], options:["England 1990","Denmark 1986","Peru 1978"], answer:1, fact:"Denmark, 1986 World Cup. Halves with pinstripes running through. Looked daring then, still gets copied now." },
    { d: { p:"band", a:"#FFFFFF", b:"#141414", t:"#141414" }, zoom:[3.4,62,42], options:["Belgium 1984","West Germany 1990","Spain 1994"], answer:1, fact:"West Germany, 1990. A plain white shirt with the flag run across the chest." },
    { d: { p:"sash", a:"#FFFFFF", b:"#D7182A", t:"#D7182A" }, zoom:[4,44,60], options:["Peru","Japan","Denmark"], answer:0, fact:"Peru’s red sash. One diagonal and a plain shirt suddenly has ceremony." },
    { d: { p:"chevrons", a:"#3FBF5B", b:"#F4FFF2", t:"#101512" }, zoom:[3.4,50,64], options:["Ireland 1990","Cameroon 2002","Nigeria 2018"], answer:2, fact:"Nigeria, 2018 World Cup. A nod to their 1994 design that sold out fast." },
    { d: { p:"geo", a:"#FF6A13", b:"#FFC27A", t:"#FFFFFF" }, zoom:[3.2,50,60], options:["Netherlands 1988","Ivory Coast 2006","Blackpool 2010"], answer:0, fact:"Netherlands, Euro 88. If you scrolled past the orange section, that was the answer." },
    { d: { p:"stripes", a:"#FFFFFF", b:"#7CC4F0", t:"#1B1B30" }, zoom:[3.4,50,60], options:["Uruguay","Greece","Argentina"], answer:2, fact:"Argentina. Half of Bangladesh got that in under a second." },
    { d: { p:"hoops", a:"#FFFFFF", b:"#12834A", t:"#12834A" }, zoom:[3.4,50,60], options:["Plymouth","Celtic","Hibernian"], answer:1, fact:"Celtic’s hoops. Hoops, not stripes. Say stripes in Glasgow and see what happens." },
    { d: { p:"stripes", a:"#FFFFFF", b:"#17171C", t:"#17171C" }, zoom:[3.4,50,60], options:["Fulham","Derby County","Newcastle United"], answer:2, fact:"Newcastle United. The only zebra crossing that sings." }
  ],
  number: [
    { d: { p:"plain", a:"#D01020", b:"#D01020", t:"#FFFFFF", ink:"#FFFFFF", num:"7" }, ask:"United’s 7 with the collar up. Who?", options:["Eric Cantona","Paul Scholes","Teddy Sheringham"], answer:0, fact:"Cantona. The collar did half the talking." },
    { d: { p:"stripes", a:"#FFFFFF", b:"#17171C", t:"#17171C", num:"9" }, ask:"Newcastle’s 9, and 260 Premier League goals in total. Who?", options:["Michael Owen","Alan Shearer","Les Ferdinand"], answer:1, fact:"Alan Shearer, one arm up. 260 is still the Premier League number to beat." },
    { d: { p:"sleeves", a:"#D5152A", b:"#FFFFFF", t:"#D5152A", ink:"#FFFFFF", num:"14" }, ask:"Arsenal’s 14 and their record scorer. Who?", options:["Theo Walcott","Dennis Bergkamp","Thierry Henry"], answer:2, fact:"Thierry Henry. Turned a winger’s number into a striker’s dream." },
    { d: { p:"plain", a:"#1450B8", b:"#1450B8", t:"#FFFFFF", ink:"#FFFFFF", num:"25" }, ask:"Chelsea’s little Italian magician in 25. Who?", options:["Gianfranco Zola","Gianluca Vialli","Roberto Di Matteo"], answer:0, fact:"Gianfranco Zola. Made 25 look like a ten." },
    { d: { p:"plain", a:"#C8102E", b:"#C8102E", t:"#C8102E", ink:"#FFD23A", num:"8" }, ask:"Liverpool’s 8, captain in Istanbul. Who?", options:["Jamie Carragher","Steven Gerrard","Xabi Alonso"], answer:1, fact:"Steven Gerrard, 2005. A United fan typed this through gritted teeth." },
    { d: { p:"plain", a:"#FF6A13", b:"#FF6A13", t:"#17171C", ink:"#17171C", num:"14" }, ask:"Dutch orange, 14, and a turn named after him. Who?", options:["Johan Neeskens","Johan Cruyff","Ruud Gullit"], answer:1, fact:"Johan Cruyff. Defenders are still looking the wrong way." }
  ],
  check: [
    { d: { p:"plain", a:"#FFFFFF", b:"#2B63C9", t:"#2B63C9" }, ask:"Brazil played in white before the famous yellow.", options:["True, give it","Made up, no goal"], answer:0, fact:"True. White was dropped after losing the 1950 World Cup decider at home." },
    { d: { p:"plain", a:"#1E9E55", b:"#1E9E55", t:"#F2C21B" }, ask:"Cameroon wore sleeveless shirts at the 2002 World Cup.", options:["True, give it","Made up, no goal"], answer:1, fact:"No goal. They wore them at the Africa Cup of Nations that year, then had to add sleeves for the World Cup." },
    { d: { p:"plain", a:"#7A1230", b:"#7A1230", t:"#D9B45B" }, ask:"Arsenal wore redcurrant for their last season at Highbury.", options:["True, give it","Made up, no goal"], answer:0, fact:"True. The 2005/06 home shirt nodded to their first Highbury season." },
    { d: { p:"stripes", a:"#FFFFFF", b:"#17171C", t:"#17171C" }, ask:"Juventus got their stripes from Notts County.", options:["True, give it","Made up, no goal"], answer:0, fact:"True. Shirts were ordered from Nottingham in 1903 and black and white turned up." },
    { d: { p:"plain", a:"#C8102E", b:"#C8102E", t:"#FFFFFF" }, ask:"Liverpool have worn red since their very first match.", options:["True, give it","Made up, no goal"], answer:1, fact:"No goal. They started in blue and white, which must be fun to mention near Goodison." }
  ]
};

/* CARE LABEL */
const CARE = [
  { icon:"wash",  name:"Wash",  title:"Cold, inside out, alone if it’s precious.", text:"30° or lower on a gentle cycle. Turning it inside out protects the print and the crest. Skip fabric softener: it leaves a coating that sportswear hates." },
  { icon:"dry",   name:"Dry",   title:"The dryer is the enemy.", text:"Heat cracks prints and peels sponsors. Hang it in the shade, never in hard sunlight. Dhaka sun can fade a colour faster than relegation fades a fanbase." },
  { icon:"iron",  name:"Iron",  title:"Never touch the nameset.", text:"If you must, go inside out on low heat with a cloth in between. An iron on a printed number is a red card with no appeal." },
  { icon:"store", name:"Store", title:"Dark, dry, room to breathe.", text:"Wide hangers for the ones you wear. Fold heavy or old shirts so the shoulders don’t stretch. In humid weather, drop silica gel packs in the box." },
  { icon:"tag",   name:"Check", title:"Read the inside before the outside.", text:"Look at the wash label, the product code and the stitching behind the crest. Search the code: it should match that exact shirt and season. One wrong clue means ask more questions." },
  { icon:"size",  name:"Size",  title:"An old M is not your M.", text:"Fits change a lot between eras and between player and fan versions. Ask for the armpit to armpit width, then compare it with a shirt you already love." }
];
