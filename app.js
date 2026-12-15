// Sadiye Nur Sağlam - Kişisel Portfolyo Uygulaması JS

const DEFAULT_PROFILE = {
  name: "Sadiye Nur Sağlam",
  city: "Gaziantep",
  highSchool: "Yeşilevler Borsa İstanbul Anadolu Lisesi",
  university: "Zonguldak Devrek Bülent Ecevit Üniversitesi",
  department: "Bilişim Sistemleri ve Teknolojileri (1. Sınıf)",
  goal: "Eğitimime sıfırdan başlayarak kendimi daha iyi yerlere taşımayı hedefleyen bir üniversite öğrencisi.",
  motto: "Merakla başlayan her yolculuk yeni bir şey üretme cesaretiyle anlam kazanır.",
  courses: ["Algoritma", "Python", "Web Tasarım", "Yazılım Geliştirme"],
  skills: [
    { name: "HTML & CSS (Başlangıç)", level: 32 },
    { name: "Algoritma & Problem Çözme", level: 40 },
    { name: "Python (Giriş / Öğrenme)", level: 35 },
    { name: "Web Tasarım & Yazılım Geliştirme", level: 30 }
  ],
  hobbies: [
    "Müzik dinlemek",
    "Film izlemek",
    "Yürüyüş yapmak",
    "Kitap okumak",
    "Yeni şeyler keşfetmek"
  ],
  email: "sadiyenursaglam@gmail.com",
  linkedin: "https://www.linkedin.com/in/sadiye-nur-sa%C4%9Flam-5009ab42b",
  photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
};

const STORAGE_KEYS = {
  profile: "sadiye_portfolio_profile_v1",
  leaderboard: "sadiye_portfolio_leaderboard_v1",
  messages: "sadiye_portfolio_short_messages_v1",
  chat: "sadiye_portfolio_chat_v1",
  user: "sadiye_portfolio_member_v1"
};

function loadProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.profile));
    return saved ? { ...DEFAULT_PROFILE, ...saved } : { ...DEFAULT_PROFILE };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

let profile = loadProfile();

function saveProfile() {
  localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
}

// Menü Sekmeleri ve Dinamik Renk Geçişleri
const TAB_META = {
  home: { title: "Ana Sayfa", kicker: "Kişisel Portfolyo" },
  about: { title: "Hakkımda", kicker: "Kimlik, Motto ve Hobiler" },
  education: { title: "Eğitim ve Beceriler", kicker: "Akademik Yolculuk ve Yazılım" },
  games: { title: "Oyunlar ve Yarışma", kicker: "Ders Odaklı Etkileşimli Yarışmalar" },
  community: { title: "Topluluk ve İletişim", kicker: "Sohbet, Mesaj ve Bağlantılar" }
};

function switchTab(tabName) {
  if (!TAB_META[tabName]) tabName = "home";
  document.body.setAttribute("data-tab", tabName);

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === "panel-" + tabName);
  });

  const navMenu = document.getElementById("navMenu");
  if (navMenu) navMenu.classList.remove("open");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Profil Bilgilerini Ekrana Basma
