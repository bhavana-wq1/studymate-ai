const $ = (selector) => document.querySelector(selector);
const viewRoot = $("#viewRoot");
const pageTitle = $("#pageTitle");

const state = {
  activeView: "dashboard",
  timerSeconds: 25 * 60,
  timerRunning: null,
  quizIndex: 0,
  flashIndex: 0
};

const flashcards = [
  { front: "What is the powerhouse of the cell?", back: "Mitochondria" },
  { front: "What does Pythagoras' theorem state?", back: "a² + b² = c²" },
  { front: "Who wrote Romeo and Juliet?", back: "William Shakespeare" },
  { front: "What is 12 × 12?", back: "144" }
];

const quiz = [
  { question: "Which organelle contains genetic material?", options: ["Nucleus", "Ribosome", "Vacuole", "Cytoplasm"], answer: 0 },
  { question: "The square root of 81 is:", options: ["7", "8", "9", "10"], answer: 2 },
  { question: "A group of stars is called:", options: ["Galaxy", "Asteroid", "Nebula", "Comet"], answer: 0 },
  { question: "What is H₂O commonly known as?", options: ["Salt", "Oxygen", "Water", "Hydrogen"], answer: 2 }
];

const notes = [
  { title: "Cell Biology", body: "Key organelles, cell membranes, and the differences between plant and animal cells.", tag: "Biology" },
  { title: "Quadratic Equations", body: "Formula, discriminants, factoring methods, and common solved examples.", tag: "Mathematics" },
  { title: "Photosynthesis", body: "Light reactions, the Calvin cycle, chloroplast structure, and chemical equation.", tag: "Science" },
  { title: "English Literature", body: "Character analysis, themes, literary devices, and essay structure.", tag: "English" },
  { title: "World History", body: "Timeline of major events, key causes, outcomes, and historical sources.", tag: "History" },
  { title: "Organic Chemistry", body: "Functional groups, hydrocarbons, naming rules, and reaction types.", tag: "Chemistry" }
];

function formatDate() {
  return new Intl.DateTimeFormat("en-US", { weekday: "long", month: "short", day: "numeric" }).format(new Date());
}
$("#todayDate").textContent = formatDate();

function dashboard() {
  return `
    <div class="dashboard-grid">
      <div class="stack">
        <section class="card hero">
          <small>Today's focus</small>
          <h2>Master Biology: Cell Structure</h2>
          <p>Review 12 cards and complete a 5-question quiz</p>
          <button class="primary-button" data-action="start-study">Start studying</button>
        </section>

        <div class="stats">
          <article class="card stat">
            <div class="stat-top"><span>Study time</span><span class="stat-icon">◷</span></div>
            <strong>2h 45m</strong><span>This week</span>
          </article>
          <article class="card stat">
            <div class="stat-top"><span>Cards reviewed</span><span class="stat-icon">▤</span></div>
            <strong>148</strong><span>+23 today</span>
          </article>
          <article class="card stat">
            <div class="stat-top"><span>Quiz score</span><span class="stat-icon">✓</span></div>
            <strong>86%</strong><span>Average</span>
          </article>
        </div>

        <section class="card">
          <div class="card-header"><h2>Recent activity</h2><button class="link-button">View all</button></div>
          <div class="activity-list">
            <div class="activity"><div class="activity-icon">B</div><div><h3>Cell Biology</h3><p>Completed 12 flashcards</p></div><time>15m ago</time></div>
            <div class="activity"><div class="activity-icon">M</div><div><h3>Quadratic Equations</h3><p>Quiz scored 90%</p></div><time>2h ago</time></div>
            <div class="activity"><div class="activity-icon">E</div><div><h3>English Literature</h3><p>Added 3 notes</p></div><time>Yesterday</time></div>
          </div>
        </section>
      </div>

      <div class="stack">
        <section class="card">
          <div class="card-header"><h2>Weekly progress</h2></div>
          <div class="progress-ring">
            <div class="ring"><strong>72%</strong></div>
            <div class="progress-copy"><h3>Great work!</h3><p>You're 28 minutes away from this week's goal.</p></div>
          </div>
        </section>
        <section class="card">
          <div class="card-header"><h2>Subjects</h2><button class="link-button">Manage</button></div>
          <div class="subject-list">
            <div class="subject"><div class="subject-icon purple">B</div><div><h3>Biology</h3><div class="bar"><div style="width:82%"></div></div></div><strong>82%</strong></div>
            <div class="subject"><div class="subject-icon orange">M</div><div><h3>Mathematics</h3><div class="bar"><div style="width:68%;background:#f0a44d"></div></div></div><strong>68%</strong></div>
            <div class="subject"><div class="subject-icon green">C</div><div><h3>Chemistry</h3><div class="bar"><div style="width:74%;background:#56b77b"></div></div></div><strong>74%</strong></div>
          </div>
        </section>
      </div>
    </div>`;
}

