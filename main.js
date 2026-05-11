// EduBW — Main JavaScript

// ── PAGE ROUTING ──
const routes = {
  home: document.getElementById('page-home'),
  register: document.getElementById('page-register'),
  login: document.getElementById('page-login'),
  dashboard: document.getElementById('page-dashboard'),
  subjects: document.getElementById('page-subjects'),
  quiz: document.getElementById('page-quiz'),
  analysis: document.getElementById('page-analysis'),
  pricing: document.getElementById('page-pricing'),
  papers: document.getElementById('page-papers'),
};

let currentPage = 'home';
let currentUser = null;

function showPage(name) {
  Object.values(routes).forEach(el => { if (el) el.style.display = 'none'; });
  if (routes[name]) {
    routes[name].style.display = 'block';
    window.scrollTo(0, 0);
    currentPage = name;
  }
  updateNav();
}

function updateNav() {
  const dashLinks = document.querySelectorAll('.requires-auth');
  const guestLinks = document.querySelectorAll('.guest-only');
  if (currentUser) {
    dashLinks.forEach(el => el.style.display = '');
    guestLinks.forEach(el => el.style.display = 'none');
  } else {
    dashLinks.forEach(el => el.style.display = 'none');
    guestLinks.forEach(el => el.style.display = '');
  }
}

// ── TOAST NOTIFICATIONS ──
function showToast(msg, duration = 3000) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

// ── REGISTRATION ──
let selectedType = null;

function selectType(type) {
  selectedType = type;
  document.querySelectorAll('.type-card').forEach(card => {
    card.classList.toggle('selected', card.dataset.type === type);
  });
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  const grade = document.getElementById('reg-grade').value;

  if (!name || !email || !password || !grade || !selectedType) {
    showToast('⚠️ Please fill in all fields and select your exam type.');
    return;
  }

  currentUser = { name, email, grade, type: selectedType };
  localStorage.setItem('edubw_user', JSON.stringify(currentUser));
  showToast(`✅ Welcome, ${name}! Your account has been created.`);

  setTimeout(() => {
    showPage('dashboard');
    updateDashboard();
  }, 800);
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  // For demo purposes, simulate login
  currentUser = {
    name: 'Kefilwe Mokoena',
    email: email,
    grade: 'Form 4',
    type: 'BGCSE',
  };
  localStorage.setItem('edubw_user', JSON.stringify(currentUser));
  showToast('✅ Welcome back!');
  setTimeout(() => { showPage('dashboard'); updateDashboard(); }, 600);
}

// ── DASHBOARD ──
function updateDashboard() {
  if (!currentUser) return;
  const nameEl = document.getElementById('dash-student-name');
  const badgeEl = document.getElementById('dash-student-badge');
  if (nameEl) nameEl.textContent = currentUser.name;
  if (badgeEl) badgeEl.textContent = currentUser.type || 'BGCSE';
}