function renderProfile() {
  document.querySelectorAll("[data-bind='name']").forEach((el) => (el.textContent = profile.name));
  document.querySelectorAll("[data-bind='city']").forEach((el) => (el.textContent = profile.city));
  document.querySelectorAll("[data-bind='highSchool']").forEach((el) => (el.textContent = profile.highSchool));
  document.querySelectorAll("[data-bind='university']").forEach((el) => (el.textContent = profile.university));
  document.querySelectorAll("[data-bind='department']").forEach((el) => (el.textContent = profile.department));
  document.querySelectorAll("[data-bind='goal']").forEach((el) => (el.textContent = profile.goal));
  document.querySelectorAll("[data-bind='motto']").forEach((el) => (el.textContent = `"${profile.motto}"`));
  document.querySelectorAll("[data-bind='email']").forEach((el) => {
    el.textContent = profile.email;
    if (el.tagName === "A") el.href = "mailto:" + profile.email;
  });
  document.querySelectorAll("[data-bind='linkedin']").forEach((el) => {
    if (el.tagName === "A") el.href = profile.linkedin;
  });

  document.querySelectorAll("[data-bind='photo']").forEach((img) => {
    img.src = profile.photo || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80";
    img.alt = profile.name + " profil fotoğrafı";
  });

  // Eğitim kurs etiketleri
  const coursesWrap = document.getElementById("coursesList");
  if (coursesWrap) {
    coursesWrap.innerHTML = profile.courses
      .map((c) => `<span class="pill" style="color: var(--text-main); border-color: color-mix(in srgb, var(--accent) 40%, var(--border-subtle));">${escapeHtml(c)}</span>`)
      .join("");
  }

  // Beceriler ilerleme çubukları
  const skillsWrap = document.getElementById("skillsList");
  if (skillsWrap) {
    skillsWrap.innerHTML = profile.skills
      .map(
        (s) => `
        <div class="skill-row">
          <div class="skill-top">
            <span>${escapeHtml(s.name)}</span>
            <span class="mono" style="color: var(--accent);">%${s.level}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${s.level}%;"></div>
          </div>
        </div>`
      )
      .join("");
  }

  // Hobiler listesi
  const hobbiesWrap = document.getElementById("hobbiesList");
  if (hobbiesWrap) {
    hobbiesWrap.innerHTML = profile.hobbies
      .map((h) => `<span class="pill">✦ ${escapeHtml(h)}</span>`)
      .join("");
  }

  // Düzenleme formunu doldur
  const nameInput = document.getElementById("editName");
  const goalInput = document.getElementById("editGoal");
  const mottoInput = document.getElementById("editMotto");
  const hobbiesInput = document.getElementById("editHobbies");
  if (nameInput) nameInput.value = profile.name;
  if (goalInput) goalInput.value = profile.goal;
  if (mottoInput) mottoInput.value = profile.motto;
  if (hobbiesInput) hobbiesInput.value = profile.hobbies.join(", ");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Profil Formu ve Fotoğraf Yükleme
function initProfileEditor() {
  const form = document.getElementById("profileForm");
  const photoFile = document.getElementById("photoUpload");

  if (photoFile) {
    photoFile.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        profile.photo = reader.result;
        saveProfile();
        renderProfile();
        showToast("Profil fotoğrafı güncellendi!");
      };
      reader.readAsDataURL(file);
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      profile.name = document.getElementById("editName").value.trim() || profile.name;
      profile.goal = document.getElementById("editGoal").value.trim() || profile.goal;
      profile.motto = document.getElementById("editMotto").value.trim() || profile.motto;
      const hobRaw = document.getElementById("editHobbies").value.trim();
      if (hobRaw) {
        profile.hobbies = hobRaw.split(",").map((x) => x.trim()).filter(Boolean);
      }
      saveProfile();
      renderProfile();
      showToast("Bilgileriniz kaydedildi!");
    });
  }
}

function resetProfileDefaults() {
  profile = { ...DEFAULT_PROFILE };
  saveProfile();
  renderProfile();
  showToast("Varsayılan bilgilere dönüldü.");
}

// ---------------- OYUNLAR VE YARIŞMA ----------------
const TABU_CARDS = [
  { word: "ALGORİTMA", taboo: ["Adım", "Çözüm", "Akış", "Mantık", "Sıralama"] },
  { word: "DEĞİŞKEN", taboo: ["Veri", "Değer", "Bellek", "Atama", "İsim"] },
  { word: "DÖNGÜ (LOOP)", taboo: ["Tekrar", "For", "While", "Koşul", "Sayaç"] },
  { word: "HTML", taboo: ["Etiket", "Sayfa", "Web", "Tarayıcı", "Başlık"] },
  { word: "CSS", taboo: ["Renk", "Stil", "Tasarım", "Flexbox", "Görünüm"] },
  { word: "FONKSİYON", taboo: ["Parametre", "Return", "Çağrı", "Blok", "Kod"] }
];

