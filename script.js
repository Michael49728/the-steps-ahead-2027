const $ = (id) => document.getElementById(id);
document.body.style.setProperty("--sheet", "url(assets/morning.jpeg)");
const refs = {
    3: "https://www.nps.gov/places/twin-firs-trailhead.htm",
    4: "https://www.nps.gov/mora/planyourvisit/rampart-ridge-trail.htm",
    7: "https://www.nps.gov/places/nisqually-vista-trailhead.htm",
    8: "https://www.nps.gov/mora/planyourvisit/bench-snow-lake-trail.htm",
    9: "https://www.nps.gov/mora/planyourvisit/skyline-trail.htm",
    13: "https://www.nps.gov/mora/planyourvisit/silver-falls.htm",
    16: "https://www.nps.gov/places/box-canyon.htm",
    18: "https://www.nps.gov/places/emmons-vista-trailhead.htm",
    20: "https://www.nps.gov/places/sunrise-sourdough-ridge-trailhead.htm",
    22: "https://www.nps.gov/mora/planyourvisit/natches-peak-loop.htm",
    23: "https://www.nps.gov/mora/planyourvisit/glacier-basin.htm",
    28: "https://www.nps.gov/mora/planyourvisit/green-lake.htm",
    29: "https://www.nps.gov/mora/planyourvisit/tolmie-peak.htm",
    30: "https://www.nps.gov/mora/planyourvisit/burroughs-mountain.htm",
    31: "https://www.nps.gov/mora/planyourvisit/pinnacle-peak.htm",
    32: "https://www.nps.gov/mora/planyourvisit/comet-falls.htm",
    33: "https://www.nps.gov/mora/planyourvisit/summerland.htm",
    34: "https://www.nps.gov/mora/planyourvisit/mount-fremont.htm",
    35: "https://www.nps.gov/mora/planyourvisit/winter-recreation.htm",
    36: "https://www.nps.gov/mora/planyourvisit/fall-colors.htm",
    37: "https://www.nps.gov/mora/planyourvisit/wildflowers.htm",
    38: "https://www.nps.gov/mora/planyourvisit/paradise.htm",
    40: "https://www.nps.gov/places/bench-and-snow-lakes-trailhead.htm",
    41: "https://www.nps.gov/places/bench-and-snow-lake-trailhead.htm",
    42: "https://www.nps.gov/places/bench-snow-lake-trailhead.htm",
    43: "https://www.nps.gov/places/glacier-basin-trailhead.htm",
    44: "https://www.nps.gov/places/summerland-trailhead.htm",
    45: "https://www.nps.gov/places/rampart-ridge-trailhead.htm",
    46: "https://www.nps.gov/places/tolmie-peak-trailhead.htm",
    47: "https://www.nps.gov/places/green-lake-trailhead.htm",
    48: "https://www.nps.gov/places/skyline-trailhead.htm",
    49: "https://www.nps.gov/places/burroughs-mountain-trailhead.htm",
    50: "https://www.nps.gov/places/trail-of-the-shadows-trailhead.htm",
    51: "https://www.nps.gov/mora/planyourvisit/comet-falls-van-trump-park-trail.htm",
    52: "https://www.nps.gov/places/pinnacle-peak-trailhead.htm",
    53: "https://www.nps.gov/places/snow-lake-trailhead.htm",
    54: "https://www.nps.gov/places/sunrise-rim-trailhead.htm",
    55: "https://www.nps.gov/places/naches-peak-loop-trailhead.htm",
    56: "https://www.nps.gov/places/tipsoo-lake.htm",
    57: "https://www.nps.gov/places/mowich-lake.htm",
    58: "https://www.nps.gov/places/reflection-lakes.htm",
    90: "https://www.nps.gov/thingstodo/hike-mount-fremont-lookout-trail.htm",
    91: "https://www.nps.gov/thingstodo/hike-skyline-trail.htm",
    92: "https://www.nps.gov/thingstodo/hike-glacier-basin-trail.htm",
    93: "https://www.nps.gov/thingstodo/hike-dege-peak.htm",
    94: "https://www.nps.gov/thingstodo/hike-sunrise-nature-trail.htm",
    95: "https://www.nps.gov/thingstodo/hike-silver-forest-trail.htm",
    96: "https://www.nps.gov/thingstodo/hike-emmons-vista-trail.htm",
    97: "https://www.nps.gov/thingstodo/hike-burroughs-mountain-trail.htm",
    98: "https://www.nps.gov/thingstodo/hike-nisqually-vista-trail.htm",
    99: "https://www.nps.gov/thingstodo/hike-naches-peak-loop-trail.htm",
    100: "https://www.nps.gov/thingstodo/hike-comet-falls-trail.htm",
    101: "https://www.nps.gov/thingstodo/hike-sourdough-ridge-trail.htm",
  },
  photos = [
    "assets/nisqually.jpeg",
    "assets/emmons.jpeg",
    cardPhotos.nature,
    cardPhotos.bench,
    "assets/tipsoo.jpeg",
    "assets/ridge.jpeg",
    "assets/sunrise.jpeg",
    cardPhotos.comet,
    cardPhotos.meadow,
    cardPhotos.rainier,
    "assets/summerland.jpeg",
    cardPhotos.winter,
    cardPhotos.forest,
    cardPhotos.reflection,
  ];
