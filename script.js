
const $ = id => document.getElementById(id);

const projects = [
  {
    title: "Pocket Weather Station",
    emoji: "🌦️",
    category: "Internet of Things",
    level: "Beginner",
    cost: 15,
    time: "2–4 hours",
    pitch: "A tiny weather station that tells you what's happening around you.",
    description: "Build a compact environmental monitor that measures temperature, humidity and atmospheric conditions. Display the readings on a tiny screen and turn it into a portable weather dashboard.",
    components: ["ESP32 or Arduino", "DHT22 or BME280 sensor", "Small OLED display", "Jumper wires", "Breadboard", "USB power source"],
    steps: ["Connect the sensor to your microcontroller.", "Read temperature and humidity values.", "Connect the OLED display.", "Display the measurements in a clean layout.", "Put everything into a small enclosure."],
    twist: "Add a tiny weather prediction system that estimates whether conditions are getting better or worse based on recent readings.",
    upgrades: ["Add pressure and air-quality sensors.", "Send readings to a local web dashboard.", "Log weather data to an SD card.", "Add a rechargeable battery."],
    safety: "Keep electronics away from rain and condensation. Use a proper enclosure before taking it outdoors."
  },
  {
    title: "Automatic Plant Guardian",
    emoji: "🌱",
    category: "Home & Everyday",
    level: "Beginner",
    cost: 15,
    time: "2–5 hours",
    pitch: "A tiny robot that refuses to let your plants die.",
    description: "Build a plant monitoring system that measures soil moisture and alerts you when a plant needs water. You can eventually add automatic watering.",
    components: ["Arduino or ESP32", "Capacitive soil moisture sensor", "LEDs", "Buzzer", "Small water pump (optional)", "Tubing"],
    steps: ["Connect the moisture sensor.", "Read its values in different soil conditions.", "Choose a moisture threshold.", "Add an LED or buzzer warning.", "Calibrate the system using your actual plant."],
    twist: "Give every plant its own personality. A thirsty plant could become increasingly dramatic with different sounds and flashing lights.",
    upgrades: ["Add automatic watering.", "Build a multi-plant monitoring system.", "Create a phone dashboard.", "Track plant health over several weeks."],
    safety: "Keep water physically separated from electronics. Use a suitable low-voltage pump and avoid running it dry."
  },
  {
    title: "Gesture-Controlled Robot",
    emoji: "🤖",
    category: "Robotics",
    level: "Intermediate",
    cost: 40,
    time: "1–2 days",
    pitch: "Control a little robot using nothing but your hand.",
    description: "Create a wireless controller using an accelerometer. Tilting your hand sends movement commands to a small two-wheel robot.",
    components: ["Two-wheel robot chassis", "ESP32 or Arduino pair", "Two DC motors", "Motor driver", "MPU6050 accelerometer", "Battery pack"],
    steps: ["Build the robot chassis.", "Connect the motors to a motor driver.", "Read tilt values from the accelerometer.", "Transmit movement commands wirelessly.", "Map hand movement to robot movement."],
    twist: "Add a mode where the robot only moves when you perform a specific gesture.",
    upgrades: ["Add obstacle detection.", "Add speed control.", "Create a custom 3D-printed controller.", "Add a camera and video stream."],
    safety: "Secure batteries and exposed wires. Test the motors with wheels lifted before allowing the robot to move."
  },
  {
    title: "DIY Mini Arcade",
    emoji: "🕹️",
    category: "Gaming",
    level: "Intermediate",
    cost: 40,
    time: "1–3 days",
    pitch: "Build a tiny arcade machine that plays your own games.",
    description: "Create a small handheld or tabletop gaming device using a microcontroller or single-board computer, physical buttons and a display.",
    components: ["Raspberry Pi or ESP32", "Small display", "Tactile buttons", "Speaker", "Enclosure", "USB power"],
    steps: ["Choose a platform and display.", "Connect the buttons as game controls.", "Build a basic menu.", "Create or port a simple game.", "Design an enclosure and assemble everything."],
    twist: "Make a custom boot animation and a secret game that only appears after a button combination.",
    upgrades: ["Add multiple games.", "Add a rechargeable battery.", "Add multiplayer support.", "Build a custom arcade cabinet."],
    safety: "Check display and power requirements. Avoid short circuits when wiring buttons and batteries."
  },
  {
    title: "Invisible Tripwire",
    emoji: "🔦",
    category: "Automation",
    level: "Beginner",
    cost: 15,
    time: "2–3 hours",
    pitch: "A harmless invisible laser alarm for your desk.",
    description: "Use a light sensor and a beam of light to detect when something crosses a specific area. Trigger an alert when the beam is interrupted.",
    components: ["Arduino", "Photoresistor or phototransistor", "LED or laser module", "Buzzer", "Resistors", "Breadboard"],
    steps: ["Build a light sensor circuit.", "Aim a light source at the sensor.", "Measure the normal light level.", "Set a detection threshold.", "Trigger a buzzer when the beam is interrupted."],
    twist: "Make a multi-beam security grid that can detect which beam was interrupted.",
    upgrades: ["Add an OLED status screen.", "Add adjustable sensitivity.", "Record interruption times.", "Build a portable version."],
    safety: "Never aim lasers at eyes, people, vehicles or reflective surfaces. An LED beam is a safer alternative."
  },
  {
    title: "Digital Dice",
    emoji: "🎲",
    category: "Gaming",
    level: "Beginner",
    cost: 15,
    time: "1–2 hours",
    pitch: "A physical dice that rolls electronically.",
    description: "Create a handheld electronic dice using LEDs or a small display. A motion sensor can detect when the device is shaken.",
    components: ["Arduino or ESP32", "LEDs or OLED display", "Accelerometer (optional)", "Button", "Battery holder"],
    steps: ["Connect the display or LED pattern.", "Write a random number generator.", "Add a physical roll button.", "Optionally detect shaking with an accelerometer.", "Build a compact case."],
    twist: "Add different dice types: D4, D6, D8, D20 and custom dice.",
    upgrades: ["Add sound effects.", "Add multiplayer scoring.", "Add a rechargeable battery.", "Make the dice respond to gestures."],
    safety: "Insulate exposed electrical connections and use an appropriate battery holder."
  },
  {
    title: "Smart Doorbell Display",
    emoji: "🔔",
    category: "Internet of Things",
    level: "Intermediate",
    cost: 40,
    time: "1 day",
    pitch: "A doorbell that actually tells you who's at the door.",
    description: "Build a customizable doorbell with a display that shows notifications, time and visitor information. It can also communicate with another device on your local network.",
    components: ["ESP32", "Push button", "OLED or TFT display", "Buzzer", "LEDs", "Power supply"],
    steps: ["Build the button input circuit.", "Connect the display.", "Create a notification screen.", "Add wireless communication.", "Design a suitable enclosure."],
    twist: "Let visitors choose from several doorbell sounds by pressing different button combinations.",
    upgrades: ["Add a camera module.", "Add local network notifications.", "Add custom animations.", "Create a second indoor display."],
    safety: "Do not connect hobby electronics directly to mains-powered doorbell wiring. Use an isolated low-voltage power supply."
  },
  {
    title: "Portable Audio Visualizer",
    emoji: "🎵",
    category: "Audio",
    level: "Intermediate",
    cost: 40,
    time: "1 day",
    pitch: "Turn music into a physical light show.",
    description: "Build a sound-reactive LED display that reacts to music. Analyze audio frequencies and map them to animated light patterns.",
    components: ["ESP32 or Arduino", "Addressable LED strip", "Microphone module", "Power supply", "Diffuser material"],
    steps: ["Connect the microphone module.", "Read audio levels.", "Separate low and high frequency bands if supported.", "Map audio data to LED animations.", "Build a diffuser or enclosure."],
    twist: "Create different visual personalities for different genres of music.",
    upgrades: ["Add multiple frequency bands.", "Add wireless control.", "Add beat detection.", "Create a wearable version."],
    safety: "Use an adequately rated power supply. High-density LED strips can draw substantial current."
  },
  {
    title: "Smart Backpack",
    emoji: "🎒",
    category: "Wearables",
    level: "Intermediate",
    cost: 40,
    time: "1–2 days",
    pitch: "Give your backpack a few electronic superpowers.",
    description: "Build a backpack accessory with integrated lighting, motion detection and useful notifications.",
    components: ["ESP32", "Addressable LEDs", "Accelerometer", "Battery pack", "Buttons", "Fabric mounting materials"],
    steps: ["Choose a safe mounting position.", "Build an LED lighting module.", "Connect a motion sensor.", "Program lighting patterns.", "Secure and insulate all electronics."],
    twist: "Make the backpack automatically display different light patterns depending on whether you're walking, cycling or standing still.",
    upgrades: ["Add turn indicators.", "Add a small battery monitor.", "Add a wireless notification system.", "Add removable modules."],
    safety: "Keep batteries protected from impact, moisture and punctures. Make sure the lights do not distract road users."
  },
  {
    title: "Mini Network Monitor",
    emoji: "🌐",
    category: "Networking & Communication",
    level: "Advanced",
    cost: 40,
    time: "1–2 days",
    pitch: "A tiny physical dashboard for your home network.",
    description: "Build a small device that checks network availability and displays connection status, latency and uptime.",
    components: ["ESP32 or Raspberry Pi", "OLED display", "Status LEDs", "Buttons", "USB power"],
    steps: ["Connect the display.", "Implement a network connectivity check.", "Measure response times.", "Display status and latency.", "Add a history or uptime counter."],
    twist: "Make the device look like an old-school mission control panel.",
    upgrades: ["Add multiple network targets.", "Add a local web interface.", "Add alert sounds.", "Track historical outages."],
    safety: "Only monitor networks and devices you own or have permission to test."
  },
  {
    title: "USB Control Deck",
    emoji: "🎛️",
    category: "Tools & Workshop",
    level: "Intermediate",
    cost: 40,
    time: "1 day",
    pitch: "Build a custom control panel for your computer.",
    description: "Create a USB macro pad with physical keys, knobs and switches. Assign shortcuts and macros to individual controls.",
    components: ["Pro Micro or RP2040 board", "Mechanical switches", "Rotary encoder", "Knobs", "USB cable", "Enclosure"],
    steps: ["Plan your button layout.", "Wire switches to the microcontroller.", "Configure USB HID support.", "Assign shortcuts to buttons.", "Build an enclosure."],
    twist: "Make a dedicated control panel for video editing, programming or music production.",
    upgrades: ["Add an OLED screen.", "Add multiple profiles.", "Add RGB lighting.", "Add more rotary encoders."],
    safety: "Check the board's USB HID support and avoid shorting USB power pins."
  },
  {
    title: "Electronic Reaction Timer",
    emoji: "⚡",
    category: "Science & Experiments",
    level: "Beginner",
    cost: 15,
    time: "2–3 hours",
    pitch: "Measure how fast you react to a surprise.",
    description: "Build a reaction-time tester that lights up randomly and measures how quickly someone presses a button.",
    components: ["Arduino", "LED", "Push button", "Buzzer", "Display (optional)", "Breadboard"],
    steps: ["Connect an LED and button.", "Wait a random amount of time.", "Turn on the LED.", "Measure the time until the button is pressed.", "Display the reaction time."],
    twist: "Create a two-player mode and a leaderboard.",
    upgrades: ["Add false-start detection.", "Add multiple rounds.", "Add sound-based reactions.", "Store high scores."],
    safety: "Use low-voltage components and avoid excessively bright LEDs."
  },
  {
    title: "Retro Terminal",
    emoji: "💾",
    category: "Retrocomputing",
    level: "Advanced",
    cost: 100,
    time: "2–5 days",
    pitch: "Build a computer interface that looks like it came from 1983.",
    description: "Create a retro-inspired terminal with a monochrome display, command interface and physical keyboard.",
    components: ["Raspberry Pi or compatible SBC", "Small HDMI display", "USB keyboard", "Retro enclosure", "Power supply"],
    steps: ["Set up the computer.", "Create a terminal-style interface.", "Choose a monochrome color scheme.", "Add custom commands and scripts.", "Build a retro enclosure."],
    twist: "Create fictional computer commands that control real connected hardware.",
    upgrades: ["Add a custom boot sequence.", "Add a serial interface.", "Add a physical power switch.", "Connect sensors and display their data."],
    safety: "Use a suitable power supply and ventilate the enclosure."
  },
  {
    title: "Automatic Window Opener",
    emoji: "🪟",
    category: "Automation",
    level: "Advanced",
    cost: 100,
    time: "2–4 days",
    pitch: "Let your room decide when it needs fresh air.",
    description: "Build a prototype window actuator that uses temperature and air-quality readings to decide when to open or close a window.",
    components: ["ESP32", "Temperature sensor", "Air-quality sensor", "Linear actuator or geared motor", "Motor driver", "Limit switches"],
    steps: ["Prototype the sensor system.", "Read and interpret environmental conditions.", "Build a low-force actuator prototype.", "Add physical limit switches.", "Test the movement with a small model before installation."],
    twist: "Make it learn your preferred room conditions over time.",
    upgrades: ["Add rain detection.", "Add manual override.", "Add remote control.", "Add scheduled ventilation."],
    safety: "Do not install a motorized mechanism on a real window without proper mechanical safeguards, pinch protection and emergency manual release."
  },
  {
    title: "Portable Retro Radio",
    emoji: "📻",
    category: "Audio",
    level: "Advanced",
    cost: 100,
    time: "2–4 days",
    pitch: "A modern radio hidden inside a retro-looking box.",
    description: "Build a portable radio with a physical tuning interface, speaker and display. Depending on your platform, it can play internet radio or receive supported broadcast bands.",
    components: ["Raspberry Pi or ESP32", "Audio amplifier", "Speaker", "Display", "Rotary encoder", "Battery system"],
    steps: ["Choose the radio platform.", "Set up the audio output.", "Connect the speaker amplifier.", "Create a station selection interface.", "Build the enclosure."],
    twist: "Make the tuning knob feel like an old analog radio, complete with a custom animated frequency display.",
    upgrades: ["Add presets.", "Add Bluetooth audio.", "Add a rechargeable battery.", "Add a physical VU meter."],
    safety: "Use a properly rated amplifier and battery charging circuit. Follow local radio regulations."
  },
  {
    title: "Electronic Plant Orchestra",
    emoji: "🎹",
    category: "Art & Interactive",
    level: "Intermediate",
    cost: 40,
    time: "1 day",
    pitch: "Turn plants into musical instruments.",
    description: "Use capacitive sensing to detect touch and turn interactions with plants into sound or visual effects.",
    components: ["Arduino or ESP32", "Capacitive touch sensor", "Wires or conductive pads", "Buzzer or speaker", "LEDs"],
    steps: ["Build a capacitive touch circuit.", "Test different conductive surfaces.", "Map sensor readings to sound.", "Add visual feedback.", "Create a small interactive installation."],
    twist: "Connect several plants, each producing a different musical note.",
    upgrades: ["Add synthesized sound.", "Add a light installation.", "Record musical sequences.", "Build a multi-user instrument."],
    safety: "Use battery-powered, low-voltage electronics. Never connect plants or conductive surfaces to mains electricity."
  },
  {
    title: "DIY Air Quality Monitor",
    emoji: "🌬️",
    category: "Science & Experiments",
    level: "Intermediate",
    cost: 40,
    time: "1 day",
    pitch: "Find out what's actually in the air around you.",
    description: "Build an environmental monitor that tracks particulate matter or gas sensor readings and displays trends over time.",
    components: ["ESP32", "PM2.5 sensor or suitable gas sensor", "OLED display", "Power supply", "Enclosure"],
    steps: ["Choose an appropriate sensor.", "Read and validate measurements.", "Display the readings.", "Log values over time.", "Compare measurements in different environments."],
    twist: "Build a portable map of air-quality readings around your neighborhood.",
    upgrades: ["Add Wi-Fi logging.", "Add a historical graph.", "Add a second sensor.", "Create a local dashboard."],
    safety: "Low-cost sensors are not certified safety instruments. Never use a hobby sensor as a replacement for a proper smoke or carbon-monoxide alarm."
  },
  {
    title: "Self-Balancing Robot",
    emoji: "⚖️",
    category: "Robotics",
    level: "Unhinged",
    cost: 100,
    time: "4–7 days",
    pitch: "Build a robot that constantly tries not to fall over.",
    description: "Create a two-wheeled robot that uses an inertial measurement unit and motor control to maintain balance.",
    components: ["ESP32 or Arduino", "IMU sensor", "Two geared motors", "Motor driver", "Robot chassis", "Battery pack"],
    steps: ["Build a rigid two-wheel chassis.", "Read acceleration and gyroscope data.", "Implement a complementary or Kalman filter.", "Develop a PID controller.", "Tune the controller while the robot is supported."],
    twist: "Give it the ability to carry a small object without losing balance.",
    upgrades: ["Add wireless tuning.", "Add autonomous movement.", "Add obstacle detection.", "Create a mobile control dashboard."],
    safety: "Secure the battery and test with the wheels raised. Keep fingers clear of moving parts."
  },
  {
    title: "DIY Digital Compass",
    emoji: "🧭",
    category: "Outdoor & Adventure",
    level: "Beginner",
    cost: 15,
    time: "2–4 hours",
    pitch: "Build a pocket-sized compass with a digital display.",
    description: "Use a magnetometer to measure magnetic direction and display a compass heading.",
    components: ["Arduino or ESP32", "Magnetometer module", "OLED display", "Buttons", "Battery"],
    steps: ["Connect the magnetometer.", "Read magnetic field measurements.", "Calibrate the sensor.", "Calculate a heading.", "Display a compass interface."],
    twist: "Add a digital treasure-hunt mode with a target heading.",
    upgrades: ["Add GPS.", "Add a waypoint memory.", "Add a compass rose animation.", "Make it waterproof with a suitable enclosure."],
    safety: "Keep magnets, speakers and other magnetic objects away during calibration. Hobby compasses are not navigation replacements."
  },
  {
    title: "Smart Medication Reminder",
    emoji: "💊",
    category: "Assistive Technology",
    level: "Intermediate",
    cost: 40,
    time: "1 day",
    pitch: "A physical reminder system designed to make routines easier.",
    description: "Build a customizable reminder device with a display, buttons and alarms. It can help someone keep track of scheduled daily tasks.",
    components: ["ESP32 or Arduino", "RTC module", "OLED display", "Buzzer", "Buttons", "Enclosure"],
    steps: ["Connect the real-time clock.", "Create a schedule interface.", "Display upcoming reminders.", "Trigger an audible or visual alert.", "Add a way to acknowledge reminders."],
    twist: "Make it a general-purpose routine assistant with reminders for breaks, hydration and appointments.",
    upgrades: ["Add a larger display.", "Add vibration feedback.", "Add adjustable reminder schedules.", "Add a local configuration page."],
    safety: "This is a reminder aid, not a medical device. It should not dispense medication or make medical decisions."
  }
];