const QUIZ_QUESTIONS = [
  {
    q: "HTML'de sayfa gövdesini temsil eden temel etiket hangisidir?",
    options: ["<body>", "<header>", "<section>", "<style>"],
    ans: 0
  },
  {
    q: "CSS'te metin rengini değiştirmek için kullanılan özellik hangisidir?",
    options: ["font-size", "color", "margin", "display"],
    ans: 1
  },
  {
    q: "Algoritmalarda bir koşul doğru olduğu sürece işlemleri tekrarlayan yapı hangisidir?",
    options: ["Değişken", "Döngü", "Yorum satırı", "Sabit"],
    ans: 1
  },
  {
    q: "Python'da ekrana çıktı yazdırmak için kullanılan yerleşik fonksiyon hangisidir?",
    options: ["echo()", "console.log()", "print()", "write()"],
    ans: 2
  }
];

const ALGO_CHALLENGES = [
  {
    title: "Çay Demleme Algoritması Adımlarını Sırala",
    correctOrder: [
      "1. Suyu kaynatmak için kettle veya çaydanlığa koy.",
      "2. Su kaynayınca demliğe çay ve sıcak su ekle.",
      "3. Çayın demlenmesi için uygun süre bekle.",
      "4. Demlenen çayı bardağa doldur ve servis et."
    ]
  },
  {
    title: "Bir Sayının Çift mi Tek mi Olduğunu Bulan Algoritma",
    correctOrder: [
      "1. Kullanıcıdan bir tam sayı (n) al.",
      "2. Sayının 2'ye bölümünden kalanı (n % 2) hesapla.",
      "3. Kalan 0 ise ekrana 'Çift sayı' yazdır.",
      "4. Kalan 0 değilse ekrana 'Tek sayı' yazdır."
    ]
  }
];

let gameState = {
  activeGame: "tabu",
  score: 0,
  timeLeft: 60,
  timerId: null,
  tabuIndex: 0,
  quizIndex: 0,
  quizAnswered: false,
  algoChallengeIndex: 0,
  algoCurrent: []
};

function loadLeaderboard() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEYS.leaderboard));
    if (Array.isArray(data) && data.length) return data;
  } catch {}
  return [
    { player: "Sadiye Nur", game: "Bilişim Tabu", score: 120 },
    { player: "Bilişim 1. Sınıf", game: "Kod Bilgi Yarışması", score: 90 },
    { player: "Algoritma Dostu", game: "Algoritma Sıralama", score: 80 }
  ];
}

let leaderboard = loadLeaderboard();

function renderLeaderboard() {
  const tbody = document.getElementById("leaderboardBody");
  if (!tbody) return;
  const sorted = [...leaderboard].sort((a, b) => b.score - a.score).slice(0, 8);
  tbody.innerHTML = sorted
    .map(
      (row, i) => `
      <tr>
        <td class="mono">#${i + 1}</td>
        <td><strong>${escapeHtml(row.player)}</strong></td>
        <td><span class="pill">${escapeHtml(row.game)}</span></td>
        <td class="mono" style="color: var(--accent); font-weight: 700;">${row.score} puan</td>
      </tr>`
    )
    .join("");
}

function saveScoreToLeaderboard() {
  const nameEl = document.getElementById("playerNickInput");
  const player = (nameEl && nameEl.value.trim()) || "Misafir Oyuncu";
  const gameNames = {
    tabu: "Bilişim Tabu",
    quiz: "Kod Bilgi Yarışması",
    algo: "Algoritma Sıralama"
  };
  leaderboard.push({
    player,
    game: gameNames[gameState.activeGame] || "Yarışma",
    score: gameState.score
  });
  localStorage.setItem(STORAGE_KEYS.leaderboard, JSON.stringify(leaderboard));
  renderLeaderboard();
  showToast(`${player} için ${gameState.score} puan liderlik tablosuna eklendi!`);
}

function startGameTimer() {
  clearInterval(gameState.timerId);
  gameState.timeLeft = 60;
  updateGameHud();
  gameState.timerId = setInterval(() => {
    gameState.timeLeft -= 1;
    updateGameHud();
    if (gameState.timeLeft <= 0) {
      clearInterval(gameState.timerId);
      showToast(`Süre doldu! Toplam puanın: ${gameState.score}`);
    }
  }, 1000);
}

