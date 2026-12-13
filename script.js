"use strict";

// =====================================================
// ENDER'S GAME ESCAPE ROOM
// Walk with A and D, climb ladders with W and S, and press E to search.
// A note with a riddle tells you which object to search next.
// Each object hides a question. A correct answer reveals one
// letter of the door code and a new note for the next object.
// =====================================================

// This file has three parts:
//   1. THE ROOMS  - the questions, riddles, ladders and door codes
//   2. THE GAME   - the code that makes everything work
//   3. ARTWORK    - the drawings

// =====================================================
// 1. THE ROOMS
// =====================================================
// code:   the door code. It needs one letter per object (5 objects = 5 letters).
//         The first object the player solves reveals letter 1, the second
//         reveals letter 2, and so on, whichever objects those turn out to be.
// riddle: the note that leads the player TO this object.
// ground: the height of the floor the player walks on.
// ladders: each ladder stands at x and climbs to a platform at height "top".
//         The platform runs sideways from "from" to "to".
// art:    which drawing to use (the drawings are at the bottom of this file).
// x, y:   where the centre of the object sits in the scene (800 wide, 450 tall).
// w, h:   the size of the area you can click.
// answer: the position of the correct choice. 0 = first, 1 = second, 2 = third, 3 = fourth.
//
// Every time a room starts, the game shuffles three things: the order the
// objects must be searched in, which question each object asks, and the order
// of the answer choices. So nothing here is tied to the order it is listed in. You only need to keep "answer" correct in this list.
const rooms = [
  {
    name: "Battle School Barracks",
    topic: "Characterization",
    theme: "theme-barracks",
    backdrop: "barracks",
    briefing: "Lights out in ten minutes, Launchie. Search the barracks. Every object hides one letter of the door code.",
    code: "THEHI",
    ground: 330,
    ladders: [
      { x: 350, top: 172, from: 338, to: 520 }
    ],
    door: { art: "door1", label: "Door", x: 726, y: 205, w: 92, h: 192 },
    objects: [
      {
        art: "bunk", label: "Bunk", x: 112, y: 222, w: 164, h: 148,
        riddle: "Here a boy cries where no one can see him, and is a soldier again by morning.",
        q: "After hurting other boys, Ender cries alone and fears he is becoming Peter. This indirect characterization mainly reveals that Ender",
        choices: [
          "grieves for his enemies but feels no fear about himself",
          "is horrified by a capacity for violence he knows is real",
          "feels guilt only when adults might find out what he did",
          "believes the violence was forced on him and is not his fault"
        ],
        answer: 1
      },
      {
        art: "desk", label: "Desk", x: 440, y: 238, w: 128, h: 114,
        riddle: "Through me, a launchie once signed his message as God.",
        q: "Valentine finds she can write the harsh voice of Demosthenes convincingly. What does this most strongly suggest about her?",
        choices: [
          "She has privately come to share the views of Demosthenes",
          "She writes only out of fear and takes no pride in the work",
          "She understands politics far less well than Peter does",
          "She is more like Peter than she is willing to admit"
        ],
        answer: 3
      },
      {
        art: "locker", label: "Locker", x: 610, y: 214, w: 70, h: 164,
        riddle: "I guard what little a launchie owns, and I open for one hand only.",
        q: "Ender keeps kicking Stilson after he is down. His stated reasoning characterizes him as someone who",
        choices: [
          "calculates how to end a threat permanently",
          "wants the watching boys to admire his strength",
          "is overwhelmed by rage and stops thinking clearly",
          "copies the way Peter has always treated him"
        ],
        answer: 0
      },
      {
        art: "flashsuit", label: "Flash suit", x: 262, y: 214, w: 84, h: 152,
        riddle: "Where the enemy's light touches me, I turn to stone.",
        q: "Ender singles out Bean in front of Dragon Army, then recognizes what he is doing. The moment characterizes Ender as",
        choices: [
          "more concerned with discipline than with winning",
          "resentful of a soldier who may turn out to be smarter than he is",
          "a commander repeating methods once used on him",
          "too inexperienced to notice how his soldiers feel"
        ],
        answer: 2
      },
      {
        art: "standings", label: "Standings", x: 440, y: 100, w: 148, h: 92,
        riddle: "Ender's name sat at my top, and it won him more enemies than friends.",
        q: "On the shuttle, Graff praises Ender in front of the launchies. Considering the result, this choice shows Graff to be",
        choices: [
          "a poor judge of how children treat a favorite",
          "testing whether the other boys can control their envy",
          "sincerely proud and eager for others to respect Ender",
          "willing to engineer a child's isolation for a purpose"
        ],
        answer: 3
      }
    ]
  },
  {
    name: "Command School, Eros",
    topic: "Theme",
    theme: "theme-command",
    backdrop: "command",
    briefing: "You are deep inside the asteroid Eros. The simulator is waiting. Find the five letters before Mazer Rackham returns.",
    code: "VEQUE",
    ground: 350,
    ladders: [
      { x: 262, top: 185, from: 104, to: 274 }
    ],
    door: { art: "door2", label: "Door", x: 738, y: 226, w: 92, h: 180 },
    objects: [
      {
        art: "simulator", label: "Simulator", x: 392, y: 300, w: 190, h: 170,
        riddle: "In me, Ender ended a world and believed he had only passed a test.",
        q: "Ender wins the final battle believing it is a test. The twist most directly supports which idea?",
        choices: [
          "Children make better commanders because they feel less fear",
          "Practice in simulations cannot prepare anyone for a real war",
          "Treating war as a game can hide its moral cost from the fighter",
          "Adults deceive children mainly to protect them from fear"
        ],
        answer: 2
      },
      {
        art: "viewport", label: "Viewport", x: 156, y: 112, w: 130, h: 110,
        riddle: "I am the only way to see beyond this rock, and I open onto the dark.",
        q: "Which statement is a theme of the novel, not a topic or a plot detail?",
        choices: [
          "Truly knowing an enemy means coming to love them",
          "Empathy and destruction in a time of war",
          "Ender defeats the Formics at their home world",
          "The cost of war on the children who are trained to fight it"
        ],
        answer: 0
      },
      {
        art: "ansible", label: "Ansible", x: 600, y: 232, w: 110, h: 176,
        riddle: "Light is too slow for this war. I am why a boy here can command a fleet far away.",
        q: "Adults repeatedly deceive Ender for the sake of humanity. The pattern most clearly asks the reader to consider whether",
        choices: [
          "humanity deserved to survive the Formic wars at all",
          "honesty would have made Ender a weaker commander",
          "children can ever fully trust the adults who raise them",
          "a good outcome can excuse the harm done to reach it"
        ],
        answer: 3
      },
      {
        art: "headset", label: "Headset", x: 180, y: 318, w: 84, h: 96,
        riddle: "Through me, Ender led Bean, Alai and Petra without ever seeing their faces.",
        q: "When the teachers stack the rules against Dragon Army, Ender names the teachers as his real enemy. This develops the idea that",
        choices: [
          "rivalry between students matters less than it seems",
          "whoever sets the rules holds power over the players",
          "talent eventually overcomes any unfair obstacle",
          "rules lose their meaning once someone breaks them"
        ],
        answer: 1
      },
      {
        art: "notes", label: "Mazer's notes", x: 540, y: 356, w: 96, h: 84,
        riddle: "The man who won the last war, then waited decades to teach, left his thinking on me.",
        q: "True or False: By ending with Ender as Speaker for the Dead, the novel presents his victory as a simple triumph.",
        choices: [
          "True",
          "False"
        ],
        answer: 1
      }
    ]
  },
  {
    name: "The Giant's Drink",
    topic: "Allusion",
    theme: "theme-giant",
    backdrop: "giant",
    briefing: "You have fallen into the Fantasy Game. The Giant is watching. Choose carefully and collect the five letters.",
    code: "ENFOR",
    ground: 400,
    ladders: [
      { x: 510, top: 256, from: 498, to: 688 }
    ],
    door: { art: "door3", label: "Door", x: 738, y: 300, w: 92, h: 156 },
    objects: [
      {
        art: "goblets", label: "Goblets", x: 400, y: 352, w: 172, h: 104,
        riddle: "Every choice I offer is death. The only way to win is to refuse to choose.",
        q: "The Giant's Drink echoes fairy tales in which a hero must choose correctly to survive. Ender's solution departs from that tradition because he",
        choices: [
          "rejects the choice and attacks the one who offers it",
          "asks for help from characters he met earlier in the game",
          "solves the riddle through patience and careful logic",
          "accepts defeat many times until the rules finally change"
        ],
        answer: 0
      },
      {
        art: "castle", label: "Castle", x: 636, y: 168, w: 144, h: 156,
        riddle: "Beyond the Giant's bones I stand at the End of the World, and few players ever reach my door.",
        q: "Peter's pen name alludes to John Locke, a philosopher tied to reason and government by consent. The allusion is ironic chiefly because Peter",
        choices: [
          "lets Valentine write most of the Locke essays",
          "has never actually read the philosopher's work",
          "seeks power through manipulation, not consent",
          "argues online against the very ideas Locke defended"
        ],
        answer: 2
      },
      {
        art: "snake", label: "Snake", x: 222, y: 386, w: 96, h: 76,
        riddle: "In the tower I looked like a pattern in the rug, until I moved.",
        q: "The historical Demosthenes warned Athens about a rising foreign power. Valentine's persona fits the allusion because her essays",
        choices: [
          "call for an end to the war against the Formics",
          "urge readers to fear a rival bloc on Earth",
          "defend the rights of children taken to Battle School",
          "praise the Hegemony for keeping the nations at peace"
        ],
        answer: 1
      },
      {
        art: "mirror", label: "Mirror", x: 118, y: 300, w: 84, h: 152,
        riddle: "I am honest in a cruel way: I gave a boy his brother's face.",
        q: "Command School is on Eros, named for the Greek god of love. Read alongside the ending, the name most plausibly underscores that",
        choices: [
          "the commanders feel real affection for their students",
          "love, not strategy, is what finally ends the war",
          "Ender's loyalty to Valentine is what drives him to win",
          "Ender understands the enemy most deeply as he destroys it"
        ],
        answer: 3
      },
      {
        art: "well", label: "Well", x: 584, y: 346, w: 100, h: 140,
        riddle: "Drop a question into me and you will wait a long time for the splash.",
        q: "Alai's whispered \"Salaam\" is an Arabic greeting of peace. In context, the allusion matters most because it",
        choices: [
          "marks a private bond in a place built to prevent one",
          "reminds Ender of the family he left behind on Earth",
          "signals that Alai expects to command Ender one day",
          "shows Alai rejecting the war the school is training for"
        ],
        answer: 0
      }
    ]
  },
  {
    name: "The Formic Hive",
    topic: "Foreshadowing",
    theme: "theme-hive",
    backdrop: "hive",
    briefing: "The tunnels are silent. Something left a message here for you. Find the last five letters.",
    code: "GIVES",
    ground: 400,
    ladders: [
      { x: 170, top: 180, from: 158, to: 300 },
      { x: 510, top: 190, from: 498, to: 650 }
    ],
    door: { art: "door4", label: "Door", x: 716, y: 275, w: 104, h: 172 },
    objects: [
      {
        art: "cocoon", label: "Cocoon", x: 400, y: 292, w: 136, h: 160,
        riddle: "I am the last of my kind's future, left where only one boy would know to look.",
        q: "The End of the World landscape in the Fantasy Game foreshadows",
        choices: [
          "the ruin of Earth if the Third Invasion fails",
          "the colony world that Peter chooses for Ender",
          "the battlefield where Ender fights his final exam",
          "a real place the Formics later build from his memories"
        ],
        answer: 3
      },
      {
        art: "worker", label: "Worker", x: 270, y: 300, w: 140, h: 116,
        riddle: "I have hands but no will of my own. When my queen dies, I simply stop.",
        q: "At Command School, Ender dreams of Formics sifting through his memories. Looking back, the dreams foreshadow that",
        choices: [
          "Mazer is secretly shaping what Ender sees in the simulator",
          "the hive queen has been reaching toward his mind",
          "exhaustion is breaking down his ability to command",
          "Ender will come to see himself as no better than Peter"
        ],
        answer: 1
      },
      {
        art: "carving", label: "Wall carving", x: 232, y: 112, w: 128, h: 96,
        riddle: "My makers never spoke and never wrote, yet they left me here to be read.",
        q: "Ender says he beat Stilson so badly in order to win every later fight too. This logic most directly foreshadows",
        choices: [
          "the teachers' plan to isolate him from his friends",
          "his decision to leave Earth and never return",
          "the total destruction of the Formic home world",
          "his refusal to fight Bonzo until he is cornered"
        ],
        answer: 2
      },
      {
        art: "starmap", label: "Star map", x: 590, y: 116, w: 108, h: 108,
        riddle: "I chart the long road between two species, and my red mark is where it ended.",
        q: "Before the \"final exam,\" senior officers crowd the room and watch in strained silence. The detail foreshadows that",
        choices: [
          "the stakes of this battle are real",
          "the simulator has been rigged so that he must lose",
          "Ender's command is about to be handed to Bean",
          "the officers doubt Mazer's methods of training"
        ],
        answer: 0
      },
      {
        art: "armor", label: "Old armor", x: 84, y: 384, w: 124, h: 64,
        riddle: "Humans came into these tunnels once before Ender did. I am what one of them left behind.",
        q: "Chapters open with unnamed adults discussing Ender. As foreshadowing, these exchanges work mainly by",
        choices: [
          "repeating earlier events from a more critical angle",
          "showing that the adults disagree about everything",
          "revealing what the adults intend before Ender learns it",
          "revealing which of Ender's friends will later betray him"
        ],
        answer: 2
      }
    ]
  }
];