const goals = [
  [
    "Education",
    "One step closer to graduation",
    "I’ll keep moving toward my Applied Computing degree and cybersecurity minor at UW Bothell.",
    "Map out my remaining classes for spring 2028 graduation.|Finish winter quarter and review what worked.|Complete spring quarter and plan my fall courses.|Finish fall quarter and check my degree progress.",
  ],
  [
    "Cybersecurity",
    "My first cybersecurity internship",
    "I’ll work toward a summer cybersecurity internship and aim to pass the CCNA by the end of 2027.",
    "Document one networking lab and add it to my résumé.|Apply for cybersecurity internships and track replies.|Practice explaining a lab in a mock interview.|Review weak topics and complete a timed practice exam.|Take the CCNA when I’m ready.",
  ],
  [
    "Development",
    "A website for our choir",
    "I’ll share the website with a few choir members early in the year and use a quarter break to improve it.",
    "Send a few singers the link in February.|Ask them to find a song on their phones and practice at home with the score and recording.|Ask which parts of the website were hard to use.|Use a quarter break to fix the biggest issue and test again.",
  ],
  [
    "Personal growth",
    "Learning to be consistent",
    "I’ll work on procrastination by starting assignments the day I get them, even if I only have ten minutes.",
    "Try a week of waking at 7 AM and going to bed before 11 PM.|Plan tomorrow’s first task each evening for a week.|Open the next assignment and write down the first step before I leave campus.|Leave enough time to arrive 5–10 minutes early for a week.",
  ],
  [
    "Faith",
    "66 books. One year.",
    "I’ll read the whole Bible, usually three or four chapters a day. Each month I’ll check my place and adjust my pace.",
    "March · Reach 25% of my reading plan.|June · Reach halfway.|September · Reach 75%.|December · Finish all 66 books.",
  ],
  [
    "Guitar",
    "Five songs by December",
    "I’ll learn five songs I can play all the way through, with steady rhythm and clean chord changes.",
    "Learn the basic chords in my first song.|Switch between two chords without pausing.|Play one simple song from start to finish.|Keep a steady beat while changing chords.|Play five simple songs all the way through by December.",
  ],
  [
    "Adventure",
    "Eleven trails to explore",
    "I’ll make room for winter camp, summer camp and a mix of trails across Washington. My tentative split is 3 easy, 4 moderate and 4 difficult.",
    "Go to winter camp.|Complete three easy hikes.|Complete four moderate hikes.|Go to summer camp.|Complete four difficult hikes if I’m ready.",
  ],
];
const voices = [
  [
    "I’m studying Applied Computing at UW Bothell. When I choose classes, I have to think about what each one opens up next quarter.",
    "I picture crossing campus after my last final of 2027, knowing which classes stand between me and graduation in spring 2028.",
  ],
  [
    "Some CCNA practice questions still make me stop and draw out the network. My home lab gives me a place to try things until they make sense.",
    "I picture my first summer internship in cybersecurity. Someone asks how a packet gets across the network, and I can walk them through it.",
  ],
  [
    "I’m building a website for the choir I sing with. I want us to have the sheet music and recordings together when we practice at home.",
    "I picture someone at home listening to a tricky passage on their phone and following along with the score. At rehearsal, we get to hear how our parts fit together.",
  ],
  [
    "I know the feeling of leaving five minutes late and hoping I can make it up on the way. I want to change what happens the night before.",
    "I’m outside the classroom five minutes early. I’ve slept enough, my assignment is in, and I have time to catch up with a friend.",
  ],
  [
    "I want a reading habit that survives exam weeks. Three or four chapters a day feels like a pace I can come back to.",
    "It’s December. I finish the last chapter of Revelation and look back at the passages I marked throughout the year.",
  ],
  [
    "I’m still learning guitar. Sometimes my strumming stops while my fingers look for the next chord.",
    "I sit down with my guitar and play five simple songs from beginning to end, keeping the beat through every chord change.",
  ],
  [
    "I’m choosing Washington hikes that give me room to build stamina. I’ll start with short walks and adjust the harder ones as I go.",
    "I picture looking through eleven trail photos, remembering who came along and which climb made us stop to catch our breath.",
  ],
];
const progress = [0, 0, 0, 0, 0, 0, 0]; // Update each number manually as steps are completed.
goals[6][2] =
  "I’ll plan 11 hikes and two camps, leaving room to change routes when conditions change.";