function updateGameHud() {
  const scoreEl = document.getElementById("gameScore");
  const timeEl = document.getElementById("gameTimer");
  if (scoreEl) scoreEl.textContent = gameState.score;
  if (timeEl) timeEl.textContent = gameState.timeLeft + " sn";
}

function selectGame(gameKey) {
  gameState.activeGame = gameKey;
  document.querySelectorAll("[data-game-btn]").forEach((btn) => {
    btn.classList.toggle("btn-primary", btn.dataset.gameBtn === gameKey);
    btn.classList.toggle("btn-secondary", btn.dataset.gameBtn !== gameKey);
  });
  startGameTimer();
  renderActiveGame();
}

function renderActiveGame() {
  const area = document.getElementById("gameStage");
  if (!area) return;

  if (gameState.activeGame === "tabu") {
    const card = TABU_CARDS[gameState.tabuIndex % TABU_CARDS.length];
    area.innerHTML = `
      <div class="card">
        <div class="section-kicker">60 Saniyelik Yarışma • Bilişim Tabu</div>
        <p class="section-desc">Yasaklı kelimeleri kullanmadan anlat ve takımına puan kazandır!</p>
        <div class="tabu-target-word">${escapeHtml(card.word)}</div>
        <div class="forbidden-list">
          ${card.taboo.map((w) => `<span class="forbidden-tag">🚫 ${escapeHtml(w)}</span>`).join("")}
        </div>
        <div class="btn-row" style="justify-content: center;">
          <button type="button" class="btn btn-primary" onclick="tabuAction('correct')">✓ Bildim (+20)</button>
          <button type="button" class="btn btn-secondary" onclick="tabuAction('pass')">↷ Pas (-5)</button>
          <button type="button" class="btn btn-secondary" onclick="tabuAction('taboo')">✕ Yasaklı Kelime (-10)</button>
        </div>
      </div>`;
  } else if (gameState.activeGame === "quiz") {
    const item = QUIZ_QUESTIONS[gameState.quizIndex % QUIZ_QUESTIONS.length];
    gameState.quizAnswered = false;
    area.innerHTML = `
      <div class="card">
        <div class="section-kicker">Kod & Temel Bilişim Bilgi Yarışması</div>
        <h3 style="font-size: 1.1rem; margin-bottom: 1rem;">Soru ${gameState.quizIndex + 1}: ${escapeHtml(item.q)}</h3>
        <div>
          ${item.options
            .map(
              (opt, idx) =>
                `<button type="button" class="quiz-option" id="quizOpt-${idx}" onclick="answerQuiz(${idx})">${escapeHtml(opt)}</button>`
            )
            .join("")}
        </div>
        <div class="mt-2" style="display:flex; justify-content:space-between; align-items:center;">
          <span id="quizFeedback" class="section-desc"></span>
          <button type="button" class="btn btn-secondary btn-sm" onclick="nextQuizQuestion()">Sonraki Soru →</button>
        </div>
      </div>`;
  } else if (gameState.activeGame === "algo") {
    const ch = ALGO_CHALLENGES[gameState.algoChallengeIndex % ALGO_CHALLENGES.length];
    if (!gameState.algoCurrent.length) {
      gameState.algoCurrent = [...ch.correctOrder].sort(() => Math.random() - 0.5);
    }
    area.innerHTML = `
      <div class="card">
        <div class="section-kicker">Algoritma Adımlarını Sıralama Yarışması</div>
        <h3 style="font-size: 1.08rem; margin-bottom: 0.85rem;">${escapeHtml(ch.title)}</h3>
        <div>
          ${gameState.algoCurrent
            .map(
              (step, idx) => `
              <div class="algo-step">
                <span>${escapeHtml(step)}</span>
                <div style="display:flex; gap:0.3rem;">
                  <button type="button" class="btn btn-secondary btn-sm" onclick="moveAlgoStep(${idx}, -1)" ${idx === 0 ? "disabled" : ""}>↑</button>
                  <button type="button" class="btn btn-secondary btn-sm" onclick="moveAlgoStep(${idx}, 1)" ${idx === gameState.algoCurrent.length - 1 ? "disabled" : ""}>↓</button>
                </div>
              </div>`
            )
            .join("")}
        </div>
        <div class="btn-row mt-2">
          <button type="button" class="btn btn-primary" onclick="checkAlgoOrder()">Sıralamayı Kontrol Et (+30)</button>
          <button type="button" class="btn btn-secondary" onclick="switchAlgoChallenge()">Yeni Algoritma</button>
        </div>
        <p id="algoFeedback" class="section-desc mt-2"></p>
      </div>`;
  }
}