// The final escape key is the four door codes joined together.
// THEHI + VEQUE + ENFOR + GIVES = "THE HIVE QUEEN FORGIVES"
const KEY = rooms.map(room => room.code).join("");

// Normal mode: how long a wrong answer locks the room, in seconds.
const LOCKOUT_SECONDS = 30;

// Speedrun mode: how many seconds a wrong answer adds to the clock.
const SPEEDRUN_PENALTY = 30;

// How fast the player walks and climbs, and how close they must stand to search something.
const WALK_SPEED = 230;
const CLIMB_SPEED = 140;
const REACH = 26;
const GRAB = 14;     // how close the player must be to a ladder to grab it
const FEET = 24;     // distance from the middle of the player down to their feet
const START_X = 40;  // where the player starts in each room

// The note shown once every clue in a room has been found.
const DOOR_NOTE = "You have every letter. Now find the way out.";

// =====================================================
// 2. THE GAME
// =====================================================
const game = document.getElementById("game");
let roomIndex = 0;
let found = 0;        // how many clues have been found in the current room
let locked = false;   // true while the player is serving a wrong-answer penalty
let nearId = null;    // the object the player is standing next to, if any
let startedAt = 0;    // when the player pressed Begin (for the timer)
let lockdowns = 0;    // how many wrong answers the player has given
let mode = "normal";  // "normal" or "speedrun"
let penaltyTime = 0;  // extra milliseconds added to the clock in speedrun mode
let deck = [];        // this room's questions, shuffled: deck[0] is asked at the first stop
let trail = [];       // the order the objects must be searched in: trail[0] is the first stop

// Returns a shuffled copy of a list (the Fisher-Yates shuffle).
function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Builds a freshly shuffled set of questions for the current room.
// The same five questions are used, but which object asks which question
// changes every time, and so does the order of the answer choices.
function dealQuestions() {
  const room = rooms[roomIndex];

  const questions = room.objects.map(object => {
    // True/False questions keep their order. Everything else is shuffled.
    if (object.choices.length <= 2) {
      return { q: object.q, choices: object.choices, answer: object.answer };
    }
    const correctText = object.choices[object.answer];
    const choices = shuffle(object.choices);
    return { q: object.q, choices: choices, answer: choices.indexOf(correctText) };
  });

  deck = shuffle(questions);

  // The riddle trail is shuffled too: a random order to visit the objects in.
  trail = shuffle(room.objects.map((object, i) => i));
}

// Which stop on the trail an object is: 0 for the first object to search, 1 for the second...
function stopOf(i) {
  return trail.indexOf(i);
}

// The time on the clock: real time since Begin, plus any speedrun penalties.
function elapsed() {
  return Date.now() - startedAt + penaltyTime;
}

// The best speedrun time is remembered in this browser. Storage can be
// unavailable (for example in private windows), so both functions fail quietly.
function loadBest() {
  try {
    const saved = Number(localStorage.getItem("enders-escape-best"));
    return saved > 0 ? saved : null;
  } catch (error) {
    return null;
  }
}

function saveBest(milliseconds) {
  try {
    localStorage.setItem("enders-escape-best", String(milliseconds));
  } catch (error) {
    // Nothing to do: the game still works without a saved best time.
  }
}

// The player's position in the scene, and the keys being held down.
// level is "ground" or the number of the platform the player is standing on.
// ladder is the number of the ladder being climbed, or null.
const player = { x: START_X, y: 0, facing: 1, level: "ground", ladder: null };
const keys = new Set();
const MOVE_KEYS = ["w", "a", "s", "d", "arrowup", "arrowleft", "arrowdown", "arrowright"];

// The note the player is currently following.
function currentNote() {
  const room = rooms[roomIndex];
  return found < room.objects.length ? room.objects[trail[found]].riddle : DOOR_NOTE;
}