goals[4][2] =
  "I’ll read all 66 books of the Bible and check my progress at the end of each month.";
const prefers = matchMedia("(prefers-reduced-motion: reduce)");
goals.forEach(([name, title], i) => {
  let b = document.createElement("button");
  b.innerHTML =
    '<span class="tilepic"></span><span class="tilelabel"><small>0' +
    (i + 1) +
    " / " +
    name +
    "</small><strong>" +
    title +
    ' </strong></span><span class="openStory" aria-hidden="true"><svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 16 16" style="vertical-align:-.12em" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 13L13 3M4 3H13V12"/></svg></span>';
  let p = b.firstChild;
  if (i === 0) {
    p.classList.add("campus");
    p.style.backgroundImage = "url(assets/campus.webp)";
  } else if (i === 6) {
    p.style.backgroundImage = "url(" + "assets/overlook.webp" + ")";
    p.style.backgroundSize = "cover";
    p.style.backgroundPosition = "50% 37%";
  } else if (i !== 3) {
    p.classList.add("scene");
    p.style.backgroundPosition =
      ([1, 4].includes(i) ? 0 : 100) + "% " + (i < 3 ? 0 : 100) + "%";
  } else
    p.style.backgroundPosition =
      (i % 2) * 100 + "% " + Math.floor(i / 2) * 50 + "%";
  b.setAttribute("aria-haspopup", "dialog");
  b.onclick = () => selectGoal(i, true);
  $("mosaic").append(b);
});
let active = 0,
  start = null;