// ── QUIZ ENGINE ──
const quizData = {
  maths: [
    {
      q: "Solve for x: 3x + 12 = 27",
      opts: ["x = 3", "x = 5", "x = 7", "x = 9"],
      correct: 1,
      explanation: "Subtract 12 from both sides: 3x = 15, then divide by 3: x = 5"
    },
    {
      q: "What is the area of a circle with radius 7 cm? (Use π ≈ 22/7)",
      opts: ["44 cm²", "154 cm²", "196 cm²", "220 cm²"],
      correct: 1,
      explanation: "Area = πr² = (22/7) × 7² = (22/7) × 49 = 154 cm²"
    },
    {
      q: "Simplify: 2³ × 2²",
      opts: ["2⁵", "4⁵", "2⁶", "4⁶"],
      correct: 0,
      explanation: "When multiplying same base numbers, add the powers: 2³⁺² = 2⁵"
    },
    {
      q: "Find the gradient of the line passing through (2, 4) and (6, 12)",
      opts: ["1", "2", "3", "4"],
      correct: 1,
      explanation: "Gradient = (y₂-y₁)/(x₂-x₁) = (12-4)/(6-2) = 8/4 = 2"
    },
    {
      q: "A bag has 3 red and 5 blue balls. What is the probability of picking a red ball?",
      opts: ["3/5", "5/8", "3/8", "1/3"],
      correct: 2,
      explanation: "P(red) = number of red / total = 3/(3+5) = 3/8"
    }
  ],
  science: [
    {
      q: "Which gas do plants absorb during photosynthesis?",
      opts: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
      correct: 2,
      explanation: "Plants absorb Carbon Dioxide (CO₂) and convert it to glucose using sunlight energy."
    },
    {
      q: "What is the unit of electric current?",
      opts: ["Volt", "Watt", "Ampere", "Ohm"],
      correct: 2,
      explanation: "Electric current is measured in Amperes (A), named after André-Marie Ampère."
    },
    {
      q: "How many bones are in the adult human body?",
      opts: ["196", "206", "216", "226"],
      correct: 1,
      explanation: "The adult human body has 206 bones. Babies are born with about 270 bones that fuse over time."
    },
    {
      q: "What is the chemical formula for water?",
      opts: ["HO", "H₂O", "H₂O₂", "OH"],
      correct: 1,
      explanation: "Water is H₂O — two hydrogen atoms bonded to one oxygen atom."
    },
    {
      q: "Which planet is closest to the Sun?",
      opts: ["Venus", "Earth", "Mercury", "Mars"],
      correct: 2,
      explanation: "Mercury is the planet closest to the Sun, with an average distance of about 58 million km."
    }
  ],
  english: [
    {
      q: "Choose the correct sentence:",
      opts: [
        "Me and John went to school.",
        "John and I went to school.",
        "John and me went to school.",
        "I and John went to school."
      ],
      correct: 1,
      explanation: "Use 'I' as a subject pronoun. 'John and I' is correct — you can test by removing 'John' — 'I went to school' works, 'Me went to school' does not."
    },
    {
      q: "What literary device is used in: 'The stars danced in the night sky'?",
      opts: ["Simile", "Metaphor", "Personification", "Alliteration"],
      correct: 2,
      explanation: "Personification gives human qualities to non-human things. Stars cannot literally dance — this is personification."
    },
    {
      q: "Identify the synonym for 'benevolent':",
      opts: ["Cruel", "Indifferent", "Kind", "Aggressive"],
      correct: 2,
      explanation: "Benevolent means well-meaning and kindly — its synonym is 'kind'."
    },
    {
      q: "Which of these is a compound sentence?",
      opts: [
        "She ran fast.",
        "Although she was tired, she continued.",
        "She was tired, but she continued.",
        "Running fast, she won the race."
      ],
      correct: 2,
      explanation: "A compound sentence has two independent clauses joined by a conjunction. 'She was tired, but she continued' has two complete clauses joined by 'but'."
    },
    {
      q: "The word 'photography' comes from Greek roots meaning:",
      opts: ["Light writing", "Dark image", "Color picture", "Silent art"],
      correct: 0,
      explanation: "'Photo' means light and 'graph' means write/draw. Photography literally means 'writing with light'."
    }
  ],
  setswana: [
    {
      q: "Ke phologolo efe e e itsegeng thata mo Botswana?",
      opts: ["Tau", "Nonyane", "Tlou", "Kgabo"],
      correct: 2,
      explanation: "Tlou (elephant) ke phologolo e e itsegeng thata mo Botswana ebile e le setshwantsho sa lefatshe."
    },
    {
      q: "Ke eng se se kailweng ke 'Motho ke motho ka batho'?",
      opts: ["Motho o kgona go dira a nosi", "Botho bo bona batho botlhe", "Ubuntu – go phela le go thusana", "Motho ga a na boikarabelo"],
      correct: 2,
      explanation: "Diane eno e bua ka botlhokwa jwa Ubuntu – go phela mmogo le go thusana jaaka setshaba."
    },
    {
      q: "Lefoko 'pula' le kaya eng mo Setswaneng?",
      opts: ["Letsatsi", "Pula ya metsi", "Bogobe", "Letsatsi le phatsima"],
      correct: 1,
      explanation: "Pula e kaya pula ya metsi. E gape e kaya 'tshireletsego' mo molaong wa Botswana."
    },
    {
      q: "Ke mang yo o neng a busa Botswana pele ga boipuso?",
      opts: ["Kgosi Sebele", "Kgosi Khama III", "Kgosi Sechele", "Kgosi Linchwe"],
      correct: 1,
      explanation: "Kgosi Khama III o ne a busa Bangwato mme a nna motsamaisi wa boipuso jo bo maleba."
    },
    {
      q: "Ke dišupiso dife tse di siameng go ngwala go ya ka Setswana?",
      opts: ["a, e, i, o, u", "a, e, o", "a, e, i, o", "a, i, u"],
      correct: 0,
      explanation: "Setswana se na le mafoko a matlhano: a, e, i, o, u – jaaka go gatiswa mo butshameleng ya Setswana."
    }
  ]
};

let currentQuiz = [];
let currentQ = 0;
let score = 0;
let answered = false;
let quizSubject = 'maths';

function startQuiz(subject) {
  quizSubject = subject;
  currentQuiz = quizData[subject] || quizData.maths;
  currentQ = 0;
  score = 0;
  answered = false;
  showPage('quiz');
  renderQuestion();
}

