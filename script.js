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
    "One quarter at a time",
    "I’ll keep moving toward my Applied Computing degree and cybersecurity minor at UW Bothell.",
    "Map out my remaining classes for spring 2028 graduation.|Finish winter quarter and review what worked.|Complete spring quarter and plan my fall courses.|Finish fall quarter and check my degree progress.",
  ],
  [
    "Cybersecurity",
    "My first role in security",
    "I’ll work toward a summer cybersecurity internship and aim to pass the CCNA by the end of 2027.",
    "Document one networking lab and add it to my résumé.|Apply for cybersecurity internships and track replies.|Practice explaining a lab in a mock interview.|Review weak topics and complete a timed practice exam.|Take the CCNA when I’m ready.",
  ],
  [
    "Development",
    "A better choir rehearsal",
    "I’ll put an early version of my choir website in singers’ hands and let their feedback guide what I build next.",
    "Share a first version during the first few months.|Watch a singer find a song, open the score and play the audio on a phone.|Ask what slowed them down.|Use a quarter break to fix the biggest issue and test again.",
  ],
  [
    "Personal growth",
    "Time to spare",
    "I’ll build routines that help me start earlier and arrive without rushing.",
    "Try a week of waking at 7 AM and going to bed before 11 PM.|Plan tomorrow’s first task each evening for a week.|Start an assignment the day I receive it.|Leave enough time to arrive 5–10 minutes early for a week.",
  ],
  [
    "Faith",
    "Cover to cover",
    "I’ll read the whole Bible, usually three or four chapters a day. Each month I’ll check my place and adjust my pace.",
    "March · Reach 25% of my reading plan.|June · Reach halfway.|September · Reach 75%.|December · Finish all 66 books.",
  ],
  [
    "Guitar",
    "Five simple songs",
    "I’ll learn five songs I can play all the way through, with steady rhythm and clean chord changes.",
    Array.from(
      { length: 5 },
      (_, i) => "Play song " + (i + 1) + " from beginning to end.",
    ).join("|"),
  ],
  [
    "Adventure",
    "Eleven Washington hikes",
    "I’ll make room for winter camp, summer camp and a mix of trails across Washington. My tentative split is 3 easy, 4 moderate and 4 difficult.",
    "Go to winter camp.|Complete three easy hikes.|Complete four moderate hikes.|Go to summer camp.|Complete four difficult hikes if I’m ready.",
  ],
];
const reasons = [
  "I’m working toward spring 2028. Before each quarter starts, I’ll choose my classes with the next one in mind.",
  "I want to be able to sit down with an interviewer, open a network diagram from my home lab and explain how I built it.",
  "My test is simple. Can a choir member find tonight’s song on a phone and hear their part before rehearsal starts?",
  "I know how a rushed morning feels. I’ll start the evening before, with tomorrow’s first task already picked out.",
  "Three or four chapters a day gives me a rhythm I can return to, even during exams.",
  "I’m still learning. By December I’d like to pick up the guitar and play five songs without stopping to look up the next chord.",
  "I want to see Washington at walking speed, from my first short loop to a long climb with a view of the glaciers.",
];
const progress = [0, 0, 0, 0, 0, 0, 0]; // Update each number manually as steps are completed.
goals[5][3] =
  "Learn the chords to the first song and play it through.|Keep a steady pulse through song two.|Practice the hardest chord change in song three, then play the full song.|Play a fourth song without stopping.|Play all five songs in one sitting.";
goals[6][2] =
  "I’ll plan 11 hikes and two camps, leaving room to change routes when conditions change.";
