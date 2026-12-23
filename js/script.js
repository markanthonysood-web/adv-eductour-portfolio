// =========================================================
// 1. WINDOW MANAGER (Dynamic Taskbar, Open, Close, Min, Max, Drag)
// =========================================================
let zCounter = 20;
const windows = document.querySelectorAll(".window");
const taskItemsContainer = document.getElementById("taskItems");

function getTaskBtn(id) {
  return taskItemsContainer.querySelector('[data-task="' + id + '"]');
}

function addTaskBtn(win) {
  if (getTaskBtn(win.id)) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "task-btn";
  btn.dataset.task = win.id;
  btn.textContent = win.dataset.label || win.id;

  btn.addEventListener("click", () => {
    openWindow(win.id);
  });

  taskItemsContainer.appendChild(btn);
}

function removeTaskBtn(id) {
  const btn = getTaskBtn(id);
  if (btn) btn.remove();
}

function updateActiveTaskHighlight(activeId) {
  taskItemsContainer.querySelectorAll(".task-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.task === activeId);
  });
}

function focusWindow(win) {
  zCounter += 1;
  win.style.zIndex = zCounter;
  const btn = getTaskBtn(win.id);
  if (btn) btn.classList.remove("minimized");
  updateActiveTaskHighlight(win.id);
}

function openWindow(id) {
  const win = document.getElementById(id);
  if (!win) return;
  addTaskBtn(win);
  win.classList.add("active");
  focusWindow(win);
}

function closeWindow(id) {
  const win = document.getElementById(id);
  if (!win) return;
  win.classList.remove("active");
  win.classList.remove("maximized");
  const maxBtn = win.querySelector(".ctl.max");
  if (maxBtn) maxBtn.textContent = "⤢";
  removeTaskBtn(id);
  updateActiveTaskHighlight(null);
}

function minimizeWindow(id) {
  const win = document.getElementById(id);
  if (!win) return;
  win.classList.remove("active");
  const btn = getTaskBtn(id);
  if (btn) {
    btn.classList.remove("active");
    btn.classList.add("minimized");
  }
}

function toggleMaximize(id) {
  const win = document.getElementById(id);
  if (!win) return;
  const isMax = win.classList.toggle("maximized");
  const maxBtn = win.querySelector(".ctl.max");
  if (maxBtn) {
    maxBtn.textContent = isMax ? "⤡" : "⤢";
    maxBtn.title = isMax ? "Exit Full Screen" : "Full Screen";
  }
  focusWindow(win);
}

// Initialize taskbar for any window already open on page load
windows.forEach(win => {
  if (win.classList.contains("active")) {
    addTaskBtn(win);
    focusWindow(win);
  }
});

// Open from desktop icons or in-app buttons
document.querySelectorAll("[data-open]").forEach(el => {
  el.addEventListener("click", () => openWindow(el.dataset.open));
});

// Red Close button (×)
document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", e => {
    e.stopPropagation();
    closeWindow(btn.dataset.close);
  });
});

// Yellow Minimize button (−)
document.querySelectorAll("[data-min]").forEach(btn => {
  btn.addEventListener("click", e => {
    e.stopPropagation();
    minimizeWindow(btn.dataset.min);
  });
});

// Green Full Screen / Restore button (⤢ / ⤡)
document.querySelectorAll("[data-max]").forEach(btn => {
  btn.addEventListener("click", e => {
    e.stopPropagation();
    toggleMaximize(btn.dataset.max);
  });
});

// Bring window to front on click
windows.forEach(win => {
  win.addEventListener("mousedown", () => focusWindow(win));
});

// Drag windows by their titlebar (disabled when maximized)
document.querySelectorAll("[data-drag]").forEach(bar => {
  bar.addEventListener("dblclick", e => {
    if (e.target.closest(".ctl")) return;
    toggleMaximize(bar.dataset.drag);
  });

  bar.addEventListener("mousedown", e => {
    if (e.target.closest(".ctl")) return;
    const win = document.getElementById(bar.dataset.drag);
    if (win.classList.contains("maximized")) return;
    focusWindow(win);

    const startX = e.clientX;
    const startY = e.clientY;
    const origLeft = win.offsetLeft;
    const origTop = win.offsetTop;

    function onMove(ev) {
      const nextLeft = Math.max(0, origLeft + (ev.clientX - startX));
      const nextTop = Math.max(0, origTop + (ev.clientY - startY));
      win.style.left = nextLeft + "px";
      win.style.top = nextTop + "px";
    }

    function onUp() {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
    }

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
  });
});

// =========================================================
// 2. DELEGATE ID TOGGLE (Clearance List)
// =========================================================
const togglePassBtn = document.getElementById("togglePassBtn");
const passItinerary = document.getElementById("passItinerary");

if (togglePassBtn && passItinerary) {
  togglePassBtn.addEventListener("click", () => {
    const isHidden = passItinerary.classList.toggle("hidden");
    togglePassBtn.textContent = isHidden ? "Show Tour Clearance" : "Hide Tour Clearance";
  });
}