const extras = {
  crazier: {
    title: "Experimental upgrade",
    text: "Push the concept beyond its original purpose. Add an unexpected secondary function, a physical interaction or an autonomous behavior."
  },
  easier: {
    title: "Simplified prototype",
    text: "Start with the smallest working version. Use a single sensor, one output and a breadboard. Get the core function working before adding extras."
  },
  cheaper: {
    title: "Budget-friendly version",
    text: "Use an existing development board, salvage suitable components from old electronics and prototype with cardboard before buying an enclosure."
  },
  advanced: {
    title: "Advanced engineering challenge",
    text: "Design a custom PCB, add wireless communication, implement data logging and build a more polished enclosure."
  },
  portable: {
    title: "Portable edition",
    text: "Make the project battery-powered, compact and self-contained. Add a power switch, battery monitoring and a protective enclosure."
  },
  weird: {
    title: "Unusual alternate direction",
    text: "Give the project a completely unexpected purpose. Combine it with an unrelated hobby, physical interaction or environmental input."
  }
};

let current = null;
let generationCount = 0;
let saved = JSON.parse(localStorage.getItem("buildlab-saved") || "[]");

function random(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function matchesBudget(project, budget) {
  if (budget === "Any" || budget === "Owned") return true;
  if (budget === "15") return project.cost < 15;
  if (budget === "40") return project.cost >= 15 && project.cost <= 40;
  if (budget === "100") return project.cost > 40 && project.cost <= 100;
  if (budget === "101") return project.cost > 100;
  return true;
}

function generateProject() {
  const category = $("category").value;
  const level = $("level").value;
  const budget = $("budget").value;
  const parts = $("parts").value.toLowerCase();
  const interests = $("interests").value.toLowerCase();

  let candidates = projects.filter(p => {
    if (category !== "Any" && p.category !== category) return false;
    if (level !== "Any" && p.level !== level) return false;
    if (!matchesBudget(p, budget)) return false;
    return true;
  });

  if (!candidates.length) {
    candidates = projects.filter(p =>
      (category === "Any" || p.category === category) &&
      matchesBudget(p, budget)
    );
  }

  if (!candidates.length) candidates = projects;

  let selected = random(candidates);

  // Prefer projects that mention components the user already owns.
  if (parts.trim()) {
    const tokens = parts.split(/[,;\n]+/).map(x => x.trim()).filter(Boolean);
    const scored = candidates.map(project => ({
      project,
      score: tokens.reduce((score, token) => {
        const allText = [
          ...project.components,
          project.description,
          project.title
        ].join(" ").toLowerCase();
        return score + (allText.includes(token) ? 3 : 0);
      }, 0)
    })).sort((a, b) => b.score - a.score);

    const bestScore = scored[0]?.score || 0;
    const best = scored.filter(item => item.score === bestScore);

    selected = random(best).project;
  }

  current = structuredClone(selected);

  // Add contextual personalization to the idea.
  if (interests.trim()) {
    current.pitch += " Tailor the build around your own requirements.";
  }

  generationCount++;
  renderProject(current);
}

function renderProject(project) {
  $("empty").hidden = true;
  $("result").hidden = false;

  $("project-number").textContent = `BUILD #${generationCount}`;
  $("emoji").textContent = project.emoji;
  $("title").textContent = project.title;
  $("pitch").textContent = project.pitch;
  $("difficulty").textContent = project.level;
  $("cost").textContent = project.cost > 100 ? "$100+" : `~$${project.cost}`;
  $("time").textContent = project.time;
  $("description").textContent = project.description;
  $("twist").textContent = project.twist;
  $("safety").textContent = project.safety;

  $("tags").innerHTML = "";
  [project.category, project.level].forEach(tag => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = tag.toUpperCase();
    $("tags").appendChild(span);
  });

  fillList("components", project.components);
  fillList("steps", project.steps);
  fillList("upgrades", project.upgrades);

  $("save").textContent = saved.some(p => p.title === project.title)
    ? "✓ SAVED"
    : "♡ SAVE IDEA";
}