function notesView() {
  return `
    <div class="view-panel">
      <div class="toolbar">
        <input class="search" id="noteSearch" placeholder="Search your notes…" />
        <button class="primary-button" data-action="new-note">+ New note</button>
      </div>
      <div class="panel-grid" id="noteGrid">
        ${notes.map(note => `<article class="card note-card"><span class="tag">${note.tag}</span><h3>${note.title}</h3><p>${note.body}</p></article>`).join("")}
      </div>
    </div>`;
}

function flashcardView() {
  const card = flashcards[state.flashIndex];
  return `
    <div class="flashcard-wrap">
      <p>${state.flashIndex + 1} / ${flashcards.length}</p>
      <button class="card flashcard" id="flashcard" aria-label="Flip flashcard"><span>${card.front}</span></button>
      <div class="flash-controls">
        <button class="secondary-button" data-action="previous-card">Previous</button>
        <button class="primary-button" data-action="next-card">Next card</button>
      </div>
    </div>`;
}

function quizView() {
  const item = quiz[state.quizIndex];
  return `
    <div class="quiz-card card">
      <div class="quiz-progress"><div style="width:${((state.quizIndex + 1) / quiz.length) * 100}%"></div></div>
      <small>Question ${state.quizIndex + 1} of ${quiz.length}</small>
      <h2>${item.question}</h2>
      <div class="options">${item.options.map((option, i) => `<button class="option" data-option="${i}">${option}</button>`).join("")}</div>
      <button class="primary-button" id="nextQuestion" disabled>Next question</button>
    </div>`;
}

function focusView() {
  return `
    <div class="timer-card card">
      <small>Focussed study session</small>
      <div class="timer" id="timer">25:00</div>
      <div class="timer-controls">
        <button class="primary-button" id="timerToggle">Start focus</button>
        <button class="secondary-button" id="timerReset">Reset</button>
      </div>
    </div>`;
}

function settingsView() {
  return `
    <div class="settings-card card">
      <div class="setting-row"><div><strong>Display name</strong><br><small>Personalize your dashboard</small></div><input id="displayName" value="Alex" /></div>
      <div class="setting-row"><div><strong>Daily study goal</strong><br><small>Minutes per day</small></div><input id="goalMinutes" type="number" value="60" /></div>
      <div class="setting-row"><div><strong>Dark theme</strong><br><small>Reduce screen glare</small></div><button class="secondary-button" id="settingsTheme">Toggle theme</button></div>
      <div style="margin-top:18px"><button class="primary-button" data-action="save-settings">Save changes</button></div>
    </div>`;
}

function render(view = state.activeView) {
  state.activeView = view;
  document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.view === view));
  const titles = { dashboard: "Good morning, Alex", notes: "My Notes", flashcards: "Flashcards", quiz: "Practice Quiz", focus: "Focus Timer", settings: "Settings" };
  pageTitle.textContent = titles[view];
  const views = { dashboard, notes: notesView, flashcards: flashcardView, quiz: quizView, focus: focusView, settings: settingsView };
  viewRoot.innerHTML = views[view]();
  $(".sidebar").classList.remove("open");

  if (view === "notes") bindNotes();
  if (view === "flashcards") bindFlashcards();
  if (view === "quiz") bindQuiz();
  if (view === "focus") bindTimer();
  if (view === "settings") bindSettings();
}

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}