// Turns a number of milliseconds into a clock reading like "04:37".
function formatTime(milliseconds) {
  const total = Math.floor(milliseconds / 1000);
  const minutes = String(Math.floor(total / 60)).padStart(2, "0");
  const seconds = String(total % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

// The first screen the player sees.
function showTitle() {
  document.body.className = "theme-barracks";
  document.querySelector("h1").textContent = "International Fleet Training Program";
  const best = loadBest();

  game.innerHTML = `
    <div class="title-screen">
      <p class="eyebrow">Battle School admission test</p>
      <h2 class="title">Ender's Game<span>Escape Room</span></h2>
      <p class="tagline">Four rooms. Twenty questions. One hidden message.</p>
      <ul class="how">
        <li><kbd>A</kbd> <kbd>D</kbd> <span>Walk</span></li>
        <li><kbd>W</kbd> <kbd>S</kbd> <span>Climb ladders</span></li>
        <li><kbd>E</kbd> <span>Search what you are standing next to</span></li>
      </ul>
      <p class="warning">Follow each note to the right object. Every door stays sealed until all five of its clues are found.</p>
      <div class="modes">
        <button class="mode" id="normal">
          <span class="mode-name">Normal</span>
          <span class="mode-text">Take your time. A wrong answer locks the room for ${LOCKOUT_SECONDS} seconds, then restarts it.</span>
        </button>
        <button class="mode" id="speedrun">
          <span class="mode-name">Speedrun</span>
          <span class="mode-text">Race the clock. No briefings. A wrong answer restarts the room and adds ${SPEEDRUN_PENALTY} seconds.</span>
          <span class="mode-best">${best ? "Best time " + formatTime(best) : "No best time yet"}</span>
        </button>
      </div>
    </div>
  `;

  document.getElementById("normal").onclick = () => startGame("normal");
  document.getElementById("speedrun").onclick = () => startGame("speedrun");
  document.getElementById("normal").focus();
}

// Starts a new game in the chosen mode.
function startGame(chosenMode) {
  mode = chosenMode;
  roomIndex = 0;
  lockdowns = 0;
  penaltyTime = 0;
  startedAt = Date.now();
  startRoom();
}

// Draws the current room: the heading, the scene, the player, and the door code slots.
function renderRoom(showBriefing) {
  const room = rooms[roomIndex];
  document.body.className = room.theme;
  document.querySelector("h1").textContent = "Ender's Game: Escape Room";
  nearId = null;

  const pips = rooms.map((r, i) => {
    const state = i < roomIndex ? "done" : i === roomIndex ? "now" : "";
    return `<span class="pip ${state}"></span>`;
  }).join("");

  const slots = room.code.split("").map((letter, i) => {
    return `<span class="slot ${i < found ? "filled" : ""}">${i < found ? letter : ""}</span>`;
  }).join("");

  const objects = room.objects.map((o, i) => hotspot(i, o, stopOf(i) < found)).join("");
  const door = hotspot("door", room.door, false);

  game.innerHTML = `
    <div class="hud">
      <div>
        <span class="room-no">Room ${roomIndex + 1} of ${rooms.length}</span>
        <h2>${room.name}</h2>
      </div>
      <div class="hud-right">
        <span class="topic">${room.topic}</span>
        <div class="hud-meta">
          ${mode === "speedrun" ? `<span class="badge">Speedrun</span>` : ""}
          <span class="clock" id="clock">${formatTime(elapsed())}</span>
          <div class="pips">${pips}</div>
        </div>
      </div>
    </div>
    <div class="stage">
      <svg id="scene" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
        ${BACKDROP[room.backdrop]}
        ${laddersArt(room)}
        ${objects}
        ${door}
        <g id="player" transform="translate(${player.x.toFixed(1)} ${player.y.toFixed(1)}) scale(${player.facing} 1)">${ART.player}</g>
      </svg>
      <div id="prompt" hidden></div>
      <div id="overlay" hidden><div id="panel"></div></div>
    </div>
    <div class="status">
      <span class="status-label">Door code</span>
      <div class="slots">${slots}</div>
      <span class="status-hint">${found} of ${room.objects.length} clues found</span>
    </div>
    <p class="note"><span class="status-label">Your note</span> ${currentNote()}</p>
    <p class="controls">Walk with <kbd>A</kbd> <kbd>D</kbd> &nbsp; Climb ladders with <kbd>W</kbd> <kbd>S</kbd> &nbsp; Search with <kbd>E</kbd></p>
  `;

  // Clicking still works, but only on the object you are standing next to.
  document.querySelectorAll(".hot").forEach(element => {
    element.addEventListener("click", () => {
      if (element.dataset.id === String(nearId)) {
        interact();
      } else {
        setPrompt("", "Walk closer to search that");
      }
    });
  });

  document.getElementById("overlay").addEventListener("click", event => {
    if (event.target.id === "overlay") closePanel();
  });

  if (showBriefing) {
    showPanel(`
      <p class="eyebrow">${roomIndex > 0 && found === 0 ? "Door unlocked" : "Briefing"} &middot; ${room.topic}</p>
      <h3>${room.name}</h3>
      <p>${room.briefing}</p>
      <p class="riddle">${currentNote()}</p>
      <button class="choice" id="go">Begin search</button>
    `);
    const go = document.getElementById("go");
    go.onclick = closePanel;
    go.focus();
  }
}

// Draws every ladder in the room, with the platform at its top.
function laddersArt(room) {
  return room.ladders.map(ladder => {
    let rungs = "";
    for (let y = ladder.top + 12; y < room.ground; y += 14) {
      rungs += `M${ladder.x - 9} ${y}H${ladder.x + 9}`;
    }
    return `
      <g class="climb">
        <path class="brace" d="M${ladder.from + 14} ${ladder.top + 7}v12M${ladder.to - 14} ${ladder.top + 7}v12"/>
        <rect class="platform" x="${ladder.from}" y="${ladder.top}" width="${ladder.to - ladder.from}" height="7" rx="3"/>
        <path class="rails" d="M${ladder.x - 9} ${ladder.top}V${room.ground}M${ladder.x + 9} ${ladder.top}V${room.ground}"/>
        <path class="rungs" d="${rungs}"/>
      </g>
    `;
  }).join("");
}

// Builds one drawing for the scene.
function hotspot(id, o, done) {
  const tick = done
    ? `<g class="tick" transform="translate(${o.w / 2 - 6} ${-o.h / 2 + 6})"><circle r="11"/><path d="M-5 0l4 4l7 -8"/></g>`
    : "";
  return `
    <g class="hot ${done ? "solved" : ""}" data-id="${id}" transform="translate(${o.x} ${o.y})" aria-label="${o.label}">
      <rect class="hit" x="${-o.w / 2}" y="${-o.h / 2}" width="${o.w}" height="${o.h}" rx="10"/>
      <g class="art">${ART[o.art]}</g>
      ${tick}
      <text class="tag" y="${o.h / 2 + 15}" text-anchor="middle">${o.label}</text>
    </g>
  `;
}

// ---------- Moving around ----------

// True when a pop-up is open or the rooms are finished, so the player should not move.
function panelOpen() {
  const overlay = document.getElementById("overlay");
  return !overlay || !overlay.hidden;
}

document.addEventListener("keydown", event => {
  const key = event.key.toLowerCase();
  if (key === "escape" && document.getElementById("overlay")) closePanel();
  if (panelOpen()) return;
  if (MOVE_KEYS.includes(key)) {
    keys.add(key);
    event.preventDefault();
  } else if (key === "e" || key === " " || key === "enter") {
    event.preventDefault();
    interact();
  }
});

document.addEventListener("keyup", event => keys.delete(event.key.toLowerCase()));
window.addEventListener("blur", () => keys.clear());

// The height the player's centre sits at when standing on the ground or on a platform.
function standingY(level) {
  const room = rooms[roomIndex];
  const surface = level === "ground" ? room.ground : room.ladders[level].top;
  return surface - FEET;
}

// Returns the number of the ladder the player can grab right now, or null.
// From the ground you can grab any ladder. From a platform, only its own ladder.
function ladderInReach() {
  const ladders = rooms[roomIndex].ladders;
  for (let k = 0; k < ladders.length; k++) {
    const close = Math.abs(player.x - ladders[k].x) < GRAB;
    if (close && (player.level === "ground" || player.level === k)) return k;
  }
  return null;
}

// Runs about 60 times a second: moves the player and checks what is nearby.
let lastTime = 0;
function frame(time) {
  const seconds = Math.min((time - lastTime) / 1000, 0.05);
  lastTime = time;

  const figure = document.getElementById("player");
  let moving = false;

  // Keep the clock in the corner up to date.
  const clock = document.getElementById("clock");
  if (clock) {
    const reading = formatTime(elapsed());
    if (clock.textContent !== reading) clock.textContent = reading;
  }

  if (!panelOpen()) {
    const room = rooms[roomIndex];
    const left = keys.has("a") || keys.has("arrowleft");
    const right = keys.has("d") || keys.has("arrowright");
    const up = keys.has("w") || keys.has("arrowup");
    const down = keys.has("s") || keys.has("arrowdown");

    if (player.ladder !== null) {
      // ----- On a ladder: W and S climb, and you step off at either end -----
      const ladder = room.ladders[player.ladder];
      const topY = ladder.top - FEET;
      const bottomY = room.ground - FEET;

      if (up && !down) { player.y -= CLIMB_SPEED * seconds; moving = true; }
      if (down && !up) { player.y += CLIMB_SPEED * seconds; moving = true; }

      if (player.y <= topY) {
        player.y = topY;
        player.level = player.ladder;
        player.ladder = null;
      } else if (player.y >= bottomY) {
        player.y = bottomY;
        player.level = "ground";
        player.ladder = null;
      }
    } else {
      // ----- On the ground or a platform: A and D walk -----
      if (left !== right) {
        player.facing = right ? 1 : -1;
        player.x += player.facing * WALK_SPEED * seconds;
        moving = true;
      }

      // Stay inside the room, or on the platform you are standing on.
      let minX = 16;
      let maxX = 784;
      if (player.level !== "ground") {
        minX = room.ladders[player.level].from + 8;
        maxX = room.ladders[player.level].to - 8;
      }
      player.x = Math.max(minX, Math.min(maxX, player.x));

      // Grab a ladder: W from the ground, S from the platform at its top.
      const k = ladderInReach();
      if (k !== null) {
        if (up && player.level === "ground") {
          player.ladder = k;
          player.x = room.ladders[k].x;
          player.y = room.ground - FEET - 1;
          moving = true;
        } else if (down && player.level === k) {
          player.ladder = k;
          player.x = room.ladders[k].x;
          player.y = room.ladders[k].top - FEET + 1;
          moving = true;
        }
      }
    }

    if (moving && figure) {
      figure.setAttribute("transform", `translate(${player.x.toFixed(1)} ${player.y.toFixed(1)}) scale(${player.facing} 1)`);
      updateNear();
    }
  }

  // These classes switch the walking and climbing animations on and off (see style.css).
  if (figure) {
    const onLadder = player.ladder !== null;
    figure.classList.toggle("walking", moving && !onLadder);
    figure.classList.toggle("climbing", onLadder);
    figure.classList.toggle("paused", onLadder && !moving);
  }
  requestAnimationFrame(frame);
}

// Finds the closest object the player is standing next to and highlights it.
function updateNear() {
  const room = rooms[roomIndex];
  const things = room.objects.map((o, i) => ({ id: i, o: o }));
  things.push({ id: "door", o: room.door });

  let best = null;
  let bestDistance = Infinity;
  if (player.ladder === null) things.forEach(thing => {
    const o = thing.o;
    const inside = Math.abs(player.x - o.x) < o.w / 2 + REACH && Math.abs(player.y - o.y) < o.h / 2 + REACH;
    const distance = Math.abs(player.x - o.x); // sideways distance decides which object is closest
    if (inside && distance < bestDistance) {
      best = thing;
      bestDistance = distance;
    }
  });

  nearId = best ? best.id : null;
  document.querySelectorAll(".hot").forEach(element => {
    element.classList.toggle("near", element.dataset.id === String(nearId));
  });

  // Work out which hint to show at the bottom of the scene.
  if (best) {
    setPrompt("E", `Search the ${best.o.label}`);
  } else if (player.ladder === null && ladderInReach() !== null) {
    if (player.level === "ground") {
      setPrompt("W", "Climb up");
    } else {
      setPrompt("S", "Climb down");
    }
  } else {
    setPrompt("", "");
  }
}

// Shows a hint at the bottom of the scene, such as [E] Search the Bunk.
function setPrompt(key, text) {
  const prompt = document.getElementById("prompt");
  const html = key ? `<kbd>${key}</kbd> ${text}` : text;
  if (prompt.dataset.shown === html) return;
  prompt.dataset.shown = html;
  prompt.innerHTML = html;
  prompt.hidden = html === "";
}

// Runs when the player presses E next to something.
function interact() {
  if (nearId === null) return;
  keys.clear();
  if (nearId === "door") {
    openDoor();
  } else {
    openObject(nearId);
  }
}

// ---------- Pop-up panel ----------

function showPanel(html) {
  document.getElementById("panel").innerHTML =
    `<button id="close" aria-label="Close">&times;</button>` + html;
  document.getElementById("overlay").hidden = false;
  document.getElementById("close").onclick = closePanel;

  // Put the keyboard on the panel's main button, so Enter presses it.
  const main = document.getElementById("go");
  if (main) main.focus();
}

function closePanel() {
  if (locked) return; // the penalty screen cannot be closed
  document.getElementById("overlay").hidden = true;
}

// ---------- Searching objects ----------

function openObject(i) {
  const room = rooms[roomIndex];
  const object = room.objects[i];
  const stop = stopOf(i);

  // Already solved: remind the player of its letter.
  if (stop < found) {
    showPanel(`
      <p class="eyebrow">Already searched</p>
      <h3>${object.label}</h3>
      <div class="big-letter">${room.code[stop]}</div>
      <p>Letter ${stop + 1} of the door code.</p>
    `);
    return;
  }

  // Not the object the note is pointing to.
  if (stop > found) {
    showPanel(`
      <p class="eyebrow">${object.label}</p>
      <h3>Nothing here yet</h3>
      <p>You search but find nothing useful. Read your note again.</p>
      <p class="riddle">${currentNote()}</p>
      <button class="choice" id="go">Keep looking</button>
    `);
    document.getElementById("go").onclick = closePanel;
    return;
  }

  const question = deck[stop];
  showPanel(`
    <p class="eyebrow">${object.label}</p>
    <p class="question">${question.q}</p>
    <div id="choices"></div>
  `);

  question.choices.forEach((text, choice) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.textContent = text;
    button.onclick = () => checkAnswer(i, choice);
    document.getElementById("choices").appendChild(button);
  });
}

// Checks the answer to an object's question.
function checkAnswer(i, choice) {
  const room = rooms[roomIndex];
  const object = room.objects[i];
  const stop = stopOf(i);

  if (choice === deck[stop].answer) {
    found++;
    renderRoom(false);
    updateNear();
    showPanel(`
      <p class="eyebrow">Clue found: letter ${stop + 1}</p>
      <div class="big-letter">${room.code[stop]}</div>
      <p>A new note is tucked inside the ${object.label}:</p>
      <p class="riddle">${currentNote()}</p>
      <button class="choice" id="go">Keep searching</button>
    `);
    const go = document.getElementById("go");
    go.onclick = closePanel;
    go.focus();
  } else {
    startPenalty();
  }
}

// A wrong answer locks the room for LOCKOUT_SECONDS, then restarts it.
function startPenalty() {
  lockdowns++;

  // Speedrun: no waiting. Add time to the clock and restart the room at once.
  if (mode === "speedrun") {
    penaltyTime += SPEEDRUN_PENALTY * 1000;
    startRoom();
    setPrompt("", `Wrong answer: +${SPEEDRUN_PENALTY} seconds. Room restarted.`);
    document.getElementById("clock").classList.add("hit");
    return;
  }

  locked = true;
  let secondsLeft = LOCKOUT_SECONDS;

  showPanel(`
    <p class="eyebrow">Wrong answer</p>
    <h3>Room locked down</h3>
    <div class="big-letter" id="countdown">${secondsLeft}</div>
    <p>All clues in this room are wiped. The room restarts when the timer reaches zero.</p>
  `);
  document.getElementById("close").hidden = true;

  const timer = setInterval(() => {
    secondsLeft--;
    if (secondsLeft > 0) {
      document.getElementById("countdown").textContent = secondsLeft;
    } else {
      clearInterval(timer);
      locked = false;
      startRoom();
    }
  }, 1000);
}

// Starts (or restarts) the current room from the beginning.
function startRoom() {
  found = 0;
  dealQuestions();
  player.level = "ground";
  player.ladder = null;
  player.x = START_X;
  player.y = standingY("ground");
  player.facing = 1;
  keys.clear();
  renderRoom(mode !== "speedrun"); // speedrun skips the briefing
}

// ---------- The door ----------

function openDoor() {
  const room = rooms[roomIndex];

  // The keypad stays sealed until every clue in the room has been found.
  if (found < room.objects.length) {
    showPanel(`
      <p class="eyebrow">Door keypad</p>
      <h3>Sealed</h3>
      <p>The keypad will not switch on until all ${room.objects.length} clues are found. You have ${found}.</p>
      <p class="riddle">${currentNote()}</p>
      <button class="choice" id="go">Keep searching</button>
    `);
    const go = document.getElementById("go");
    go.onclick = closePanel;
    go.focus();
    return;
  }

  showPanel(`
    <p class="eyebrow">Door keypad</p>
    <p class="question">Enter the ${room.code.length}-letter door code.</p>
    <input id="code" maxlength="${room.code.length}" autocomplete="off">
    <button class="choice" id="unlock">Unlock</button>
    <p id="message"></p>
  `);

  const input = document.getElementById("code");
  const tryCode = () => {
    if (input.value.trim().toUpperCase() === room.code) {
      roomIndex++;
      if (roomIndex >= rooms.length) {
        showFinalLock();
      } else {
        startRoom();
      }
    } else {
      document.getElementById("message").textContent = "The door stays locked. Keep searching.";
      shake(input);
    }
  };

  document.getElementById("unlock").onclick = tryCode;
  input.addEventListener("keydown", event => { if (event.key === "Enter") tryCode(); });
  input.focus();
}

// Shakes a text box to show the entry was wrong.
function shake(element) {
  element.classList.remove("shake");
  void element.offsetWidth; // restarts the animation if it is already running
  element.classList.add("shake");
}

// ---------- The final lock ----------

// The last screen: join the four door codes into the hidden message.
function showFinalLock() {
  document.body.className = "theme-final";
  const pieces = rooms.map(room => `<span class="piece">${room.code}</span>`).join("");

  game.innerHTML = `
    <div class="final">
      <p class="eyebrow">Final lock</p>
      <h2>One message, four pieces</h2>
      <div class="pieces">${pieces}</div>
      <p>The four door codes are pieces of one message. Join them in order. What did the Formics leave for Ender?</p>
      <input id="key" placeholder="Type the message" autocomplete="off">
      <button class="choice" id="unlock">Escape</button>
      <p id="message"></p>
    </div>
  `;

  const input = document.getElementById("key");
  const tryKey = () => {
    // Ignore spaces and dashes, so "THE HIVE QUEEN FORGIVES" and "THEHI-VEQUE-ENFOR-GIVES" both work
    const guess = input.value.toUpperCase().replace(/[^A-Z]/g, "");
    if (guess === KEY) {
      showWin();
    } else {
      document.getElementById("message").textContent = "That is not the message. Check your door codes and their order.";
      shake(input);
    }
  };

  document.getElementById("unlock").onclick = tryKey;
  input.addEventListener("keydown", event => { if (event.key === "Enter") tryKey(); });
}

// The win screen, with the player's time and number of lockdowns.
function showWin() {
  const finalTime = elapsed();
  const time = formatTime(finalTime);

  // In speedrun mode, compare against the best time saved in this browser.
  let bestLine = "";
  if (mode === "speedrun") {
    const best = loadBest();
    if (best === null || finalTime < best) {
      saveBest(finalTime);
      bestLine = `<p class="record">New best time</p>`;
    } else {
      bestLine = `<p class="record">Best time ${formatTime(best)}</p>`;
    }
  }

  game.innerHTML = `
    <div class="final">
      <p class="eyebrow">You escaped</p>
      <h2 class="win">The Hive Queen Forgives</h2>
      <p>Ender carries her cocoon to a new world.</p>
      <div class="stats">
        <div><span class="stat">${mode === "speedrun" ? "Speedrun" : "Normal"}</span><span class="stat-label">Mode</span></div>
        <div><span class="stat">${time}</span><span class="stat-label">Time</span></div>
        <div><span class="stat">${lockdowns}</span><span class="stat-label">Wrong answers</span></div>
      </div>
      ${bestLine}
      <button class="choice" id="again">Play again</button>
    </div>
  `;
  document.getElementById("again").onclick = showTitle;
}

// =====================================================
// 3. ARTWORK
// Everything below is the drawings, written as SVG shapes.
// Each object is drawn around its own centre point (0, 0).
// The scene is 800 wide and 450 tall.
// =====================================================

// Makes a field of small stars. The same seed always gives the same stars.
function stars(count, seed, x, y, w, h, color) {
  let out = "";
  let s = seed;
  const next = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < count; i++) {
    const cx = (x + next() * w).toFixed(1);
    const cy = (y + next() * h).toFixed(1);
    const r = (0.4 + next() * 1.1).toFixed(2);
    const o = (0.35 + next() * 0.65).toFixed(2);
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${o}"/>`;
  }
  return out;
}

