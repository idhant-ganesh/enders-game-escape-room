// =====================================================
// ENDER'S GAME ESCAPE ROOM
// Each room is a scene with 5 clickable objects.
// Each object hides a question. A correct answer reveals
// one letter of that room's door code.
// =====================================================

// ---------- THE ROOMS ----------
// code:   the door code. It needs one letter per object (5 objects = 5 letters).
//         Object 1 reveals letter 1, object 2 reveals letter 2, and so on.
// x, y:   where the object sits in the scene, in percent (0-100).
// answer: the position of the correct choice. 0 = first, 1 = second, 2 = third.
const rooms = [
  {
    name: "Battle School Barracks",
    topic: "Characterization",
    theme: "theme-barracks",
    briefing: "Lights out in ten minutes, Launchie. Search the barracks. Every object hides one letter of the door code.",
    code: "THEHI",
    objects: [
      {
        icon: "🛏️", label: "Bunk", x: 14, y: 68,
        q: "Alone in his bunk, Ender cries after hurting other boys and fears he is turning into Peter. What does this indirect characterization reveal?",
        choices: [
          "He regrets fighting only because he was almost caught",
          "He hates the violence he is capable of, even when he chooses it",
          "He is too weak to become a commander"
        ],
        answer: 1
      },
      {
        icon: "💻", label: "Desk", x: 36, y: 30,
        q: "Valentine writes as Demosthenes in a voice far harsher than her own, and she is good at it. What does this suggest about her?",
        choices: [
          "She secretly agrees with everything Demosthenes says",
          "She writes only because Peter forces her and feels nothing about it",
          "She has more of Peter's talent for manipulation than she wants to admit"
        ],
        answer: 2
      },
      {
        icon: "🗄️", label: "Locker", x: 58, y: 70,
        q: "Ender keeps kicking Stilson after Stilson is already down. What does his reasoning show about how his mind works?",
        choices: [
          "He is thinking ahead to prevent every future fight, not only winning this one",
          "He loses control and cannot remember what he did",
          "He enjoys cruelty in the same way Peter does"
        ],
        answer: 0
      },
      {
        icon: "🧑‍🚀", label: "Flash suit", x: 20, y: 28,
        q: "In Dragon Army, Ender singles out Bean in front of everyone, then realizes what he has done. Why does the author include this moment?",
        choices: [
          "To show that Ender dislikes Bean",
          "To show that Ender has started using Graff's methods on someone else",
          "To prove that Bean is a better soldier than Ender"
        ],
        answer: 1
      },
      {
        icon: "📊", label: "Standings", x: 62, y: 28,
        q: "On the shuttle, Graff praises Ender in front of the other launchies. What does this mainly reveal about Graff?",
        choices: [
          "He wants Ender to be popular with the group",
          "He does not realize how the other boys will react",
          "He will deliberately isolate a child if it produces a better commander"
        ],
        answer: 2
      }
    ]
  },
  {
    name: "Command School, Eros",
    topic: "Theme",
    theme: "theme-command",
    briefing: "You are deep inside the asteroid Eros. The simulator is waiting. Find the five letters before Mazer Rackham returns.",
    code: "VEQUE",
    objects: [
      {
        icon: "🖥️", label: "Simulator", x: 38, y: 34,
        q: "Ender wins the final battle believing it is only a test. How does this twist develop the theme of games and reality?",
        choices: [
          "It shows that calling war a game removes the moral weight that might have stopped him",
          "It shows that games are harmless practice for real life",
          "It shows that Ender would have made the same choice either way"
        ],
        answer: 0
      },
      {
        icon: "🪐", label: "Viewport", x: 14, y: 26,
        q: "Which choice states a theme of the novel instead of just a topic?",
        choices: [
          "War and empathy",
          "Understanding an enemy well enough to defeat them also means understanding them well enough to love them",
          "The Formics invade twice before Ender is born"
        ],
        answer: 1
      },
      {
        icon: "📡", label: "Ansible", x: 62, y: 26,
        q: "The adults lie to Ender again and again, saying it is for the good of humanity. What question does the novel raise through this pattern?",
        choices: [
          "Whether children are naturally better soldiers than adults",
          "Whether lying is always easy to detect",
          "Whether saving many people can justify the harm done to one child"
        ],
        answer: 2
      },
      {
        icon: "🎧", label: "Headset", x: 18, y: 70,
        q: "When the teachers keep changing the battle room rules against Dragon Army, Ender decides his real opponents are the teachers. Which theme does this develop?",
        choices: [
          "Hard work always leads to fair rewards",
          "Those in power can control a person by controlling the rules of the game",
          "Teamwork matters more than leadership"
        ],
        answer: 1
      },
      {
        icon: "📜", label: "Mazer's notes", x: 56, y: 72,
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
    briefing: "You have fallen into the Fantasy Game. The Giant is watching. Choose carefully and collect the five letters.",
    code: "ENFOR",
    objects: [
      {
        icon: "🍷", label: "Goblets", x: 36, y: 68,
        q: "The Giant's Drink borrows from fairy tales: a giant, a riddle-like choice, a magical land. Why does it matter that Ender wins by attacking the Giant instead of choosing a drink?",
        choices: [
          "It shows he refuses to accept the rules of a story that is designed to make him lose",
          "It shows he never understood the fairy tale he was in",
          "It shows the game was broken by a programming error"
        ],
        answer: 0
      },
      {
        icon: "🏰", label: "Castle", x: 60, y: 26,
        q: "Peter's pen name alludes to John Locke, a philosopher known for reason and the idea that government needs the consent of the people. Why is this allusion ironic?",
        choices: [
          "Locke was actually a military general",
          "Peter chooses the name by accident",
          "A ruthless boy who wants power hides behind a name that stands for reason and consent"
        ],
        answer: 2
      },
      {
        icon: "🐍", label: "Snake", x: 14, y: 72,
        q: "The historical Demosthenes was an Athenian speaker who warned his city about a rising foreign power. How does Valentine's Demosthenes fit this allusion?",
        choices: [
          "She writes calm essays asking for peace",
          "She stirs up public fear of a rival power on Earth",
          "She refuses to write about politics at all"
        ],
        answer: 1
      },
      {
        icon: "🪞", label: "Mirror", x: 16, y: 28,
        q: "Command School sits on Eros, which shares its name with the Greek god of love. What is the most likely effect of this allusion?",
        choices: [
          "It hints that a love story is coming",
          "It shows the commanders are fond of Greek myths",
          "It ties the place of destruction to the idea that Ender defeats the enemy at the moment he understands them best"
        ],
        answer: 2
      },
      {
        icon: "🕳️", label: "Well", x: 60, y: 72,
        q: "When Ender leaves his launch group, Alai whispers \"Salaam,\" an Arabic word of peace. Why does this allusion carry so much weight in the scene?",
        choices: [
          "It is a private, almost sacred gesture of friendship inside a school built for war",
          "It is the password to the battle room",
          "It shows that Alai wants to leave Battle School"
        ],
        answer: 0
      }
    ]
  },
  {
    name: "The Formic Hive",
    topic: "Foreshadowing",
    theme: "theme-hive",
    briefing: "The tunnels are silent. Something left a message here for you. Find the last five letters.",
    code: "GIVES",
    objects: [
      {
        icon: "🥚", label: "Cocoon", x: 38, y: 68,
        q: "In the Fantasy Game, Ender keeps returning to a strange landscape called the End of the World. What does this setting foreshadow?",
        choices: [
          "The real place the Formics later build to lead him to the hive queen's cocoon",
          "The battle room he will command in Dragon Army",
          "The house where his family lives on Earth"
        ],
        answer: 0
      },
      {
        icon: "🐜", label: "Worker", x: 14, y: 30,
        q: "At Command School, Ender has dreams in which the Formics seem to be searching through his memories. What do these dreams foreshadow?",
        choices: [
          "That he will lose the final battle",
          "That the hive queen has truly been reaching into his mind and will leave him a message",
          "That he is too tired to keep training and will be sent home"
        ],
        answer: 1
      },
      {
        icon: "🕸️", label: "Tunnel wall", x: 60, y: 28,
        q: "After the Stilson fight, Ender explains that he wanted to win in a way that would end all future fights. What does this reasoning foreshadow?",
        choices: [
          "That he will refuse to fight anyone again",
          "That he will always fight fairly",
          "That he will defeat the Formics so completely that they can never attack again"
        ],
        answer: 2
      },
      {
        icon: "🗺️", label: "Star map", x: 36, y: 26,
        q: "Before Ender's \"final exam,\" high-ranking strangers fill the simulator room and watch in tense silence. What does this detail foreshadow?",
        choices: [
          "That Ender is about to be replaced as commander",
          "That the battle is real and not a simulation",
          "That the simulator is about to break down"
        ],
        answer: 1
      },
      {
        icon: "💀", label: "Old armor", x: 14, y: 72,
        q: "Each chapter opens with adults talking about Ender in secret. How do these conversations create foreshadowing?",
        choices: [
          "They hint at plans and dangers before Ender meets them, so the reader senses what is coming when he cannot",
          "They summarize events that have already happened",
          "They show the war from the Formics' point of view"
        ],
        answer: 0
      }
    ]
  }
];

// The final escape key is the four door codes joined together.
// THEHI + VEQUE + ENFOR + GIVES = "THE HIVE QUEEN FORGIVES"
const KEY = rooms.map(room => room.code).join("");

// ---------- THE GAME ----------
const game = document.getElementById("game");
let roomIndex = 0;
let solved = new Set(); // which objects in the current room are solved

// Draws the current room: the scene, its objects, and the door.
function renderRoom() {
  const room = rooms[roomIndex];
  document.body.className = room.theme;

  game.innerHTML = `
    <h2>Room ${roomIndex + 1} of ${rooms.length}: ${room.name}</h2>
    <p class="topic">${room.topic}</p>
    <p>${room.briefing}</p>
    <div id="scene"></div>
    <p id="clues"></p>
    <div id="panel"><p>Click an object to search it. Click the door when you know the code.</p></div>
  `;

  const scene = document.getElementById("scene");

  room.objects.forEach((object, i) => {
    const button = makeObject(object.icon, object.label, object.x, object.y);
    if (solved.has(i)) {
      button.classList.add("solved");
    }
    button.onclick = () => openObject(i);
    scene.appendChild(button);
  });

  const door = makeObject("🚪", "Door", 86, 50);
  door.classList.add("door");
  door.onclick = openDoor;
  scene.appendChild(door);

  showClues();
}

// Builds one clickable object for the scene.
function makeObject(icon, label, x, y) {
  const button = document.createElement("button");
  button.className = "object";
  button.style.left = x + "%";
  button.style.top = y + "%";
  button.innerHTML = `<span class="icon">${icon}</span><span class="label">${label}</span>`;
  return button;
}

// Shows the letters found so far, like "T _ I _ _".
function showClues() {
  const room = rooms[roomIndex];
  const slots = room.code.split("").map((letter, i) => (solved.has(i) ? letter : "_"));
  document.getElementById("clues").textContent = "Door code: " + slots.join(" ");
}

// Runs when the player clicks an object.
function openObject(i) {
  const room = rooms[roomIndex];
  const object = room.objects[i];
  const panel = document.getElementById("panel");

  if (solved.has(i)) {
    panel.innerHTML = `<p>You already searched the ${object.label}. Letter ${i + 1} is <strong>${room.code[i]}</strong>.</p>`;
    return;
  }

  panel.innerHTML = `
    <h3>${object.icon} ${object.label}</h3>
    <p>${object.q}</p>
    <div id="choices"></div>
    <p id="message"></p>
  `;

  object.choices.forEach((text, choice) => {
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

  if (choice === object.answer) {
    solved.add(i);
    renderRoom();
    document.getElementById("panel").innerHTML =
      `<p class="found">Clue found! Letter ${i + 1} of the door code is <strong>${room.code[i]}</strong>.</p>`;
  } else {
    document.getElementById("message").textContent = "Access denied. Try again, Launchie.";
  }
}

// Runs when the player clicks the door.
function openDoor() {
  const room = rooms[roomIndex];
  const panel = document.getElementById("panel");

  panel.innerHTML = `
    <h3>🚪 Door keypad</h3>
    <p>Enter the ${room.code.length}-letter door code.</p>
    <input id="code" maxlength="${room.code.length}">
    <button class="choice" id="unlock">Unlock</button>
    <p id="message"></p>
  `;

  document.getElementById("unlock").onclick = () => {
    const guess = document.getElementById("code").value.trim().toUpperCase();
    if (guess === room.code) {
      roomIndex++;
      solved = new Set();
      if (roomIndex >= rooms.length) {
        showFinalLock();
      } else {
        renderRoom();
      }
    } else {
      document.getElementById("message").textContent = "The door stays locked. Keep searching.";
    }
  };
}

// The last screen: join the four door codes into the hidden message.
function showFinalLock() {
  document.body.className = "theme-final";
  game.innerHTML = `
    <h2>Final Lock</h2>
    <p>The four door codes are pieces of one message. Join them in order. What did the Formics leave for Ender?</p>
    <input id="key" placeholder="Type the message">
    <button class="choice" id="unlock">Escape</button>
    <p id="message"></p>
  `;

  document.getElementById("unlock").onclick = () => {
    // Ignore spaces and dashes, so "THE HIVE QUEEN FORGIVES" and "THEHI-VEQUE-ENFOR-GIVES" both work
    const guess = document.getElementById("key").value.toUpperCase().replace(/[^A-Z]/g, "");
    if (guess === KEY) {
      game.innerHTML = "<h2>You escaped!</h2><p>The hive queen forgives. Ender carries her cocoon to a new world.</p>";
    } else {
      document.getElementById("message").textContent = "That is not the message. Check your door codes and their order.";
    }
  };
}

renderRoom();