goals[2][2] =
  "I’ll release a simple choir website early in the year and save the larger improvements for breaks between quarters.";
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
    "</strong></span>";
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
  selectGoal((active + d + goals.length) % goals.length, true);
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
function selectGoal(i, jump) {
  active = i;
  $("position").textContent = "Story " + (i + 1) + " of " + goals.length;
  let [name, title, desc, steps] = goals[i],
    list = steps.split("|");
  [...$("mosaic").children].forEach((b, j) =>
    b.setAttribute("aria-pressed", i === j),
  );
  $("story").innerHTML =
    "<div><small>0" +
    (i + 1) +
    " / " +
    name +
    "</small><h3>" +
    title +
    "</h3><p>" +
    reasons[i] +
    "</p><p>" +
    desc +
    '</p><a href="' +
    (i === 6 ? "#trails" : "#vision") +
    '">' +
    (i === 6 ? "Explore the trails ↓" : "All goals ↑") +
    "</a></div><div><small>My steps · " +
    (progress[i]
      ? progress[i] + " of " + list.length + " complete"
      : "Planned") +
    "</small><ol>" +
    list
      .map((s, j) => "<li>" + (j < progress[i] ? "✓ " : "") + s + "</li>")
      .join("") +
    "</ol></div>";
  const link = $("story").querySelector("a");
  if (i !== 6) link.remove();
  else link.onclick = closeStory;
  if (!reader.open) {
    reader.showModal();
    document.documentElement.classList.add("reading");
  }
  $("story").scrollTop = 0;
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
function trails(f) {
  [...$("filters").children].forEach((b, i) =>
    b.setAttribute("aria-pressed", i === f),
  );
  $("routes").innerHTML = hikes
    .map(([name, mi, gain, ref, img, caption, m], i) => {
      let level = i < 3 ? 0 : i < 7 ? 1 : 2;
      return f && level !== f - 1
        ? ""
        : `<a class=route href="${refs[ref]}" target="_blank" rel=noopener><img loading=lazy src="${photos[img]}" alt="${caption}"><div><small>${levels[level]} · ${m}</small><strong>${name} ↗</strong><span>${mi} mi &nbsp; / &nbsp; ↑ ${gain.toLocaleString("en-US")} ft</span><div class=muted>Photo · ${caption}</div></div></a>`;
    })
    .join("");
}
["All 11", "Easy 3", "Moderate 4", "Difficult 4"].forEach((x, i) => {
  let b = document.createElement("button");
  b.textContent = x;
  b.onclick = () => trails(i);
  $("filters").append(b);
});
trails(0);
const plan = [
  [3, "Test my morning routine for a week."],
  [2, "Bring the first version to choir practice."],
  [1, "Practice an interview with a friend."],
  [0, "Plan the quarter around major assignments."],
  [5, "Play my first song all the way through."],
  [4, "Reach the halfway point in my reading."],
  [6, "Make time for summer camp and a trail day."],
  [2, "Use the break to test the changes with singers."],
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
      "A snowy mountain road",
      "A forest footbridge",
      "A day by the sea",
      "The turning leaves",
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
const backdrops = [9, 13, 11, 2, 3, 8, 12, 7].map((x, i) => {
  let im = new Image();
  $("photo").add(
    new Option(
      [
        "Mount Rainier",
        "Reflection Lakes",
        "Winter meadow",
        "Sunrise",
        "Autumn trail",
        "Wildflowers",
        "Forest",
        "Comet Falls",
      ][i],
    ),
  );
  im.onload = () => {
    if (i === $("photo").selectedIndex) draw();
  };
  im.src = photos[x];
  return im;
});
function draw() {
  let w = (cv.width = [1080, 1080, 1920][$("size").selectedIndex]),
    h = (cv.height = [1920, 1350, 1080][$("size").selectedIndex]),
    im = backdrops[$("photo").selectedIndex],
    dark = $("ink").selectedIndex,
    wide = w > h;
  if (!im.naturalWidth) return;
  let z = Math.max(w / im.naturalWidth, h / im.naturalHeight);
  ctx.drawImage(
    im,
    (w - z * im.naturalWidth) / 2,
    (h - z * im.naturalHeight) / 2,
    z * im.naturalWidth,
    z * im.naturalHeight,
  );
  let g = ctx.createLinearGradient(0, 0, wide ? w : 0, wide ? 0 : h),
    color = dark ? "251,242,222" : "16,18,24";
  g.addColorStop(0, "rgba(" + color + "," + (wide ? 0.94 : 0.12) + ")");
  g.addColorStop(0.48, "rgba(" + color + ",.76)");
  g.addColorStop(1, "rgba(" + color + "," + (wide ? 0.08 : 0.92) + ")");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  let x = 86,
    y = h - (wide ? 945 : 1030),
    ink = dark ? "#242127" : "#fffaf3",
    accent = dark ? "#653409" : "#ffd39f";
  function line(t, size, face, c = ink) {
    ctx.font = size + "px " + face;
    while (ctx.measureText(t).width > 902 && size > 29)
      ctx.font = --size + "px " + face;
    ctx.fillStyle = c;
    ctx.fillText(t, x, y, 902);
  }
  line("M Y   V I S I O N", 27, "Arial", accent);
  y += 135;
  line("2027", 142, "Georgia");
  y += 48;
  line($("motto").value.trim(), 36, "Georgia");
  y += 40;
  [...fields.children].forEach((d, i) => {
    let [a, b] = d.querySelectorAll("input");
    ctx.fillStyle = accent;
    ctx.fillRect(x, y, 904, 1);
    y += 46;
    line("0" + (i + 1), 25, "Arial", accent);
    y += 60;
    line(a.value.trim() || "My goal", 52, "Georgia");
    y += 48;
    line(b.value.trim(), 35, "Arial");
    y += wide ? 48 : 68;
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
  draw();
  $("sample").hidden = Array.from(form.querySelectorAll("input")).some(
    (input) => input.value.trim(),
  );
};
$("sample").onclick = () => {
  fields.firstChild.querySelector("input").value = "Play a song for my family";
  fields.firstChild.lastChild.value = "Practice the first two chords tonight";
  form.oninput();
};
form.onsubmit = (e) => {
  e.preventDefault();
  draw();
  if (!backdrops[$("photo").selectedIndex].naturalWidth) {
    alert("Please wait for the photograph to load, then download again.");
    return;
  }
  let a = document.createElement("a");
  a.download = "My-Vision-2027.png";
  a.href = cv.toDataURL();
  a.click();
};