const BACKDROP = {
  // ---------- Room 1: steel barracks ----------
  barracks: `
    <defs>
      <linearGradient id="b1wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#434b53"/><stop offset="1" stop-color="#262b31"/></linearGradient>
      <linearGradient id="b1floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2226"/><stop offset="1" stop-color="#0c0e10"/></linearGradient>
      <linearGradient id="b1cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dff0ff" stop-opacity=".16"/><stop offset="1" stop-color="#dff0ff" stop-opacity="0"/></linearGradient>
      <pattern id="b1haz" width="24" height="12" patternUnits="userSpaceOnUse" patternTransform="skewX(-35)"><rect width="12" height="12" fill="#f2b134"/><rect x="12" width="12" height="12" fill="#15171a"/></pattern>
    </defs>
    <rect width="800" height="302" fill="url(#b1wall)"/>
    <rect y="302" width="800" height="148" fill="url(#b1floor)"/>
    <path d="M100 0V292M200 0V292M300 0V292M400 0V292M500 0V292M600 0V292M700 0V292" stroke="#1c2126" stroke-width="2"/>
    <path d="M0 60H800M0 250H800" stroke="#2b3138" stroke-width="1"/>
    <g fill="#1c2126"><circle cx="8" cy="68" r="2"/><circle cx="108" cy="68" r="2"/><circle cx="208" cy="68" r="2"/><circle cx="308" cy="68" r="2"/><circle cx="408" cy="68" r="2"/><circle cx="508" cy="68" r="2"/><circle cx="608" cy="68" r="2"/><circle cx="708" cy="68" r="2"/></g>
    <text x="330" y="46" text-anchor="middle" font-size="26" font-weight="700" letter-spacing="12" fill="#2a3037" font-family="Impact, sans-serif">LAUNCH GROUP  DECK 07</text>
    <polygon points="110,22 290,22 360,302 40,302" fill="url(#b1cone)"/>
    <polygon points="330,22 510,22 580,302 260,302" fill="url(#b1cone)"/>
    <polygon points="550,22 730,22 800,302 480,302" fill="url(#b1cone)"/>
    <g fill="#eef6ff"><rect x="110" y="12" width="180" height="9" rx="4"/><rect x="330" y="12" width="180" height="9" rx="4"/><rect x="550" y="12" width="180" height="9" rx="4"/></g>
    <rect y="292" width="800" height="10" fill="url(#b1haz)"/>
    <path d="M0 450L250 302M200 450L330 302M400 450V302M600 450L470 302M800 450L550 302M0 326H800M0 360H800M0 406H800" stroke="#2a3036" stroke-width="1.5" fill="none"/>
  `,

  // ---------- Room 2: Command School on Eros ----------
  command: `
    <defs>
      <linearGradient id="c2floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1433"/><stop offset="1" stop-color="#03060f"/></linearGradient>
      <radialGradient id="c2neb" cx=".7" cy=".4" r=".6"><stop offset="0" stop-color="#3b2a7a" stop-opacity=".55"/><stop offset="1" stop-color="#020512" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="800" height="450" fill="#060b1f"/>
    <path d="M40 34Q400 -14 760 34V214Q400 186 40 214Z" fill="#020512"/>
    <path d="M40 34Q400 -14 760 34V214Q400 186 40 214Z" fill="url(#c2neb)"/>
    ${stars(110, 7, 44, 10, 712, 196, "#ffffff")}
    <path d="M40 34Q400 -14 760 34V214Q400 186 40 214Z" fill="none" stroke="#1f5f95" stroke-width="4"/>
    <path d="M280 14V192M520 14V192" stroke="#1f5f95" stroke-width="3"/>
    <rect y="222" width="800" height="72" fill="#0b1536"/>
    <path d="M0 222H800M0 294H800" stroke="#1f5f95" stroke-width="2"/>
    <g fill="#38bdf8"><rect x="30" y="250" width="26" height="4" rx="2"/><rect x="64" y="250" width="10" height="4" rx="2" opacity=".5"/><rect x="250" y="250" width="26" height="4" rx="2" opacity=".5"/><rect x="284" y="250" width="10" height="4" rx="2"/><rect x="500" y="250" width="26" height="4" rx="2"/><rect x="534" y="250" width="10" height="4" rx="2" opacity=".5"/></g>
    <rect y="294" width="800" height="156" fill="url(#c2floor)"/>
    <path d="M400 294L-200 450M400 294L60 450M400 294L260 450M400 294V450M400 294L540 450M400 294L740 450M400 294L1000 450M0 312H800M0 338H800M0 376H800M0 426H800" stroke="#38bdf8" stroke-width="1" opacity=".22" fill="none"/>
  `,

  // ---------- Room 3: the Fantasy Game ----------
  giant: `
    <defs>
      <linearGradient id="g3sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#150a33"/><stop offset=".55" stop-color="#5b2a6e"/><stop offset=".8" stop-color="#c9624f"/><stop offset="1" stop-color="#f0b45a"/></linearGradient>
      <radialGradient id="g3moon" cx=".4" cy=".4" r=".7"><stop offset="0" stop-color="#fff8dd"/><stop offset="1" stop-color="#e8c97a"/></radialGradient>
    </defs>
    <rect width="800" height="330" fill="url(#g3sky)"/>
    ${stars(70, 21, 0, 0, 800, 170, "#fff6d8")}
    <circle cx="300" cy="78" r="66" fill="#fff1b8" opacity=".12"/>
    <circle cx="300" cy="78" r="40" fill="url(#g3moon)"/>
    <path d="M262 300Q262 196 336 182Q342 118 400 118Q458 118 464 182Q538 196 538 300Z" fill="#1b0d33" opacity=".78"/>
    <ellipse cx="380" cy="156" rx="7" ry="4" fill="#ffd36b" opacity=".85"/><ellipse cx="420" cy="156" rx="7" ry="4" fill="#ffd36b" opacity=".85"/>
    <path d="M0 262Q120 208 260 252T520 240T800 226V330H0Z" fill="#234a3a"/>
    <path d="M0 292Q160 250 330 288T640 270T800 280V450H0Z" fill="#173a2b"/>
    <path d="M0 340Q200 300 400 330T800 322V450H0Z" fill="#0e2a1e"/>
    <path d="M330 450Q380 380 470 340Q540 310 610 262" fill="none" stroke="#e6b85c" stroke-width="10" stroke-linecap="round" opacity=".22"/>
    <g fill="#e6b85c" opacity=".7"><circle cx="70" cy="392" r="1.6"/><circle cx="96" cy="372" r="1.2"/><circle cx="300" cy="410" r="1.6"/><circle cx="500" cy="420" r="1.4"/><circle cx="690" cy="410" r="1.6"/><circle cx="470" cy="386" r="1.2"/></g>
  `,

  // ---------- Room 4: the Formic hive ----------
  hive: `
    <defs>
      <radialGradient id="h4glow" cx=".5" cy=".6" r=".65"><stop offset="0" stop-color="#8a450c"/><stop offset=".55" stop-color="#3b1c07"/><stop offset="1" stop-color="#120803"/></radialGradient>
      <radialGradient id="h4tun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#050201"/><stop offset=".8" stop-color="#0c0502"/><stop offset="1" stop-color="#a85a12" stop-opacity=".5"/></radialGradient>
      <pattern id="h4hex" width="42" height="72.7" patternUnits="userSpaceOnUse"><path d="M21 0L42 12.1V36.4L21 48.5L0 36.4V12.1ZM21 48.5V72.7" fill="none" stroke="#e0902a" stroke-width="1.2"/></pattern>
    </defs>
    <rect width="800" height="450" fill="url(#h4glow)"/>
    <rect width="800" height="450" fill="url(#h4hex)" opacity=".2"/>
    <ellipse cx="400" cy="170" rx="105" ry="120" fill="url(#h4tun)"/>
    <path d="M0 0H800V26L760 70L730 24L690 96L650 20L600 54L560 16L500 40L450 12L390 34L330 10L280 62L240 18L180 88L140 22L90 60L50 20L0 50Z" fill="#150903"/>
    <path d="M0 362Q200 330 400 352T800 344V450H0Z" fill="#1d0f06"/>
    <path d="M0 400Q220 372 420 396T800 384V450H0Z" fill="#130904"/>
    <path d="M30 440Q120 300 60 120M770 440Q700 320 752 130" fill="none" stroke="#ff9a2e" stroke-width="2" opacity=".28"/>
    <g fill="#ffb24a" opacity=".6"><circle cx="330" cy="250" r="1.6"/><circle cx="470" cy="232" r="1.3"/><circle cx="520" cy="300" r="1.6"/><circle cx="286" cy="316" r="1.3"/><circle cx="430" cy="92" r="1.2"/></g>
  `
};