function tabuAction(type) {
  if (type === "correct") gameState.score += 20;
  if (type === "pass") gameState.score = Math.max(0, gameState.score - 5);
  if (type === "taboo") gameState.score = Math.max(0, gameState.score - 10);
  gameState.tabuIndex += 1;
  updateGameHud();
  renderActiveGame();
}

function answerQuiz(choiceIdx) {
  if (gameState.quizAnswered) return;
  gameState.quizAnswered = true;
  const item = QUIZ_QUESTIONS[gameState.quizIndex % QUIZ_QUESTIONS.length];
  const fb = document.getElementById("quizFeedback");
  item.options.forEach((_, idx) => {
    const btn = document.getElementById("quizOpt-" + idx);
    if (!btn) return;
    if (idx === item.ans) btn.classList.add("correct");
    else if (idx === choiceIdx) btn.classList.add("wrong");
  });
  if (choiceIdx === item.ans) {
    gameState.score += 25;
    updateGameHud();
    if (fb) fb.textContent = "Doğru cevap! +25 puan kazandın.";
  } else if (fb) {
    fb.textContent = "Yanlış seçim. Doğru seçenek yeşil ile işaretlendi.";
  }
}

function nextQuizQuestion() {
  gameState.quizIndex += 1;
  renderActiveGame();
}

function moveAlgoStep(index, delta) {
  const target = index + delta;
  if (target < 0 || target >= gameState.algoCurrent.length) return;
  const copy = [...gameState.algoCurrent];
  [copy[index], copy[target]] = [copy[target], copy[index]];
  gameState.algoCurrent = copy;
  renderActiveGame();
}

function checkAlgoOrder() {
  const ch = ALGO_CHALLENGES[gameState.algoChallengeIndex % ALGO_CHALLENGES.length];
  const fb = document.getElementById("algoFeedback");
  const isExact = gameState.algoCurrent.every((val, i) => val === ch.correctOrder[i]);
  if (isExact) {
    gameState.score += 30;
    updateGameHud();
    if (fb) fb.textContent = "Harika! Tüm adımlar doğru sırada. +30 puan eklendi!";
  } else if (fb) {
    fb.textContent = "Henüz tam doğru sırada değil; oklarla adımların yerini değiştirip tekrar dene.";
  }
}

function switchAlgoChallenge() {
  gameState.algoChallengeIndex += 1;
  gameState.algoCurrent = [];
  renderActiveGame();
}

// ---------------- KISA MESAJ & TOPLULUK SOHBETİ ----------------
function loadShortMessages() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.messages)) || [];
  } catch {
    return [];
  }
}

function renderShortMessages() {
  const list = document.getElementById("shortMessagesList");
  if (!list) return;
  const msgs = loadShortMessages();
  if (!msgs.length) {
    list.innerHTML = `<p class="section-desc" style="font-size:0.84rem;">Henüz kısa not bırakılmadı. İlk notu sen yazabilirsin.</p>`;
    return;
  }
  list.innerHTML = msgs
    .slice()
    .reverse()
    .map(
      (m) => `
      <div class="chat-msg">
        <div class="chat-meta">
          <strong>${escapeHtml(m.sender)}</strong>
          <span>${escapeHtml(m.time)}</span>
        </div>
        <div>${escapeHtml(m.text)}</div>
      </div>`
    )
    .join("");
}

function initShortMessageForm() {
  const form = document.getElementById("shortMessageForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const sender = document.getElementById("msgSender").value.trim() || "Ziyaretçi";
    const text = document.getElementById("msgBody").value.trim();
    if (!text) return;
    const msgs = loadShortMessages();
    msgs.push({
      sender,
      text,
      time: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })
    });
    localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(msgs));
    document.getElementById("msgBody").value = "";
    renderShortMessages();
    showToast("Kısa mesajın kaydedildi!");
  });
}