function fillList(id, items) {
  const list = $(id);
  list.innerHTML = "";

  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function remix(type) {
  if (!current) return;

  const variation = extras[type];
  if (!variation) return;

  const copy = structuredClone(current);

  copy.twist = variation.text;
  copy.upgrades = [
    variation.title,
    ...copy.upgrades
  ];

  if (type === "crazier" || type === "weird") {
    copy.level = "Unhinged";
    copy.time = "Several days";
  }

  if (type === "easier") {
    copy.level = "Beginner";
    copy.time = "2–4 hours";
  }

  if (type === "cheaper") {
    copy.cost = Math.min(copy.cost, 15);
  }

  if (type === "advanced") {
    copy.level = "Advanced";
    copy.time = "Several days";
  }

  if (type === "portable") {
    copy.components.push("Rechargeable battery system", "Compact enclosure");
  }

  copy.pitch = `${copy.pitch} ${variation.title}: ${variation.text}`;

  current = copy;
  renderProject(current);
}

function saveProject() {
  if (!current) return;

  if (saved.some(p => p.title === current.title)) return;

  saved.push(structuredClone(current));
  localStorage.setItem("buildlab-saved", JSON.stringify(saved));
  renderSaved();
  $("save").textContent = "✓ SAVED";
}

function renderSaved() {
  const list = $("saved-list");
  list.innerHTML = "";

  if (!saved.length) {
    list.innerHTML = '<p class="muted">Your saved projects will appear here.</p>';
    return;
  }

  saved.forEach((project, index) => {
    const card = document.createElement("div");
    card.className = "saved-card";

    const emoji = document.createElement("span");
    emoji.textContent = project.emoji;

    const title = document.createElement("strong");
    title.textContent = project.title;

    const info = document.createElement("p");
    info.textContent = `${project.category} · ${project.level}`;

    const open = document.createElement("button");
    open.textContent = "OPEN PROJECT ↗";
    open.onclick = () => {
      current = structuredClone(project);
      renderProject(current);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const remove = document.createElement("button");
    remove.textContent = "REMOVE";
    remove.style.marginLeft = "15px";
    remove.onclick = () => {
      saved.splice(index, 1);
      localStorage.setItem("buildlab-saved", JSON.stringify(saved));
      renderSaved();
    };

    card.append(emoji, title, info, open, remove);
    list.appendChild(card);
  });
}

$("generate").addEventListener("click", generateProject);
$("another").addEventListener("click", generateProject);
$("surprise").addEventListener("click", generateProject);
$("save").addEventListener("click", saveProject);

document.querySelectorAll("[data-remix]").forEach(button => {
  button.addEventListener("click", () => remix(button.dataset.remix));
});

$("clear-saved").addEventListener("click", () => {
  if (!confirm("Delete all saved projects?")) return;
  saved = [];
  localStorage.removeItem("buildlab-saved");
  renderSaved();
});

renderSaved();