const reader = $("reader");
function closeStory() {
  reader.close();
}
$("exitStory").onclick = closeStory;
reader.onclick = (e) => {
  if (e.target === reader) closeStory();
};
reader.addEventListener("close", () =>
  document.documentElement.classList.remove("reading"),
);
function move(d) {
  selectGoal((active + d + goals.length) % goals.length, d);
}
$("prev").onclick = () => move(-1);
$("next").onclick = () => move(1);
reader.onkeydown = (e) => {
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    move(e.key === "ArrowRight" ? 1 : -1);
  }
};
function swipe(el, fn) {
  let a;
  el.addEventListener(
    "touchstart",
    (e) => (a = e.touches.length === 1 ? e.touches[0] : null),
    { passive: true },
  );
  el.addEventListener(
    "touchend",
    (e) => {
      if (!a) return;
      let b = e.changedTouches[0],
        x = b.clientX - a.clientX,
        y = b.clientY - a.clientY;
      a = null;
      if (Math.abs(x) > 55 && Math.abs(x) > Math.abs(y) * 1.6)
        fn(x < 0 ? 1 : -1);
    },
    { passive: true },
  );
}
swipe($("story"), move);
function selectGoal(i, direction) {
  active = i;
  $("position").textContent = "Story " + (i + 1) + " of " + goals.length;
  let [name, title, desc, steps] = goals[i];
  const story = $("story");
  [...$("mosaic").children].forEach((b, j) =>
    b.setAttribute("aria-pressed", i === j),
  );
  story.innerHTML = `<div><div class="storyPhoto" aria-hidden="true"></div><small>${name}</small><h3>${title}</h3>
 <div class="switch"><button aria-pressed="true">Now · 2026</button><button aria-pressed="false">My 2027</button></div><p class="voice"></p></div>
 <div><small>My steps · ${progress[i] ? progress[i] + " complete" : "Planned"}</small><p>${desc}</p><ol>${steps
   .split("|")
   .map((step, j) => "<li>" + (j < progress[i] ? "✓ " : "") + step + "</li>")
   .join(
     "",
   )}</ol>${i === 6 ? '<a href="#trails">Explore the trails ↓</a>' : ""}</div>`;
  const orig = getComputedStyle($("mosaic").children[i].firstChild),
    container = story.querySelector(".storyPhoto"),
    pic =
      i === 0 || i === 6
        ? container
        : container.appendChild(document.createElement("span"));
  if (i === 3) pic.className = "clock";
  pic.style.backgroundImage = orig.backgroundImage;
  pic.style.backgroundPosition = orig.backgroundPosition;
  pic.style.backgroundSize =
    i === 0 || i === 6 ? "cover" : i === 3 ? "203% 307%" : "202% 202%";
  function perspective(n) {
    story.querySelector(".voice").textContent = voices[i][n];
    story
      .querySelectorAll(".switch button")
      .forEach((b, j) => b.setAttribute("aria-pressed", n === j));
  }
  story
    .querySelectorAll(".switch button")
    .forEach((b, n) => (b.onclick = () => perspective(n)));
  perspective(0);
  if (i === 6) story.querySelector("a").onclick = closeStory;
  if (!reader.open) {
    reader.showModal();
    document.documentElement.classList.add("reading");
  } else if (!prefers.matches)
    story.animate(
      [
        {
          transform: "translateX(" + (direction < 0 ? -32 : 32) + "px)",
          opacity: 0.45,
        },
        { transform: "none", opacity: 1 },
      ],
      { duration: 270, easing: "ease-out" },
    );
  story.scrollTop = 0;
}
const hikes = [
  ["Nisqually Vista", 1.2, 200, 98, 0, "Paradise meadows", "July"],
  ["Silver Forest", 1.6, 150, 18, 1, "Emmons Vista area", "July"],
  ["Sunrise Nature Trail", 1.5, 300, 20, 2, "Sunrise Nature Trail", "July"],
  [
    "Bench & Snow Lakes",
    2.5,
    700,
    8,
    3,
    "Bench & Snow Lake trail",
    "September",
  ],
  ["Naches Peak Loop", 3.5, 500, 22, 4, "Tipsoo Lake area", "August"],
  ["Dege Peak", 4.2, 800, 20, 5, "Sunrise from Sourdough Ridge", "August"],
  ["Mount Fremont Lookout", 5.6, 900, 20, 6, "Sunrise area", "September"],
  ["Comet Falls", 3.8, 900, 51, 7, "Comet Falls", "July"],
  ["Skyline Loop", 5.5, 1700, 9, 8, "Paradise meadows", "August"],
  ["Glacier Basin", 7, 1280, 23, 9, "Sunrise • regional view", "August"],
  ["Summerland", 8.4, 2100, 33, 10, "Summerland", "September"],
];
const levels = ["Easy", "Moderate", "Difficult"];
const notes = [
  "I’ll start with a short paved loop and look for the glacier viewpoint.",
  "I’ll take the longer walk beyond the Emmons overlooks.",
  "I’ll make a slow loop through the meadows above Sunrise.",
  "Two lakes in one walk. I’ll leave time to pause at both.",
  "I’ll bring my camera for the meadows near Tipsoo Lake.",
  "My goal is to keep a steady pace along the ridge from Sunrise.",
  "I’ll look back toward the mountain from the lookout.",
  "This is a shorter outing with a steep climb to the falls.",
  "I’ll save this loop above Paradise for a clear day.",
  "This is my longer practice hike before Summerland.",
  "My longest planned outing. I’ll reassess after Glacier Basin.",
];
const featured = [0, 2, 3, 4, 9, 10];
const trailOrder = [...featured, ...hikes.map((_,i)=>i).filter(i=>!featured.includes(i))];
const difficulty = i => i < 3 ? 0 : i < 7 ? 1 : 2;
const more = $("moreTrails");
let expanded = false;
function trails(f) {
  [...$("filters").children].forEach((b, i) =>
    b.setAttribute("aria-pressed", i === f),
  );
  const matching = trailOrder.filter(i => !f || difficulty(i) === f - 1);
  const visible = f || expanded ? matching : featured;
  const miles = matching.reduce((sum,i) => sum + hikes[i][1], 0);
  $("total").textContent = f ? matching.length + " hikes · " + miles.toFixed(1) + " mi" :
    (expanded ? "All hikes" : "6 featured hikes") + " · " + miles.toFixed(1) + " mi across all 11";
  more.hidden = !!f;
  more.setAttribute("aria-expanded", String(expanded));
  more.textContent = expanded ? "Show fewer hikes" : "Show 5 more hikes";
  $("routes").innerHTML = visible.map(i => {
      const [name, mi, gain, ref, img, caption, m] = hikes[i];
      const level = difficulty(i);
      return `<article class=route><a href="${refs[ref]}" target="_blank" rel=noopener><img loading=lazy src="${photos[img]}" alt="${caption}"><div><small>${levels[level]} · ${m}</small><strong>${name} <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 16 16" style="vertical-align:-.12em" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 13L13 3M4 3H13V12"/></svg></strong><span>${mi} mi &nbsp; / &nbsp; ↑ ${gain.toLocaleString("en-US")} ft</span><div class=muted>Photo · ${caption}</div></div></a><details><summary>Trail notes</summary><p>${notes[i]}</p></details></article>`;
    })
    .join("");
}
more.onclick = () => {
  expanded = !expanded;
  trails(0);
  const target = expanded ? $("routes").children[featured.length].querySelector("a") : more;
  target.focus({preventScroll:true});
  target.scrollIntoView({block:expanded ? "start" : "center",behavior:"instant"});
};
["Overview", "Easy 3", "Moderate 4", "Difficult 4"].forEach((x, i) => {
  let b = document.createElement("button");
  b.textContent = x;
  b.onclick = () => { expanded = false; trails(i); };
  $("filters").append(b);
});
trails(0);
const plan = [
  [1, "Apply for summer cybersecurity internships and set aside a weekend for winter camp."],
  [2, "Share the website with choir members and ask how practicing at home went."],
  [1, "Practice an interview with a friend."],
  [0, "Plan the quarter and start each assignment the day I get it."],
  [5, "Play my first song all the way through."],
  [4, "Reach the halfway point in my reading."],
  [6, "Make time for summer camp and a trail day."],
  [2, "Ask singers to try the updated site at home over the break."],
  [1, "Try a timed CCNA practice exam."],
  [0, "Review my remaining degree requirements."],
  [5, "Put together a five-song set."],
  [4, "Finish the last chapters and reflect."],
];
let currentSeason = 0;
const seasonPics = [
    "assets/snow.webp",
    "assets/bridge.webp",
    "assets/beach.webp",
    "assets/leaf.webp",
  ],
  seasonAlt = [
    "Snow-lined road through evergreens",
    "Small wooden bridge between ferns",
    "Sunny beach with mountains beyond the town",
    "A red and gold maple leaf",
  ];