const ART = {
  // ---------- The player ----------
  player: `
    <ellipse class="shadow" cy="25" rx="13" ry="4" fill="#000000" opacity=".45"/>
    <g class="bob">
      <rect class="limb leg-a" x="-8" y="8" width="7" height="16" rx="3" fill="#aab4be"/>
      <rect class="limb leg-b" x="1" y="8" width="7" height="16" rx="3" fill="#aab4be"/>
      <rect class="limb arm-a" x="-14" y="-9" width="6" height="17" rx="3" fill="#c3ccd4"/>
      <rect class="limb arm-b" x="8" y="-9" width="6" height="17" rx="3" fill="#c3ccd4"/>
      <rect x="-9" y="-11" width="18" height="22" rx="6" fill="#e9edf2" stroke="#1a1f24" stroke-width="1.5"/>
      <rect class="accent" x="-9" y="-3" width="18" height="5"/>
      <circle cy="-21" r="10" fill="#e9edf2" stroke="#1a1f24" stroke-width="1.5"/>
      <rect x="-3" y="-26" width="12" height="9" rx="4" fill="#16222d"/>
      <path d="M1 -23H5" stroke="#62d0ff" stroke-width="1.5" stroke-linecap="round"/>
    </g>
  `,

  // ---------- Room 1 ----------
  bunk: `
    <g fill="#59636d"><rect x="-80" y="-72" width="7" height="144"/><rect x="73" y="-72" width="7" height="144"/></g>
    <rect x="-80" y="-36" width="160" height="9" fill="#6a747e"/><rect x="-80" y="42" width="160" height="9" fill="#6a747e"/>
    <rect x="-72" y="-52" width="144" height="16" rx="4" fill="#7d91a5"/><rect x="-72" y="26" width="144" height="16" rx="4" fill="#7d91a5"/>
    <rect x="14" y="-52" width="58" height="16" rx="4" fill="#4d5f72"/><rect x="14" y="26" width="58" height="16" rx="4" fill="#4d5f72"/>
    <rect x="-68" y="-60" width="38" height="11" rx="5" fill="#dfe6ec"/><rect x="-68" y="18" width="38" height="11" rx="5" fill="#dfe6ec"/>
    <path d="M52 -27V42M66 -27V42M52 -8H66M52 10H66M52 28H66" stroke="#8b96a0" stroke-width="3" fill="none"/>
    <rect x="-80" y="68" width="160" height="4" fill="#15181b" opacity=".5"/>
  `,
  flashsuit: `
    <rect x="-40" y="-76" width="80" height="5" rx="2" fill="#6a747e"/><path d="M0 -71V-64" stroke="#9aa5af" stroke-width="3"/>
    <rect x="-37" y="-28" width="13" height="54" rx="6" fill="#98a3ad"/><rect x="24" y="-28" width="13" height="54" rx="6" fill="#98a3ad"/>
    <rect x="-20" y="18" width="17" height="54" rx="6" fill="#98a3ad"/><rect x="3" y="18" width="17" height="54" rx="6" fill="#98a3ad"/>
    <path d="M-23 -32H23L27 24H-27Z" fill="#b7c1ca"/>
    <rect x="-12" y="-20" width="24" height="6" rx="2" fill="#f2b134"/><rect x="-27" y="16" width="54" height="7" fill="#5f6a74"/>
    <circle cx="0" cy="-47" r="19" fill="#cfd7de"/><rect x="-13" y="-54" width="26" height="14" rx="6" fill="#16222d"/><path d="M-8 -50H2" stroke="#62d0ff" stroke-width="2" stroke-linecap="round"/>
  `,
  desk: `
    <rect x="-36" y="-52" width="72" height="46" rx="4" fill="#0d1a24" stroke="#8b96a0" stroke-width="3"/>
    <path d="M-26 -40H10M-26 -30H22M-26 -20H0" stroke="#62d0ff" stroke-width="3" stroke-linecap="round"/>
    <rect x="-5" y="-6" width="10" height="8" fill="#8b96a0"/>
    <rect x="-62" y="2" width="124" height="9" rx="2" fill="#6a747e"/>
    <rect x="-56" y="11" width="7" height="46" fill="#4a535c"/><rect x="49" y="11" width="7" height="46" fill="#4a535c"/>
    <rect x="-18" y="30" width="36" height="7" rx="3" fill="#59636d"/><rect x="-3" y="37" width="6" height="20" fill="#4a535c"/>
  `,
  standings: `
    <rect x="-72" y="-44" width="144" height="88" rx="5" fill="#0e151b" stroke="#f2b134" stroke-width="3"/>
    <rect x="-60" y="-33" width="52" height="5" fill="#f2b134"/>
    <rect x="-60" y="-18" width="118" height="8" fill="#f2b134"/><rect x="-60" y="-4" width="92" height="8" fill="#7c8791"/>
    <rect x="-60" y="10" width="66" height="8" fill="#7c8791"/><rect x="-60" y="24" width="40" height="8" fill="#7c8791"/>
  `,
  locker: `
    <rect x="-33" y="-80" width="66" height="160" rx="3" fill="#4f5963" stroke="#262b31" stroke-width="3"/>
    <path d="M-20 -66H20M-20 -58H20M-20 -50H20" stroke="#262b31" stroke-width="3" stroke-linecap="round"/>
    <rect x="-13" y="-36" width="26" height="9" fill="#f2b134"/>
    <rect x="16" y="-4" width="6" height="22" rx="3" fill="#dfe6ec"/>
    <path d="M-33 40H33" stroke="#262b31" stroke-width="2"/>
  `,
  door1: `
    <rect x="-46" y="-96" width="92" height="192" fill="#15191d" stroke="#f2b134" stroke-width="3"/>
    <rect x="-40" y="-78" width="39" height="168" fill="#3a424a"/><rect x="1" y="-78" width="39" height="168" fill="#3a424a"/>
    <rect x="-40" y="-90" width="80" height="10" fill="url(#b1haz)"/>
    <rect x="-34" y="-58" width="27" height="40" rx="3" fill="#1b2630"/><rect x="7" y="-58" width="27" height="40" rx="3" fill="#1b2630"/>
    <rect x="-12" y="8" width="24" height="32" rx="3" fill="#0e151b" stroke="#f2b134" stroke-width="2"/>
    <g fill="#f2b134"><circle cx="-5" cy="17" r="2"/><circle cx="5" cy="17" r="2"/><circle cx="-5" cy="25" r="2"/><circle cx="5" cy="25" r="2"/><circle cx="-5" cy="33" r="2"/><circle cx="5" cy="33" r="2"/></g>
  `,

  // ---------- Room 2 ----------
  viewport: `
    <circle r="52" fill="#38bdf8" opacity=".07"/>
    <ellipse rx="62" ry="15" transform="rotate(-18)" fill="none" stroke="#e8d3a8" stroke-width="5" opacity=".55"/>
    <circle r="34" fill="#c98a4b"/><path d="M-32 -10Q0 -2 32 -12M-33 6Q0 16 33 4M-26 20Q0 28 26 18" stroke="#8f5a2c" stroke-width="5" fill="none" opacity=".7"/>
    <path d="M-60 19A62 15 -18 0 0 59 -19" fill="none" stroke="#f3e2bd" stroke-width="5"/>
  `,
  simulator: `
    <polygon points="-70,46 70,46 46,-78 -46,-78" fill="#38bdf8" opacity=".09"/>
    <circle cy="-22" r="46" fill="none" stroke="#38bdf8" stroke-width="2"/>
    <ellipse cy="-22" rx="46" ry="15" fill="none" stroke="#38bdf8" stroke-width="1.5" opacity=".8"/>
    <ellipse cy="-22" rx="15" ry="46" fill="none" stroke="#38bdf8" stroke-width="1.5" opacity=".8"/>
    <g fill="#ff8a3d"><circle cx="-4" cy="-26" r="4"/><circle cx="10" cy="-16" r="3"/><circle cx="2" cy="-10" r="3"/><circle cx="-12" cy="-14" r="2.5"/></g>
    <g fill="#bfe9ff"><path d="M-64 -52l9 3-9 3z"/><path d="M-70 -30l9 3-9 3z"/><path d="M-62 -6l9 3-9 3z"/><path d="M58 -58l-9 3 9 3z"/><path d="M68 -24l-9 3 9 3z"/></g>
    <ellipse cy="48" rx="92" ry="17" fill="#0f2247" stroke="#38bdf8" stroke-width="3"/>
    <ellipse cy="48" rx="62" ry="10" fill="#38bdf8" opacity=".3"/>
    <path d="M-50 60L-38 84H38L50 60" fill="#0b1836" stroke="#1f5f95" stroke-width="2"/>
  `,
  ansible: `
    <path d="M-12 -58A44 44 0 0 1 32 -14" fill="none" stroke="#38bdf8" stroke-width="3" opacity=".9"/>
    <path d="M-12 -74A60 60 0 0 1 48 -14" fill="none" stroke="#38bdf8" stroke-width="3" opacity=".5"/>
    <path d="M-12 -90A76 76 0 0 1 64 -14" fill="none" stroke="#38bdf8" stroke-width="3" opacity=".22"/>
    <path d="M-34 -36A30 30 0 0 0 10 -4Z" fill="#9fb4c9" stroke="#dbe9f5" stroke-width="2"/>
    <path d="M-12 -20L-2 -40" stroke="#dbe9f5" stroke-width="3"/><circle cx="-2" cy="-40" r="4" fill="#38bdf8"/>
    <rect x="-17" y="-16" width="10" height="72" fill="#5f7896"/>
    <path d="M-40 76L-26 52H2L16 76Z" fill="#162a52" stroke="#1f5f95" stroke-width="2"/>
    <circle cx="-12" cy="64" r="3" fill="#38bdf8"/>
  `,
  headset: `
    <rect x="-38" y="6" width="76" height="48" rx="4" fill="#0f1d40" stroke="#1f5f95" stroke-width="2"/>
    <path d="M-28 20H4M-28 30H16M-28 40H-6" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M0 6V-12" stroke="#5f7896" stroke-width="5"/>
    <path d="M-22 -22A22 24 0 0 1 22 -22" fill="none" stroke="#dbe9f5" stroke-width="5" stroke-linecap="round"/>
    <rect x="-29" y="-28" width="12" height="24" rx="5" fill="#9fb4c9"/><rect x="17" y="-28" width="12" height="24" rx="5" fill="#9fb4c9"/>
    <path d="M-23 -6Q-24 8 -8 6" fill="none" stroke="#dbe9f5" stroke-width="3" stroke-linecap="round"/><circle cx="-7" cy="6" r="3" fill="#38bdf8"/>
  `,
  notes: `
    <g transform="rotate(-9)">
      <rect x="-40" y="-30" width="80" height="58" rx="6" fill="#0d1f45" stroke="#bfe9ff" stroke-width="3"/>
      <rect x="-32" y="-22" width="64" height="42" rx="2" fill="#07122b"/>
      <path d="M-26 -14H12M-26 -5H24M-26 4H2M-26 13H18" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
      <circle cx="24" cy="-14" r="4" fill="#ff8a3d"/>
    </g>
    <rect x="-46" y="34" width="92" height="8" rx="2" fill="#162a52"/>
  `,
  door2: `
    <rect x="-44" y="-88" width="88" height="176" rx="40" fill="#0b1836" stroke="#38bdf8" stroke-width="3"/>
    <rect x="-34" y="-78" width="68" height="156" rx="32" fill="#122552"/>
    <path d="M0 -78V78" stroke="#07122b" stroke-width="4"/>
    <circle cy="-28" r="20" fill="#020512" stroke="#bfe9ff" stroke-width="3"/><circle cx="-6" cy="-34" r="2" fill="#fff"/><circle cx="7" cy="-24" r="1.5" fill="#fff"/>
    <rect x="-14" y="18" width="28" height="18" rx="3" fill="#07122b" stroke="#38bdf8" stroke-width="2"/>
    <path d="M-8 27H8" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
  `,

  // ---------- Room 3 ----------
  mirror: `
    <ellipse cy="-14" rx="40" ry="54" fill="#e6b85c" opacity=".12"/>
    <path d="M0 34V62M-26 70Q0 54 26 70" stroke="#b98a35" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cy="-14" rx="30" ry="46" fill="#e6b85c"/>
    <ellipse cy="-14" rx="23" ry="39" fill="#3a4a78"/>
    <path d="M-12 -40Q-20 -16 -10 12" stroke="#c7d6ff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>
    <path d="M6 -6Q2 8 10 20Q16 6 12 -6Z" fill="#1a1433" opacity=".55"/>
    <path d="M-10 -60L0 -74L10 -60Z" fill="#e6b85c"/><circle cy="-74" r="4" fill="#fff1c0"/>
  `,
  goblets: `
    <rect x="-84" y="12" width="168" height="15" rx="3" fill="#6b6880"/><rect x="-84" y="24" width="168" height="4" fill="#4a4760"/>
    <rect x="-66" y="28" width="16" height="30" fill="#55526a"/><rect x="50" y="28" width="16" height="30" fill="#55526a"/>
    <g transform="translate(-32 0)">
      <path d="M-15 -40H15Q15 -12 0 -8Q-15 -12 -15 -40Z" fill="#e6b85c"/><ellipse cy="-40" rx="15" ry="4" fill="#8a1f2b"/>
      <rect x="-2.5" y="-9" width="5" height="16" fill="#b98a35"/><ellipse cy="9" rx="12" ry="4" fill="#e6b85c"/>
    </g>
    <g transform="translate(32 0)">
      <path d="M-15 -40H15Q15 -12 0 -8Q-15 -12 -15 -40Z" fill="#c9d2e0"/><ellipse cy="-40" rx="15" ry="4" fill="#2f8f5a"/>
      <rect x="-2.5" y="-9" width="5" height="16" fill="#8f99aa"/><ellipse cy="9" rx="12" ry="4" fill="#c9d2e0"/>
    </g>
  `,
  castle: `
    <path d="M-70 62Q0 30 70 62Z" fill="#102a1f"/>
    <g fill="#2c1d4a" stroke="#120a26" stroke-width="2">
      <rect x="-44" y="-6" width="88" height="56"/>
      <rect x="-58" y="-30" width="26" height="80"/><rect x="32" y="-30" width="26" height="80"/>
      <rect x="-12" y="-44" width="24" height="94"/>
    </g>
    <g fill="#6b3a4f"><path d="M-62 -30L-45 -58L-28 -30Z"/><path d="M28 -30L45 -58L62 -30Z"/><path d="M-16 -44L0 -74L16 -44Z"/></g>
    <path d="M-44 -6h8v-7h8v7h8v-7h8v7M12 -6h8v-7h8v7h8v-7h8v7" fill="none" stroke="#2c1d4a" stroke-width="4"/>
    <g fill="#ffd36b"><rect x="-49" y="-14" width="7" height="11" rx="3"/><rect x="42" y="-14" width="7" height="11" rx="3"/><rect x="-4" y="-30" width="8" height="13" rx="4"/><rect x="-30" y="12" width="6" height="10" rx="3"/><rect x="24" y="12" width="6" height="10" rx="3"/></g>
    <path d="M-9 50V32A9 9 0 0 1 9 32V50Z" fill="#120a26"/>
    <path d="M0 -74V-88" stroke="#e6b85c" stroke-width="2"/><path d="M0 -88L14 -83L0 -78Z" fill="#c9624f"/>
  `,
  snake: `
    <ellipse cy="22" rx="44" ry="11" fill="#2f7a45" stroke="#143a22" stroke-width="2.5"/>
    <ellipse cy="10" rx="34" ry="10" fill="#3f9457" stroke="#143a22" stroke-width="2.5"/>
    <ellipse cy="-1" rx="24" ry="9" fill="#4fae69" stroke="#143a22" stroke-width="2.5"/>
    <path d="M6 -4Q26 -18 12 -34" fill="none" stroke="#143a22" stroke-width="15" stroke-linecap="round"/>
    <path d="M6 -4Q26 -18 12 -34" fill="none" stroke="#4fae69" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="4" cy="-37" rx="14" ry="9" fill="#4fae69" stroke="#143a22" stroke-width="2.5"/>
    <circle cx="-2" cy="-40" r="2.6" fill="#ffd36b"/><circle cx="-2" cy="-40" r="1" fill="#120a26"/>
    <path d="M-10 -35L-22 -34M-22 -34L-27 -38M-22 -34L-27 -30" stroke="#d1413f" stroke-width="2" stroke-linecap="round" fill="none"/>
    <path d="M-20 22h8M4 22h8M-10 10h7M12 10h7" stroke="#e6b85c" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
  `,
  well: `
    <path d="M-48 -46L0 -78L48 -46Z" fill="#6b3a4f" stroke="#3a1c2a" stroke-width="2"/>
    <rect x="-34" y="-46" width="6" height="56" fill="#5a3a22"/><rect x="28" y="-46" width="6" height="56" fill="#5a3a22"/>
    <path d="M-28 -34H28" stroke="#5a3a22" stroke-width="5"/><path d="M0 -34V-8" stroke="#d9c79a" stroke-width="2"/>
    <path d="M-8 -8H8L6 6H-6Z" fill="#8a6a3a" stroke="#4a3518" stroke-width="2"/>
    <rect x="-38" y="12" width="76" height="46" rx="4" fill="#77748c"/>
    <path d="M-38 28H38M-38 43H38M-14 12V28M14 12V28M-26 28V43M2 28V43M26 28V43M-12 43V58M16 43V58" stroke="#4a4760" stroke-width="2"/>
    <ellipse cy="12" rx="38" ry="10" fill="#8f8ca6"/><ellipse cy="12" rx="29" ry="6.5" fill="#0a0814"/>
  `,
  door3: `
    <path d="M-44 76V-28A44 44 0 0 1 44 -28V76Z" fill="#77748c" stroke="#4a4760" stroke-width="3"/>
    <path d="M-33 76V-28A33 33 0 0 1 33 -28V76Z" fill="#5a3a22"/>
    <path d="M-16 76V-56M0 76V-61M16 76V-56" stroke="#3d2614" stroke-width="2"/>
    <path d="M-33 -12H33M-33 40H33" stroke="#e6b85c" stroke-width="5"/>
    <circle cx="18" cy="14" r="7" fill="none" stroke="#e6b85c" stroke-width="3"/>
    <path d="M-4 10a4 4 0 1 1 8 0l-2 9h-4z" fill="#ffd36b"/>
  `,

  // ---------- Room 4 ----------
  cocoon: `
    <circle cy="-8" r="68" fill="#ffb24a" opacity=".16"/>
    <path d="M-28 -34L-62 -66M28 -34L62 -66M-30 12L-66 26M30 12L66 26M0 -56V-92" stroke="#fff1c9" stroke-width="2" opacity=".6"/>
    <ellipse cy="60" rx="54" ry="13" fill="#2b1608"/>
    <ellipse cy="-6" rx="31" ry="50" fill="#f3c66b"/>
    <ellipse cx="-7" cy="-16" rx="16" ry="32" fill="#fff4d2" opacity=".75"/>
    <path d="M-29 -22Q0 -8 29 -24M-31 -2Q0 12 31 -4M-28 18Q0 32 28 16M-22 -40Q0 -30 22 -42" stroke="#b9801f" stroke-width="2.5" fill="none" opacity=".75"/>
  `,
  worker: `
    <g stroke="#e0902a" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-14 8L-30 30L-40 54M-2 10L-4 34L-12 56M12 10L26 32L24 56"/>
      <path d="M-16 -10L-34 -26L-52 -18M0 -12L2 -34L-10 -48"/>
      <path d="M-40 -18Q-52 -40 -68 -40M-34 -22Q-38 -46 -52 -54"/>
    </g>
    <ellipse cx="34" cy="6" rx="34" ry="20" fill="#2a1408" stroke="#e0902a" stroke-width="3"/>
    <path d="M14 -8Q20 6 14 20M34 -14Q40 6 34 26M52 -9Q57 6 52 21" stroke="#e0902a" stroke-width="2" fill="none" opacity=".6"/>
    <ellipse cx="-6" cy="0" rx="17" ry="14" fill="#2a1408" stroke="#e0902a" stroke-width="3"/>
    <ellipse cx="-33" cy="-10" rx="14" ry="12" fill="#2a1408" stroke="#e0902a" stroke-width="3"/>
    <ellipse cx="-38" cy="-13" rx="5" ry="6.5" fill="#ffb24a"/>
  `,
  carving: `
    <path d="M-58 -34Q-66 0 -56 40Q0 52 58 40Q66 0 56 -36Q0 -48 -58 -34Z" fill="#3a1e0b" stroke="#6b3a14" stroke-width="3"/>
    <g fill="none" stroke="#ffb24a" stroke-width="2.5" stroke-linejoin="round">
      <path d="M-30 -22l12 7v14l-12 7l-12 -7v-14z"/><path d="M0 -22l12 7v14l-12 7l-12 -7v-14z"/><path d="M30 -22l12 7v14l-12 7l-12 -7v-14z"/>
      <path d="M-15 6l12 7v14l-12 7l-12 -7v-14z"/><path d="M15 6l12 7v14l-12 7l-12 -7v-14z"/>
    </g>
    <g fill="#ffb24a"><circle cx="-30" cy="-8" r="3"/><circle cx="30" cy="-8" r="3"/><circle cx="15" cy="20" r="3"/></g>
    <path d="M0 -14V-2M-6 -8H6M-20 16L-10 24" stroke="#ffb24a" stroke-width="2.5" stroke-linecap="round"/>
  `,
  starmap: `
    <circle r="52" fill="#ffb24a" opacity=".1"/>
    <circle r="46" fill="#140a14" stroke="#e0902a" stroke-width="3"/>
    <circle r="33" fill="none" stroke="#e0902a" stroke-width="1" opacity=".5"/><circle r="18" fill="none" stroke="#e0902a" stroke-width="1" opacity=".5"/>
    <path d="M-46 0H46M0 -46V46" stroke="#e0902a" stroke-width="1" opacity=".3"/>
    <path d="M-26 -18L-8 -26L10 -10L28 -20M10 -10L16 14L-6 24L-24 12" fill="none" stroke="#ffdcae" stroke-width="1.5" opacity=".8"/>
    <g fill="#fff4d2"><circle cx="-26" cy="-18" r="2.5"/><circle cx="-8" cy="-26" r="2.5"/><circle cx="28" cy="-20" r="2.5"/><circle cx="16" cy="14" r="2.5"/><circle cx="-6" cy="24" r="2.5"/><circle cx="-24" cy="12" r="2.5"/></g>
    <circle cx="10" cy="-10" r="5" fill="#ff5a3d"/><circle cx="10" cy="-10" r="9" fill="none" stroke="#ff5a3d" stroke-width="1.5"/>
  `,
  armor: `
    <ellipse cy="30" rx="60" ry="8" fill="#0c0502" opacity=".6"/>
    <path d="M8 -18H50L58 26H2Z" fill="#69737d" stroke="#2c3238" stroke-width="2.5"/>
    <path d="M18 -6H42M30 -18L24 4L34 10L28 26" stroke="#2c3238" stroke-width="2.5" fill="none"/>
    <rect x="22" y="-12" width="14" height="5" fill="#f2b134" opacity=".7"/>
    <path d="M-56 28A28 30 0 0 1 0 28Z" fill="#8a949e" stroke="#2c3238" stroke-width="2.5"/>
    <path d="M-46 14Q-28 4 -10 14V24H-46Z" fill="#14100c"/>
    <path d="M-40 -2L-30 10" stroke="#2c3238" stroke-width="2"/>
  `,
  door4: `
    <ellipse rx="50" ry="84" fill="#ff8a1f" opacity=".13"/>
    <ellipse rx="42" ry="76" fill="#0d0603" stroke="#ff8a1f" stroke-width="3"/>
    <g stroke="#a85a12" stroke-width="2.5" fill="none" opacity=".85">
      <path d="M0 -76Q10 -40 0 -16M0 76Q-10 40 0 16M-42 0Q-22 8 -13 0M42 0Q22 -8 13 0"/>
      <path d="M-30 -54Q-12 -32 -9 -10M30 -54Q14 -30 9 -10M-30 54Q-14 30 -9 10M30 54Q12 32 9 10"/>
    </g>
    <path d="M0 -16l14 8v16l-14 8l-14 -8v-16z" fill="#2a1408" stroke="#ffb24a" stroke-width="2.5"/>
    <circle r="4" fill="#ffb24a"/>
  `
};

// Start the game. This must stay at the very end of the file.
showTitle();
requestAnimationFrame(frame);