function bindNotes() {
  $("#noteSearch").addEventListener("input", (event) => {
    const term = event.target.value.toLowerCase();
    $("#noteGrid").innerHTML = notes
      .filter(note => `${note.title} ${note.body} ${note.tag}`.toLowerCase().includes(term))
      .map(note => `<article class="card note-card"><span class="tag">${note.tag}</span><h3>${note.title}</h3><p>${note.body}</p></article>`).join("");
  });
}

function bindFlashcards() {
  $("#flashcard").addEventListener("click", (event) => {
    const card = event.currentTarget;
    card.classList.toggle("flipped");
    card.querySelector("span").textContent = card.classList.contains("flipped") ? flashcards[state.flashIndex].back : flashcards[state.flashIndex].front;
  });
}

function bindQuiz() {
  document.querySelectorAll(".option").forEach(option => {
    option.addEventListener("click", () => {
      if ($("#nextQuestion").disabled === false) return;
      const selected = Number(option.dataset.option);
      const answer = quiz[state.quizIndex].answer;
      document.querySelectorAll(".option").forEach((button, index) => {
        if (index === answer) button.classList.add("correct");
      });
      if (selected !== answer) option.classList.add("wrong");
      $("#nextQuestion").disabled = false;
    });
  });
  $("#nextQuestion").addEventListener("click", () => {
    state.quizIndex = (state.quizIndex + 1) % quiz.length;
    render("quiz");
  });
}

function bindTimer() {
  const timer = $("#timer");
  const toggle = $("#timerToggle");
  $("#timerReset").addEventListener("click", () => {
    clearInterval(state.timerRunning);
    state.timerRunning = null;
    state.timerSeconds = 25 * 60;
    timer.textContent = "25:00";
    toggle.textContent = "Start focus";
  });
  toggle.addEventListener("click", () => {
    if (state.timerRunning) {
      clearInterval(state.timerRunning);
      state.timerRunning = null;
      toggle.textContent = "Resume";
      return;
    }
    toggle.textContent = "Pause";
    state.timerRunning = setInterval(() => {
      state.timerSeconds--;
      const minutes = Math.floor(state.timerSeconds / 60);
      const seconds = state.timerSeconds % 60;
      timer.textContent = `${minutes}:${String(seconds).padStart(2, "0")}`;
      if (state.timerSeconds <= 0) {
        clearInterval(state.timerRunning);
        state.timerRunning = null;
        toggle.textContent = "Start again";
        toast("Focus session complete!");
      }
    }, 1000);
  });
  const minutes = Math.floor(state.timerSeconds / 60);
  const seconds = state.timerSeconds % 60;
  timer.textContent = `${minutes}:${String(seconds).padStart(2, "0")}`;
  if (state.timerRunning) toggle.textContent = "Pause";
}

function bindSettings() {
  $("#settingsTheme").addEventListener("click", toggleTheme);
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem("studymate-theme", document.body.classList.contains("dark") ? "dark" : "light");
}

document.querySelectorAll(".nav-item[data-view]").forEach(item => item.addEventListener("click", () => render(item.dataset.view)));
$("#menuButton").addEventListener("click", () => $(".sidebar").classList.toggle("open"));
$("#themeButton").addEventListener("click", toggleTheme);

document.addEventListener("click", (event) => {
  const action = event.target.dataset.action;
  if (action === "start-study") render("flashcards");
  if (action === "next-card") {
    state.flashIndex = (state.flashIndex + 1) % flashcards.length;
    render("flashcards");
  }
  if (action === "previous-card") {
    state.flashIndex = (state.flashIndex - 1 + flashcards.length) % flashcards.length;
    render("flashcards");
  }
  if (action === "new-note") toast("New note editor is ready for your next idea");
  if (action === "save-settings") {
    const name = $("#displayName").value.trim();
    if (name) pageTitle.textContent = `Good morning, ${name}`;
    toast("Settings saved");
  }
});

if (localStorage.getItem("studymate-theme") === "dark") document.body.classList.add("dark");
render();