swipe($("scenery"), (d) => season((currentSeason + d + 4) % 4));
$("tabs").onkeydown = (e) => {
  if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    season((currentSeason + (e.key === "ArrowLeft" ? 3 : 1)) % 4);
    $("tabs").children[currentSeason].focus({ preventScroll: true });
  }
};
function season(s) {
  [...$("tabs").children].forEach((b, i) =>
    b.setAttribute("aria-pressed", i === s),
  );
  currentSeason = s;
  $("scenery").className = ["snow", "bridge", "beach", "maple"][s];
  $("scenery").innerHTML =
    '<img src="' +
    seasonPics[s] +
    '" alt="' +
    seasonAlt[s] +
    '"><span>' +
    ["Winter", "Spring", "Summer", "Fall"][s] +
    "<small>" +
    [
      "Building discipline",
      "Taking opportunities",
      "Beyond my comfort zone",
      "Finishing what I started",
    ][s] +
    "</small></span>";
  [...$("tabs").children].forEach((b, i) => (b.tabIndex = s === i ? 0 : -1));
  $("months").innerHTML = plan
    .slice(s * 3, s * 3 + 3)
    .map(
      ([i, t], j) =>
        "<div><small>" +
        new Date(2027, s * 3 + j, 1).toLocaleString("en", { month: "long" }) +
        "</small><p>" +
        t +
        "</p><button>" +
        goals[i][0] +
        " ↑</button></div>",
    )
    .join("");
  $("months")
    .querySelectorAll("button")
    .forEach(
      (b, j) => (b.onclick = () => selectGoal(plan[s * 3 + j][0], true)),
    );
}
["Winter", "Spring", "Summer", "Fall"].forEach((n, i) => {
  let b = document.createElement("button");
  b.textContent = n;
  b.onclick = () => season(i);
  $("tabs").append(b);
});
season(0);
$("theme").onclick = () => {
  $("theme").setAttribute(
    "aria-pressed",
    document.body.classList.toggle("light"),
  );
};
const cv = $("card"),
  ctx = cv.getContext("2d"),
  form = document.querySelector("form"),
  fields = $("fields");