function renderQuestion() {
  const q = currentQuiz[currentQ];
  if (!q) { showResults(); return; }

  document.getElementById('quiz-subject-label').textContent =
    quizSubject.charAt(0).toUpperCase() + quizSubject.slice(1);
  document.getElementById('quiz-q-num').textContent = `Question ${currentQ + 1} of ${currentQuiz.length}`;
  document.getElementById('quiz-question').textContent = q.q;
  document.getElementById('quiz-progress-fill').style.width = `${(currentQ / currentQuiz.length) * 100}%`;

  const optContainer = document.getElementById('quiz-options');
  optContainer.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];

  q.opts.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'quiz-option fade-up';
    div.style.animationDelay = `${i * 0.08}s`;
    div.style.animationFillMode = 'both';
    div.innerHTML = `<span class="opt-letter">${letters[i]}</span> ${opt}`;
    div.onclick = () => selectAnswer(i, div);
    optContainer.appendChild(div);
  });

  document.getElementById('quiz-next-btn').style.display = 'none';
  document.getElementById('quiz-explanation').style.display = 'none';
  answered = false;
}

function selectAnswer(idx, el) {
  if (answered) return;
  answered = true;

  const q = currentQuiz[currentQ];
  const opts = document.querySelectorAll('.quiz-option');

  opts.forEach((o, i) => {
    if (i === q.correct) o.classList.add('correct');
    else if (i === idx && idx !== q.correct) o.classList.add('wrong');
  });

  if (idx === q.correct) {
    score++;
    showToast('✅ Correct!');
  } else {
    showToast('❌ Not quite — see the explanation below.');
  }

  const expEl = document.getElementById('quiz-explanation');
  expEl.style.display = 'block';
  expEl.innerHTML = `<strong>Explanation:</strong> ${q.explanation}`;
  document.getElementById('quiz-next-btn').style.display = 'flex';
}

function nextQuestion() {
  currentQ++;
  if (currentQ >= currentQuiz.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

function showResults() {
  const pct = Math.round((score / currentQuiz.length) * 100);
  let grade = pct >= 80 ? '🏆 Excellent!' : pct >= 60 ? '👍 Good job!' : '📚 Keep studying!';

  document.getElementById('quiz-result-score').textContent = `${score}/${currentQuiz.length}`;
  document.getElementById('quiz-result-pct').textContent = `${pct}%`;
  document.getElementById('quiz-result-grade').textContent = grade;
  document.getElementById('quiz-questions').style.display = 'none';
  document.getElementById('quiz-results').style.display = 'block';

  // Update analysis data
  updateAnalysis(quizSubject, pct);
}

// ── ANALYSIS TRACKING ──
let analysisData = {
  maths: [72, 78, 65, 85, 80],
  science: [60, 70, 75, 80, 85],
  english: [88, 85, 90, 88, 92],
  setswana: [75, 80, 78, 85, 90]
};

function updateAnalysis(subject, score) {
  if (analysisData[subject]) {
    analysisData[subject].push(score);
  }
  renderAnalysis();
}

function renderAnalysis() {
  const subjects = ['maths', 'science', 'english', 'setswana'];
  subjects.forEach(subj => {
    const scores = analysisData[subj];
    const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    const el = document.getElementById(`analysis-${subj}`);
    if (el) el.textContent = `${avg}%`;

    const barEl = document.getElementById(`bar-${subj}`);
    if (barEl) barEl.style.width = `${avg}%`;
  });
}

// ── CONTENT TABS ──
function switchTab(subject, tab) {
  document.querySelectorAll(`[data-subject="${subject}"] .tab-btn`).forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  document.querySelectorAll(`[data-subject="${subject}"] .tab-panel`).forEach(panel => {
    panel.style.display = panel.dataset.tab === tab ? 'block' : 'none';
  });
}

// ── PLAN SELECTION ──
function selectPlan(plan) {
  if (!currentUser) {
    showPage('register');
    showToast('Please create an account first!');
    return;
  }
  currentUser.plan = plan;
  showToast(`✅ ${plan} plan selected! You're all set.`);
  setTimeout(() => showPage('dashboard'), 1000);
}

// ── INIT ──
window.addEventListener('DOMContentLoaded', () => {
  // Try restoring session
  const saved = localStorage.getItem('edubw_user');
  if (saved) {
    try {
      currentUser = JSON.parse(saved);
    } catch(e) {}
  }

  showPage('home');

  // Animate progress bars in hero
  setTimeout(() => {
    document.querySelectorAll('.progress-fill').forEach(bar => {
      const target = bar.dataset.width;
      if (target) bar.style.width = target;
    });
  }, 500);

  // Render analysis on load
  renderAnalysis();
});

// Expose globally
window.showPage = showPage;
window.selectType = selectType;
window.handleRegister = handleRegister;
window.handleLogin = handleLogin;
window.startQuiz = startQuiz;
window.nextQuestion = nextQuestion;
window.selectAnswer = selectAnswer;
window.selectPlan = selectPlan;
window.switchTab = switchTab;
window.updateDashboard = updateDashboard;