function getMemberName() {
  return localStorage.getItem(STORAGE_KEYS.user) || "";
}

function setMemberLogin() {
  const input = document.getElementById("memberNickInput");
  const nick = (input && input.value.trim()) || "";
  if (!nick) {
    showToast("Lütfen bir üye/takma ad gir.");
    return;
  }
  localStorage.setItem(STORAGE_KEYS.user, nick);
  renderMemberStatus();
  showToast(`Hoş geldin, ${nick}! Artık sohbete katılabilirsin.`);
}

function logoutMember() {
  localStorage.removeItem(STORAGE_KEYS.user);
  renderMemberStatus();
}

function renderMemberStatus() {
  const nick = getMemberName();
  const statusEl = document.getElementById("memberStatusText");
  const loginBox = document.getElementById("memberLoginBox");
  const activeBox = document.getElementById("memberActiveBox");
  if (statusEl) {
    statusEl.textContent = nick ? `Giriş yapıldı: ${nick}` : "Misafir modundasın — sohbet yazmak için üye/takma ad gir.";
  }
  if (loginBox) loginBox.style.display = nick ? "none" : "flex";
  if (activeBox) activeBox.style.display = nick ? "flex" : "none";
}

function loadChatMessages() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.chat));
    if (Array.isArray(saved) && saved.length) return saved;
  } catch {}
  return [
    {
      author: "Sadiye Nur Sağlam",
      text: "Selam! Bilişim Sistemleri ve Teknolojileri sohbet alanına hoş geldiniz. Algoritma, Python veya dersler hakkında konuşabiliriz.",
      time: "Şimdi"
    }
  ];
}

function renderChatMessages() {
  const box = document.getElementById("communityChatBox");
  if (!box) return;
  const me = getMemberName();
  const msgs = loadChatMessages();
  box.innerHTML = msgs
    .map((m) => {
      const isMine = me && m.author === me;
      return `
        <div class="chat-msg ${isMine ? "mine" : ""}">
          <div class="chat-meta">
            <strong>${escapeHtml(m.author)}</strong>
            <span>${escapeHtml(m.time)}</span>
          </div>
          <div>${escapeHtml(m.text)}</div>
        </div>`;
    })
    .join("");
  box.scrollTop = box.scrollHeight;
}

function sendCommunityChat(e) {
  if (e) e.preventDefault();
  const me = getMemberName();
  if (!me) {
    showToast("Sohbete mesaj göndermek için önce üye adı girerek giriş yapmalısın.");
    return;
  }
  const input = document.getElementById("communityChatInput");
  const text = (input && input.value.trim()) || "";
  if (!text) return;
  const msgs = loadChatMessages();
  msgs.push({
    author: me,
    text,
    time: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })
  });
  localStorage.setItem(STORAGE_KEYS.chat, JSON.stringify(msgs));
  input.value = "";
  renderChatMessages();
}

// ---------------- SAĞ ALT KİŞİSEL ASİSTAN ----------------
function toggleAssistant() {
  const drawer = document.getElementById("assistantDrawer");
  if (drawer) drawer.classList.toggle("open");
}