function idea(text) {
  const rules = [
    [
      /guitar|music|song|piano/i,
      "Practice two chords for ten minutes tonight.",
    ],
    [/read|book|bible/i, "Read the first chapter after breakfast."],
    [/hike|hiking|trail/i, "Choose a short local trail and check access."],
    [/intern|job|career/i, "Find one opening and list its requirements."],
    [
      /ccna|exam|study|course/i,
      "Try five practice questions and review mistakes.",
    ],
    [/build|website|code|app/i, "Sketch the first screen on paper today."],
    [/save|money|budget/i, "Write down today’s expenses before bed."],
    [/run|fitness|exercise|walk/i, "Schedule a short walk this week."],
    [/sleep|early/i, "Set a reminder to start winding down tonight."],
  ];
  return (
    rules.find(([pattern]) => pattern.test(text))?.[1] ||
    "Set aside 15 minutes tomorrow to begin."
  );
}
const backgrounds = [9, 13, 11, 2, 3, 8, 12, 7];
const titles = [
  "Mount Rainier",
  "Reflection Lakes",
  "Winter meadow",
  "Sunrise",
  "Autumn trail",
  "Wildflowers",
  "Forest",
  "Comet Falls",
];
const sizes = [
  [1080, 1920, "Phone"],
  [1080, 1350, "Social"],
  [1920, 1080, "Desktop"],
];
let selected = 0,
  format = 0,
  job = 0,
  loading = false;