// =========================================================
// 3. TOUR STOPS FILE EXPLORER
// =========================================================
const stops = [
  {
    path: "01 / 05",
    category: "INFRASTRUCTURE & CONNECTIVITY",
    location: "Davao City",
    title: "911 & VITRO Data Center",
    summary: "Our first stop introduced us to mission-critical telecommunications, data center operations, and how emergency infrastructure stays resilient around the clock.",
    reflection: "Our educational journey began at PLDT VITRO. This visit gave us an opportunity to learn more about telecommunications, data center operations, and the infrastructure that helps keep people and businesses connected.",
    photos: ["assets/vitro1.jpg", "assets/vitro2.jpg"]
  },
  {
    path: "02 / 05",
    category: "FELLOWSHIP & MID-TOUR BREAK",
    location: "SM Lanang Premier, Davao City",
    title: "Buffet 101 — SM Lanang",
    summary: "After a packed morning technical session, our group gathered at Buffet 101 in SM Lanang to recharge, enjoy diverse cuisines, and reflect on our morning discoveries.",
    reflection: "After our first learning stop, we gathered at Buffet 101 to enjoy a meal and spend time with our classmates. It was a chance to recharge, share stories, and eat a lot before continuing the day's activities.",
    photos: ["assets/buff1.jpg", "assets/buff2.jpg"]
  },
  {
    path: "03 / 05",
    category: "SOFTWARE ENGINEERING & AI",
    location: "Davao City",
    title: "Jairosoft",
    summary: "At Jairosoft, we stepped inside a thriving Davao-based software development company building modern web, mobile, and AI-powered business solutions.",
    reflection: "Our visit to JAIROSOFT allowed us to take a closer look at a professional technology environment. It connected our classroom learning with possible career paths and real-world applications in the IT field.",
    photos: ["assets/jsoft.jpg", "assets/jsoft2.jpg"]
  },
  {
    path: "04 / 05",
    category: "PUBLIC SAFETY GOVERNANCE",
    location: "Davao City",
    title: "Public Safety and Security Office (PSSO)",
    summary: "Our fourth stop focused on Davao City's proactive peace, order, and security coordination led by the Public Safety and Security Office.",
    reflection: "At the Public Safety and Security Office (PSSO), we explored the importance of public safety, coordination, and security services in the city. This stop helped us appreciate how organized systems and communication support the community.",
    photos: ["assets/pso1.jpg", "assets/pso2.jpg"]
  },
  {
    path: "05 / 05",
    category: "EMERGENCY COMMAND & DISPATCH",
    location: "Davao City",
    title: "Central 911 Command Center",
    summary: "We concluded our educational tour at Davao's iconic Central Communication and Emergency Response Center—one of the most advanced integrated 911 systems in Asia.",
    reflection: "We ended our educational trip at the Davao City Central Communication and Emergency Response Center (Central 911). We learned about the importance of receiving emergency calls, coordinating responses, and delivering timely assistance.",
    photos: ["assets/central1.jpg", "assets/central2.jpg"]
  }
];

let stopIndex = 0;
const sideItems = document.querySelectorAll(".side-item");
const stopMainImg = document.getElementById("stopMainImg");
const stopThumbs = document.getElementById("stopThumbs");

function renderStop(idx) {
  stopIndex = idx;
  const s = stops[idx];

  sideItems.forEach((btn, i) => btn.classList.toggle("active", i === idx));
  document.getElementById("stopPathTag").textContent = s.path;
  document.getElementById("stopCat").textContent = s.category;
  document.getElementById("stopTitle").textContent = s.title;
  document.getElementById("stopLoc").textContent = s.location;
  document.getElementById("stopSummary").textContent = s.summary;
  document.getElementById("stopReflection").textContent = s.reflection;

  const takeawaysEl = document.getElementById("stopTakeaways");
  if (takeawaysEl && s.takeaways) {
    takeawaysEl.innerHTML = s.takeaways.map(t => "<li>" + t + "</li>").join("");
  }

  stopMainImg.src = s.photos[0];
  stopMainImg.onerror = () => {
    stopMainImg.src = "https://placehold.co/720x360/1b4332/fefae0?text=Stop+0" + (idx + 1);
  };

  stopThumbs.innerHTML = "";
  s.photos.forEach((src, pIdx) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = s.title + " photo " + (pIdx + 1);
    img.onerror = function() {
      this.src = "https://placehold.co/180x120/2a9d8f/fefae0?text=Photo+" + (pIdx + 1);
    };
    if (pIdx === 0) img.classList.add("active");
    img.addEventListener("click", () => {
      stopMainImg.src = img.src;
      stopThumbs.querySelectorAll("img").forEach(el => el.classList.remove("active"));
      img.classList.add("active");
    });
    stopThumbs.appendChild(img);
  });
}

sideItems.forEach((btn, idx) => btn.addEventListener("click", () => renderStop(idx)));
document.getElementById("prevStop").addEventListener("click", () => {
  renderStop((stopIndex - 1 + stops.length) % stops.length);
});
document.getElementById("nextStop").addEventListener("click", () => {
  renderStop((stopIndex + 1) % stops.length);
});
renderStop(0);

// =========================================================
// 4. PHOTO ARCHIVE FILTER & LIGHTBOX
// =========================================================
const filterBtns = document.querySelectorAll("#photoFilters .flt");
const photoItems = document.querySelectorAll(".p-item");
const photoCountTag = document.getElementById("photoCountTag");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const flt = btn.dataset.filter;
    let shown = 0;

    photoItems.forEach(item => {
      const visible = flt === "all" || item.dataset.cat === flt;
      item.style.display = visible ? "block" : "none";
      if (visible) shown += 1;
    });

    photoCountTag.textContent = "Showing: " + shown;
  });
});

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");

photoItems.forEach(item => {
  item.addEventListener("click", () => {
    lbImg.src = item.querySelector("img").src;
    lbCaption.textContent = item.dataset.caption || "";
    lightbox.classList.add("open");
  });
});

document.getElementById("lbClose").addEventListener("click", () => lightbox.classList.remove("open"));
lightbox.addEventListener("click", e => {
  if (e.target === lightbox) lightbox.classList.remove("open");
});

// =========================================================
// 5. LIVE TASKBAR CLOCK
// =========================================================
function updateClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  document.getElementById("clock").textContent = hh + ":" + mm;
}
updateClock();
setInterval(updateClock, 15000);