function replyAssistant(userText) {
  const q = userText.toLowerCase();

  // Canlı güncelleme komutları
  if (q.startsWith("motto:") || q.includes("mottom şu olsun")) {
    const newMotto = userText.replace(/^(motto:|mottom şu olsun[:\s]*)/i, "").trim();
    if (newMotto) {
      profile.motto = newMotto;
      saveProfile();
      renderProfile();
      return `Mottonu güncelledim: "${newMotto}"`;
    }
  }

  if (q.includes("nereli") || q.includes("memleket") || q.includes("gaziantep")) {
    return `${profile.name}, ${profile.city}li.`;
  }
  if (q.includes("lise") || q.includes("mezun")) {
    return `Lise eğitimini ${profile.highSchool} mezunu olarak tamamladı.`;
  }
  if (q.includes("üniversite") || q.includes("bölüm") || q.includes("devrek") || q.includes("zonguldak") || q.includes("sınıf")) {
    return `${profile.university} bünyesinde ${profile.department} öğrencisi olarak eğitimine devam ediyor.`;
  }
  if (q.includes("hedef") || q.includes("amaç")) {
    return `Hedefi: ${profile.goal}`;
  }
  if (q.includes("motto") || q.includes("söz")) {
    return `Mottosu: "${profile.motto}"`;
  }
  if (q.includes("eğitim") || q.includes("ders") || q.includes("python") || q.includes("algoritma") || q.includes("html") || q.includes("css")) {
    return `Şu anda ${profile.courses.join(", ")} alanlarında eğitimler alıyor; HTML ve CSS seviyesini başlangıç düzeyinde geliştiriyor.`;
  }
  if (q.includes("hobi") || q.includes("seviyor") || q.includes("müzik") || q.includes("kitap") || q.includes("film")) {
    return `Hobileri arasında ${profile.hobbies.join(", ")} yer alıyor.`;
  }
  if (q.includes("iletişim") || q.includes("mail") || q.includes("e-posta") || q.includes("linkedin")) {
    return `E-posta adresi: ${profile.email} — LinkedIn profili ise Topluluk ve İletişim sekmesinde yer alıyor.`;
  }
  if (q.includes("oyun") || q.includes("tabu") || q.includes("yarışma")) {
    return "Oyunlar ve Yarışma sekmesinde 60 saniyelik Bilişim Tabu, Kod Bilgi Yarışması ve Algoritma Sıralama oyunlarını oynayabilir, puanını Liderlik Tablosuna kaydedebilirsin.";
  }

  return `${profile.name} hakkında eğitim, lise, üniversite, bölüm, motto, dersler/HTML-CSS, hobiler, oyunlar veya iletişim hakkında soru sorabilir; ya da "motto: ..." yazarak mottonu anında güncelleyebilirsin.`;
}

function initAssistant() {
  const form = document.getElementById("assistantForm");
  const input = document.getElementById("assistantInput");
  const box = document.getElementById("assistantMessages");
  if (!form || !input || !box) return;

  if (!box.children.length) {
    box.innerHTML = `<div class="assistant-bubble bot">Merhaba! Ben ${escapeHtml(profile.name)} için Kişisel Asistan. Eğitim, hobiler, oyunlar veya iletişim hakkında merak ettiklerini sorabilirsin.</div>`;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    box.innerHTML += `<div class="assistant-bubble user">${escapeHtml(text)}</div>`;
    const ans = replyAssistant(text);
    box.innerHTML += `<div class="assistant-bubble bot">${escapeHtml(ans)}</div>`;
    input.value = "";
    box.scrollTop = box.scrollHeight;
  });
}

function copyEmailAddress() {
  navigator.clipboard?.writeText(profile.email).catch(() => {});
  showToast("E-posta adresi kopyalandı: " + profile.email);
}

function showToast(msg) {
  let toast = document.getElementById("toastBanner");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toastBanner";
    toast.style.cssText = `
      position: fixed;
      left: 50%;
      bottom: 24px;
      transform: translateX(-50%);
      background: #0f172a;
      color: #f8fafc;
      border: 1px solid var(--accent);
      padding: 0.65rem 1.15rem;
      border-radius: 999px;
      font-size: 0.86rem;
      font-weight: 500;
      box-shadow: 0 14px 30px rgba(0,0,0,0.5);
      z-index: 90;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.display = "block";
  clearTimeout(toast._t);
  toast._t = setTimeout(() => {
    toast.style.display = "none";
  }, 2800);
}

// Başlatma
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  const mobileBtn = document.getElementById("mobileMenuBtn");
  if (mobileBtn) {
    mobileBtn.addEventListener("click", () => {
      document.getElementById("navMenu")?.classList.toggle("open");
    });
  }

  renderProfile();
  initProfileEditor();
  startGameTimer();
  renderActiveGame();
  renderLeaderboard();
  initShortMessageForm();
  renderShortMessages();
  renderMemberStatus();
  renderChatMessages();
  initAssistant();
});