const pictures = backgrounds.map((id, i) => {
  const button = document.createElement("button"),
    im = new Image();
  button.type = "button";
  button.title = titles[i];
  button.setAttribute("aria-label", titles[i]);
  im.alt = "";
  im.onload = () => {
    if (selected === i) draw();
  };
  im.src = photos[id];
  button.append(im);
  button.onclick = () => {
    job++;
    loading = false;
    selected = i;
    $("notice").textContent = "";
    draw();
  };
  $("pictures").append(button);
  return im;
});
$("upload").onclick = () => $("local").click();
$("local").onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const token = ++job;
  loading = true;
  $("inspect").disabled = $("save").disabled = true;
  $("notice").textContent = "Opening photo…";
  const src = URL.createObjectURL(file),
    im = new Image();
  try {
    im.src = src;
    await im.decode();
    if (token !== job) return;
    pictures[8] = im;
    selected = 8;
    $("notice").textContent = "";
  } catch {
    if (token === job)
      $("notice").textContent =
        "Couldn’t open this photo. Try a JPG, PNG or WebP.";
  } finally {
    URL.revokeObjectURL(src);
    e.target.value = "";
    if (token === job) {
      loading = false;
      draw();
    }
  }
};
[...$("formats").children].forEach(
  (b, i) =>
    (b.onclick = () => {
      format = i;
      draw();
    }),
);
function draw() {
  const [w, h, name] = sizes[format],
    im = pictures[selected],
    desktop = format === 2;
  $("device").className = name.toLowerCase();
  $("dimensions").textContent = w + " × " + h + " px";
  $("chosen").textContent = titles[selected] || "Your photo";
  [...$("formats").children].forEach((b, i) =>
    b.setAttribute("aria-pressed", i === format),
  );
  [...$("pictures").children].forEach((b, i) =>
    b.setAttribute("aria-pressed", i === selected),
  );
  $("upload").setAttribute("aria-pressed", selected === 8);
  $("inspect").disabled = $("save").disabled = loading || !im.naturalWidth;
  cv.width = w;
  cv.height = h;
  if (!im.naturalWidth) return;
  const scale = Math.max(w / im.naturalWidth, h / im.naturalHeight);
  ctx.drawImage(
    im,
    (w - scale * im.naturalWidth) / 2,
    (h - scale * im.naturalHeight) / 2,
    scale * im.naturalWidth,
    scale * im.naturalHeight,
  );
  const rows = [...fields.children],
    motto = $("motto").value.trim();
  const left = desktop ? 105 : 78,
    gap = desktop ? 204 : 218;
  const height = 225 + (motto ? 65 : 0) + gap * rows.length;
  const top = desktop
    ? (h - height) / 2
    : h - height - (format === 0 ? 160 : 100);
  // Feather the shading around the text and preserve the rest of the photo.
  ctx.save();
  if (desktop) {
    ctx.translate(left + 300, top + height / 2);
    ctx.scale(930, height / 2 + 360);
    const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    shade.addColorStop(0, "#08101bb0");
    shade.addColorStop(.48, "#08101b91");
    shade.addColorStop(1, "#08101b00");
    ctx.fillStyle = shade;
    ctx.fillRect(-1, -1, 2, 2);
  } else {
    const shade = ctx.createLinearGradient(0, Math.max(0, top - 370), 0, h);
    shade.addColorStop(0, "#08101b00");
    shade.addColorStop(370 / (h - top + 370), "#08101b9c");
    shade.addColorStop(1, "#08101bc7");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.restore();
  const gold = "#ffdaa8",
    white = "#fffaf3";
  function line(text, y, size, face = "Arial", color = white) {
    ctx.font = size + "px " + face;
    while (ctx.measureText(text).width > 920 && size > 30)
      ctx.font = --size + "px " + face;
    ctx.fillStyle = color;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.95)";
    ctx.shadowBlur = size < 50 ? 6 : 12;
    ctx.shadowOffsetY = 2;
    ctx.fillText(text, left, y, 920);
    ctx.restore();
  }
  line("M Y   V I S I O N", top + 34, 27, "Arial", gold);
  line("2027", top + 177, 158, "Georgia");
  if (motto) line(motto, top + 245, 43, "Georgia");
  rows.forEach((row, i) => {
    let [goal, step] = row.querySelectorAll("input");
    const y = top + 225 + (motto ? 65 : 0) + gap * i;
    ctx.fillStyle = "#ffffff65";
    ctx.fillRect(left, y, desktop ? 580 : 780, 2);
    line("0" + (i + 1), y + 46, 29, "Arial", gold);
    line(goal.value.trim() || "My goal", y + 116, 64, "Georgia");
    line(step.value.trim(), y + 172, 42, "Arial", "#f1efeb");
  });
}
function refresh() {
  $("remove").hidden = fields.children.length === 1;
  $("add").hidden = fields.children.length === 3;
  draw();
}
$("add").onclick = () => {
  let d = document.createElement("div");
  d.innerHTML =
    "<label>Goal " +
    (fields.children.length + 1) +
    '<input required pattern=".*[^ ].*" maxlength=32 placeholder="Learn a song"></label><input aria-label="First step" maxlength=48 placeholder="First step (optional)">';
  const suggest = document.createElement("button");
  suggest.type = "button";
  suggest.className = "suggest";
  suggest.textContent = "Suggest a first step";
  const [goal, step] = d.querySelectorAll("input");
  suggest.onclick = () => {
    if (!goal.value.trim()) {
      goal.focus();
      return;
    }
    step.value = idea(goal.value);
    form.oninput();
  };
  step.oninput = () => (suggest.hidden = !!step.value);
  d.append(suggest);
  fields.append(d);
  refresh();
};
$("remove").onclick = () => {
  fields.lastChild.remove();
  refresh();
};
$("add").click();
window.addEventListener("load", draw);
form.oninput = () => {
  fields
    .querySelectorAll(".suggest")
    .forEach((b) => (b.hidden = !!b.previousElementSibling.value));
  draw();
  $("sample").hidden = Array.from(fields.querySelectorAll("input")).some(
    (input) => input.value.trim(),
  );
};
$("sample").onclick = () => {
  fields.firstChild.querySelector("input").value = "Play a song for my family";
  fields.firstChild.querySelectorAll("input")[1].value =
    "Practice the first two chords tonight";
  form.oninput();
};
form.onsubmit = (e) => {
  e.preventDefault();
  draw();
  if (loading || !pictures[selected].naturalWidth) {
    alert("Please wait for the photograph to load, then download again.");
    return;
  }
  let a = document.createElement("a");
  a.download = "My-Vision-2027-" + sizes[format][2] + ".png";
  a.href = cv.toDataURL();
  a.click();
};

const proof = $("proof");
$("inspect").onclick = () => {
  draw();
  if ($("inspect").disabled) return;
  proof.querySelector("img").src = cv.toDataURL();
  proof.showModal();
};
$("resume").onclick = () => proof.close();
proof.addEventListener("close", () => proof.querySelector("img").removeAttribute("src"));
