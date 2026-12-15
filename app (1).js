/* ==========================================================================
   Sadiye Nur Sağlam - Etkileşimli Uygulama Mantığı
   ========================================================================== */

(() => {
  const state = {
    lang: localStorage.getItem("sns_lang") || "tr",
    mode: localStorage.getItem("sns_mode") || "dark",
    palette: localStorage.getItem("sns_palette") || "auto",
    activeSection: "home",
    activeChannel: "general"
  };

  const htmlEl = document.documentElement;
  const chatChannel =
    typeof BroadcastChannel !== "undefined"
      ? new BroadcastChannel("sadiye_nur_chat_sync")
      : null;

  /* ------------------------------------------------------------------------
     1. Yardımcı Çeviri & Tema Fonksiyonları
     ------------------------------------------------------------------------ */
  function t(key) {
    return SITE_DATA.translations[state.lang][key] || key;
  }

  function applyTheme() {
    htmlEl.setAttribute("data-theme-mode", state.mode);
    const themeToApply =
      state.palette === "auto" ? state.activeSection : state.palette;
    htmlEl.setAttribute("data-section-theme", themeToApply);

    const modeIcon = document.getElementById("modeIcon");
    if (modeIcon) modeIcon.textContent = state.mode === "dark" ? "☀️" : "🌙";

    document.querySelectorAll(".palette-option").forEach((opt) => {
      opt.classList.toggle("active", opt.dataset.palette === state.palette);
    });
  }

  function applyLanguage() {
    htmlEl.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const val = SITE_DATA.translations[state.lang][key];
      if (val) el.textContent = val;
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    // Placeholders
    const nickInput = document.getElementById("chatNickname");
    const chatInput = document.getElementById("chatInput");
    const assistInput = document.getElementById("assistantInput");
    const cName = document.getElementById("cName");
    const cSubject = document.getElementById("cSubject");
    const cMessage = document.getElementById("cMessage");

    if (state.lang === "tr") {
      if (nickInput) nickInput.placeholder = "Örn: KodGezgini";
      if (chatInput) chatInput.placeholder = "Mesajını yaz...";
      if (assistInput) assistInput.placeholder = "Bir soru sor...";
      if (cName) cName.placeholder = "Adınız...";
      if (cSubject) cSubject.placeholder = "Merhaba...";
      if (cMessage) cMessage.placeholder = "Mesajınızı buraya yazabilirsiniz...";
    } else {
      if (nickInput) nickInput.placeholder = "e.g. CodeExplorer";
      if (chatInput) chatInput.placeholder = "Write a message...";
      if (assistInput) assistInput.placeholder = "Ask a question...";
      if (cName) cName.placeholder = "Your name...";
      if (cSubject) cSubject.placeholder = "Hello...";
      if (cMessage) cMessage.placeholder = "Write your message here...";
    }

    renderSkills();
    renderChatChannelHeader();
    renderChatMessages();
    renderTabooCardIfActive();
    lessonQuiz.render();
    cultureQuiz.render();
    renderAssistantQuickChips();
  }

  function navigateTo(sectionId) {
    state.activeSection = sectionId;

    document.querySelectorAll(".page-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `section-${sectionId}`);
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.section === sectionId);
    });

    // Mobil menüyü kapat
    const mainNav = document.getElementById("mainNav");
    const mobileBtn = document.getElementById("mobileMenuBtn");
    if (mainNav) mainNav.classList.remove("open");
    if (mobileBtn) mobileBtn.setAttribute("aria-expanded", "false");

    applyTheme();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ------------------------------------------------------------------------
     2. Hakkımda - Öğrenme & Yetkinlik Kartları
     ------------------------------------------------------------------------ */
  function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    if (!grid) return;
    grid.innerHTML = "";

    SITE_DATA.skills.forEach((skill) => {
      const card = document.createElement("article");
      card.className = "glass-card skill-card";
      card.innerHTML = `
        <div class="skill-card-head">
          <span class="skill-card-icon">${skill.icon}</span>
          <div>
            <h4>${skill.title[state.lang]}</h4>
            <span class="skill-card-level">${skill.level[state.lang]}</span>
          </div>
        </div>
        <p>${skill.desc[state.lang]}</p>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${skill.percent}%"></div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     3. Oyun 1: Yazılım & Genel Kültür Tabu Oyunu
     ------------------------------------------------------------------------ */
  const taboo = {
    deck: [],
    index: 0,
    score: 0,
    passesLeft: 3,
    timeLeft: 60,
    timerId: null,
    running: false
  };

  function shuffleArray(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function updateTabooHud() {
    document.getElementById("tabooScore").textContent = String(taboo.score);
    document.getElementById("tabooTimer").textContent = `${taboo.timeLeft}s`;
    document.getElementById("tabooPasses").textContent = String(taboo.passesLeft);
    const passBtn = document.getElementById("tabooPassBtn");
    if (passBtn) passBtn.disabled = taboo.passesLeft <= 0;
  }

  function renderTabooCardIfActive() {
    if (!taboo.running || taboo.deck.length === 0) return;
    const card = taboo.deck[taboo.index % taboo.deck.length];
    const data = card[state.lang];

    document.getElementById("tabooCardCat").textContent = data.catLabel;
    document.getElementById("tabooCardCounter").textContent = `${
      (taboo.index % taboo.deck.length) + 1
    } / ${taboo.deck.length}`;
    document.getElementById("tabooMainWord").textContent = data.word;

    const list = document.getElementById("tabooForbiddenList");
    list.innerHTML = "";
    data.forbidden.forEach((word) => {
      const li = document.createElement("li");
      li.textContent = word;
      list.appendChild(li);
    });
  }

  function startTaboo() {
    const category = document.getElementById("tabooCategorySelect").value;
    const filtered =
      category === "all"
        ? SITE_DATA.tabooCards
        : SITE_DATA.tabooCards.filter((c) => c.category === category);

    taboo.deck = shuffleArray(filtered);
    taboo.index = 0;
    taboo.score = 0;
    taboo.passesLeft = 3;
    taboo.timeLeft = 60;
    taboo.running = true;

    document.getElementById("tabooIntro").classList.add("hidden");
    document.getElementById("tabooResult").classList.add("hidden");
    document.getElementById("tabooCardArea").classList.remove("hidden");

    updateTabooHud();
    renderTabooCardIfActive();

    clearInterval(taboo.timerId);
    taboo.timerId = setInterval(() => {
      taboo.timeLeft -= 1;
      updateTabooHud();
      if (taboo.timeLeft <= 0) {
        endTaboo();
      }
    }, 1000);
  }

  function endTaboo() {
    clearInterval(taboo.timerId);
    taboo.running = false;
    document.getElementById("tabooCardArea").classList.add("hidden");
    document.getElementById("tabooResult").classList.remove("hidden");

    const summaryEl = document.getElementById("tabooResultSummary");
    summaryEl.textContent =
      state.lang === "tr"
        ? `Harika bir turdu! Toplam skorun: ${taboo.score} puan.`
        : `Great round! Your final score: ${taboo.score} points.`;
  }

  function nextTabooCard(deltaScore, isPass = false) {
    if (!taboo.running) return;
    if (isPass) {
      if (taboo.passesLeft <= 0) return;
      taboo.passesLeft -= 1;
    } else {
      taboo.score += deltaScore;
    }
    taboo.index += 1;
    updateTabooHud();
    renderTabooCardIfActive();
  }

  /* ------------------------------------------------------------------------
     4. Oyun 2 & 3: Tekrar Kullanılabilir Bilgi Yarışması Motoru
     ------------------------------------------------------------------------ */
  function createQuizEngine(containerId, getQuestions) {
    const quiz = {
      index: 0,
      score: 0,
      answered: false,
      selectedOption: null,
      finished: false,

      reset() {
        quiz.index = 0;
        quiz.score = 0;
        quiz.answered = false;
        quiz.selectedOption = null;
        quiz.finished = false;
        quiz.render();
      },

      render() {
        const container = document.getElementById(containerId);
        if (!container) return;

        const questions = getQuestions();
        if (quiz.finished) {
          const title =
            state.lang === "tr" ? "Yarışma Tamamlandı!" : "Quiz Completed!";
          const desc =
            state.lang === "tr"
              ? `${questions.length} sorudan ${quiz.score} tanesini doğru bildin!`
              : `You answered ${quiz.score} out of ${questions.length} questions correctly!`;
          const btnText =
            state.lang === "tr" ? "Yeniden Başla" : "Play Again";

          container.innerHTML = `
            <div class="quiz-summary">
              <div class="result-emoji">🎉</div>
              <h3>${title}</h3>
              <p>${desc}</p>
              <button class="btn btn-primary" data-quiz-restart="${containerId}">${btnText}</button>
            </div>
          `;
          container
            .querySelector(`[data-quiz-restart="${containerId}"]`)
            .addEventListener("click", () => quiz.reset());
          return;
        }

        const item = questions[quiz.index][state.lang];
        const progress = ((quiz.index + (quiz.answered ? 1 : 0)) / questions.length) * 100;
        const qCounterText =
          state.lang === "tr"
            ? `Soru ${quiz.index + 1} / ${questions.length}`
            : `Question ${quiz.index + 1} / ${questions.length}`;
        const scoreText =
          state.lang === "tr" ? `Skor: ${quiz.score}` : `Score: ${quiz.score}`;

        container.innerHTML = `
          <div class="quiz-header">
            <span>${qCounterText}</span>
            <strong>${scoreText}</strong>
          </div>
          <div class="quiz-progress-bar">
            <div class="quiz-progress-fill" style="width: ${progress}%"></div>
          </div>
          <h3 class="quiz-question">${item.q}</h3>
          <div class="quiz-options"></div>
          <div class="quiz-explanation ${quiz.answered ? "" : "hidden"}">${item.exp}</div>
          <div class="quiz-footer">
            <button class="btn btn-primary ${quiz.answered ? "" : "hidden"}" data-quiz-next="${containerId}">
              ${
                quiz.index + 1 === questions.length
                  ? state.lang === "tr"
                    ? "Sonucu Gör"
                    : "See Results"
                  : state.lang === "tr"
                  ? "Sonraki Soru →"
                  : "Next Question →"
              }
            </button>
          </div>
        `;

        const optionsWrap = container.querySelector(".quiz-options");
        item.options.forEach((optText, idx) => {
          const btn = document.createElement("button");
          btn.className = "quiz-option-btn";
          btn.textContent = optText;
          btn.disabled = quiz.answered;

          if (quiz.answered) {
            if (idx === item.answer) btn.classList.add("correct");
            else if (idx === quiz.selectedOption) btn.classList.add("wrong");
          }

          btn.addEventListener("click", () => {
            if (quiz.answered) return;
            quiz.answered = true;
            quiz.selectedOption = idx;
            if (idx === item.answer) quiz.score += 1;
            quiz.render();
          });

          optionsWrap.appendChild(btn);
        });

        const nextBtn = container.querySelector(`[data-quiz-next="${containerId}"]`);
        if (nextBtn) {
          nextBtn.addEventListener("click", () => {
            if (quiz.index + 1 >= questions.length) {
              quiz.finished = true;
            } else {
              quiz.index += 1;
              quiz.answered = false;
              quiz.selectedOption = null;
            }
            quiz.render();
          });
        }
      }
    };

    return quiz;
  }

  const lessonQuiz = createQuizEngine(
    "lessonQuizContainer",
    () => SITE_DATA.lessonQuiz
  );
  const cultureQuiz = createQuizEngine(
    "cultureQuizContainer",
    () => SITE_DATA.cultureQuiz
  );

  /* ------------------------------------------------------------------------
     5. Sohbet Odası & Doğrudan Mesaj Panosu
     ------------------------------------------------------------------------ */
  const STORAGE_CHAT_KEY = "sns_chat_messages_v1";

  function loadStoredMessages() {
    try {
      const raw = localStorage.getItem(STORAGE_CHAT_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveStoredMessages(map) {
    localStorage.setItem(STORAGE_CHAT_KEY, JSON.stringify(map));
  }

  function getChannelMessages(channel) {
    const starter = (SITE_DATA.initialChat[channel] || []).map((msg) => ({
      author: msg.author,
      role: msg.role,
      time: msg.time,
      text: msg.text[state.lang],
      isSelf: false
    }));
    const custom = loadStoredMessages()[channel] || [];
    return [...starter, ...custom];
  }

  function renderChatChannelHeader() {
    const titleEl = document.getElementById("activeChannelTitle");
    const descEl = document.getElementById("activeChannelDesc");
    if (!titleEl || !descEl) return;

    const map = {
      general: { name: t("chGeneral"), desc: t("chGeneralDesc"), prefix: "#" },
      coding: { name: t("chCoding"), desc: t("chCodingDesc"), prefix: "#" },
      games: { name: t("chGames"), desc: t("chGamesDesc"), prefix: "#" },
      toSadiye: { name: t("chSadiye"), desc: t("chSadiyeDesc"), prefix: "💌" }
    };

    const info = map[state.activeChannel] || map.general;
    titleEl.textContent = `${info.prefix} ${info.name}`;
    descEl.textContent = info.desc;
  }

  function renderChatMessages() {
    const listEl = document.getElementById("chatMessages");
    if (!listEl) return;

    const currentNick = (
      document.getElementById("chatNickname").value || ""
    ).trim();
    const messages = getChannelMessages(state.activeChannel);
    listEl.innerHTML = "";

    messages.forEach((msg) => {
      const isMine =
        msg.isSelf || (currentNick && msg.author === currentNick && msg.role === "Ziyaretçi");
      const item = document.createElement("div");
      item.className = `chat-msg ${isMine ? "self" : ""}`;

      const meta = document.createElement("div");
      meta.className = "chat-msg-meta";

      const authorSpan = document.createElement("span");
      authorSpan.className = "chat-msg-author";
      authorSpan.textContent = msg.author;

      const roleSpan = document.createElement("span");
      roleSpan.className = "chat-msg-role";
      roleSpan.textContent =
        state.lang === "en" && msg.role === "Site Sahibi"
          ? "Host"
          : state.lang === "en" && msg.role === "Misafir"
          ? "Visitor"
          : msg.role;

      const timeSpan = document.createElement("span");
      timeSpan.className = "chat-msg-time";
      timeSpan.textContent = msg.time;

      meta.append(authorSpan, roleSpan, timeSpan);

      const textP = document.createElement("p");
      textP.className = "chat-msg-text";
      textP.textContent = msg.text;

      item.append(meta, textP);
      listEl.appendChild(item);
    });

    listEl.scrollTop = listEl.scrollHeight;
  }

  function postChatMessage(channel, authorName, text) {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
    const stored = loadStoredMessages();
    if (!stored[channel]) stored[channel] = [];

    const cleanAuthor =
      authorName.trim() ||
      (state.lang === "tr" ? "Misafir" : "Guest");

    stored[channel].push({
      author: cleanAuthor,
      role: state.lang === "tr" ? "Ziyaretçi" : "Visitor",
      time: timeStr,
      text: text.trim(),
      isSelf: true
    });

    saveStoredMessages(stored);
    if (chatChannel) {
      chatChannel.postMessage({ type: "chat_updated", channel });
    }
    renderChatMessages();
  }

  /* ------------------------------------------------------------------------
     6. Ziyaretçi Yardımcı Asistanı (NurBot)
     ------------------------------------------------------------------------ */
  function appendAssistantMessage(text, isUser = false, action = null) {
    const wrap = document.getElementById("assistantMessages");
    if (!wrap) return;

    const bubble = document.createElement("div");
    bubble.className = isUser ? "user-msg" : "bot-msg";
    bubble.textContent = text;

    if (action && !isUser) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bot-action-btn";
      btn.textContent = action.label;
      btn.addEventListener("click", action.handler);
      bubble.appendChild(document.createElement("br"));
      bubble.appendChild(btn);
    }

    wrap.appendChild(bubble);
    wrap.scrollTop = wrap.scrollHeight;
  }

  function renderAssistantQuickChips() {
    const container = document.getElementById("assistantQuickChips");
    if (!container) return;
    container.innerHTML = "";

    SITE_DATA.assistant.chips[state.lang].forEach((chip) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quick-chip";
      btn.textContent = chip.label;
      btn.addEventListener("click", () => handleAssistantQuery(chip.label, chip.query));
      container.appendChild(btn);
    });
  }

  function handleAssistantQuery(displayText, customQuery = null) {
    const q = (customQuery || displayText).toLowerCase();
    appendAssistantMessage(displayText, true);

    setTimeout(() => {
      const isTr = state.lang === "tr";

      if (q.includes("kim") || q.includes("who") || q.includes("sadiye") || q.includes("antep") || q.includes("okul") || q.includes("üniversite") || q.includes("lise")) {
        appendAssistantMessage(
          isTr
            ? "Sadiye Nur Sağlam Antepli, Yeşievler Borsa İstanbul Anadolu Lisesi mezunu ve şu an Zonguldak Devrek Bülent Ecevit Üniversitesi 1. sınıf öğrencisi! Sıfırdan yazılım öğreniyor."
            : "Sadiye Nur Sağlam is from Gaziantep, graduated from Yeşievler Borsa İstanbul Anatolian High School, and is currently a freshman at Zonguldak Devrek Bülent Ecevit University!",
          false,
          {
            label: isTr ? "Hakkımda Sayfasına Git →" : "Go to About Page →",
            handler: () => navigateTo("about")
          }
        );
      } else if (q.includes("eğitim") || q.includes("python") || q.includes("html") || q.includes("css") || q.includes("algoritma") || q.includes("skill") || q.includes("learn")) {
        appendAssistantMessage(
          isTr
            ? "Sadiye şu anda Algoritma, Python, Web Tasarım ve Yazılım Geliştirme eğitimleri alıyor. HTML & CSS başlangıç seviyesinde öğrendiklerini pratik örneklerle pekiştiriyor!"
            : "Sadiye is currently taking courses in Algorithms, Python, Web Design, and Software Development, practicing beginner HTML & CSS through hands-on projects!",
          false,
          {
            label: isTr ? "Yetenekleri İncele →" : "View Skills →",
            handler: () => navigateTo("about")
          }
        );
      } else if (q.includes("oyun") || q.includes("tabu") || q.includes("quiz") || q.includes("game") || q.includes("kültür")) {
        appendAssistantMessage(
          isTr
            ? "Oyunlar bölümünde hem derslerle ilgili (Algoritma, Python, HTML/CSS) Tabu ve Bilgi Yarışması hem de Genel Kültür yarışması var!"
            : "In the Games section, you can play Tech & Study Taboo, Coding Quiz, and General Knowledge Quiz!",
          false,
          {
            label: isTr ? "Oyunları Aç 🎮" : "Open Games 🎮",
            handler: () => navigateTo("games")
          }
        );
      } else if (q.includes("sohbet") || q.includes("oda") || q.includes("chat") || q.includes("mesaj") || q.includes("konuş")) {
        appendAssistantMessage(
          isTr
            ? "Sohbet Odasında diğer ziyaretçilerle konuşabilir veya #sadiyeye-mesaj kanalından doğrudan Sadiye'ye not bırakabilirsin."
            : "In the Chat Room, visitors can chat with each other or leave a direct note in the #message-to-sadiye channel.",
          false,
          {
            label: isTr ? "Sohbet Odasına Git 💬" : "Open Chat Room 💬",
            handler: () => navigateTo("chat")
          }
        );
      } else if (q.includes("iletişim") || q.includes("mail") || q.includes("linkedin") || q.includes("contact")) {
        appendAssistantMessage(
          isTr
            ? "E-posta: sadiyenursaglam@gmail.com | LinkedIn: linkedin.com/in/sadiye-nur-sağlam"
            : "Email: sadiyenursaglam@gmail.com | LinkedIn: linkedin.com/in/sadiye-nur-sağlam",
          false,
          {
            label: isTr ? "İletişim Sayfası ✉️" : "Contact Page ✉️",
            handler: () => navigateTo("contact")
          }
        );
      } else if (q.includes("renk") || q.includes("tema") || q.includes("color") || q.includes("theme")) {
        const themes = ["home", "about", "games", "chat", "contact"];
        const nextTheme = themes[(themes.indexOf(htmlEl.getAttribute("data-section-theme")) + 1) % themes.length];
        state.palette = nextTheme;
        localStorage.setItem("sns_palette", nextTheme);
        applyTheme();
        appendAssistantMessage(
          isTr
            ? "Renk paletini senin için değiştirdim! Sağ üstteki renk butonundan istediğin zaman 'Menüye Göre Değişsin' moduna dönebilirsin."
            : "I switched the color palette for you! You can return to 'Change by Menu' anytime from the top-right palette menu."
        );
      } else if (q.includes("motto") || q.includes("söz")) {
        appendAssistantMessage(`“${t("mottoText")}”`);
      } else {
        appendAssistantMessage(SITE_DATA.assistant.fallback[state.lang]);
      }
    }, 240);
  }

  /* ------------------------------------------------------------------------
     7. Olay Dinleyicileri & Başlatma
     ------------------------------------------------------------------------ */
  function initEvents() {
    // Menü & Hızlı Atlama Butonları
    document.querySelectorAll("[data-section]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.section));
    });

    document.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.jump));
    });

    document.querySelectorAll("[data-nav]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        navigateTo(link.dataset.nav);
      });
    });

    // Mobil menü
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mainNav = document.getElementById("mainNav");
    if (mobileMenuBtn && mainNav) {
      mobileMenuBtn.addEventListener("click", () => {
        const open = mainNav.classList.toggle("open");
        mobileMenuBtn.setAttribute("aria-expanded", String(open));
      });
    }

    // Aydınlık / Koyu Mod
    document.getElementById("modeToggleBtn").addEventListener("click", () => {
      state.mode = state.mode === "dark" ? "light" : "dark";
      localStorage.setItem("sns_mode", state.mode);
      applyTheme();
    });

    // Renk Paleti Dropdown
    const paletteBtn = document.getElementById("paletteToggleBtn");
    const paletteDropdown = document.getElementById("paletteDropdown");
    paletteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      paletteDropdown.classList.toggle("open");
    });

    document.addEventListener("click", () => {
      paletteDropdown.classList.remove("open");
    });

    document.querySelectorAll(".palette-option").forEach((opt) => {
      opt.addEventListener("click", () => {
        state.palette = opt.dataset.palette;
        localStorage.setItem("sns_palette", state.palette);
        applyTheme();
        paletteDropdown.classList.remove("open");
      });
    });

    // Dil Seçici (TR / EN)
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        localStorage.setItem("sns_lang", state.lang);
        applyLanguage();
      });
    });

    // Oyun Sekmeleri
    document.querySelectorAll(".game-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".game-tab").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".game-panel").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById(`game-${tab.dataset.game}`).classList.add("active");
      });
    });

    // Tabu Kontrolleri
    document.getElementById("startTabooBtn").addEventListener("click", startTaboo);
    document.getElementById("restartTabooBtn").addEventListener("click", startTaboo);
    document.getElementById("tabooCorrectBtn").addEventListener("click", () => nextTabooCard(1));
    document.getElementById("tabooFailBtn").addEventListener("click", () => nextTabooCard(-1));
    document.getElementById("tabooPassBtn").addEventListener("click", () => nextTabooCard(0, true));

    // Sohbet Odası Kanalları & Mesaj Gönderimi
    const nickInput = document.getElementById("chatNickname");
    nickInput.value = localStorage.getItem("sns_nickname") || "";
    nickInput.addEventListener("input", () => {
      localStorage.setItem("sns_nickname", nickInput.value);
    });

    document.querySelectorAll(".channel-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeChannel = btn.dataset.channel;
        document.querySelectorAll(".channel-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderChatChannelHeader();
        renderChatMessages();
      });
    });

    document.querySelectorAll(".emoji-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const input = document.getElementById("chatInput");
        input.value += chip.dataset.emoji;
        input.focus();
      });
    });

    document.getElementById("chatForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("chatInput");
      if (!input.value.trim()) return;
      postChatMessage(state.activeChannel, nickInput.value, input.value);
      input.value = "";
    });

    if (chatChannel) {
      chatChannel.addEventListener("message", (event) => {
        if (event.data && event.data.type === "chat_updated") {
          renderChatMessages();
        }
      });
    }

    // İletişim Formu (Mailto + Sohbet Odasına Not)
    document.getElementById("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cName").value.trim();
      const subject = document.getElementById("cSubject").value.trim();
      const msg = document.getElementById("cMessage").value.trim();
      const mailtoUrl = `mailto:sadiyenursaglam@gmail.com?subject=${encodeURIComponent(
        `[${name}] ${subject}`
      )}&body=${encodeURIComponent(msg)}`;
      window.location.href = mailtoUrl;

      document.getElementById("contactFeedback").textContent =
        state.lang === "tr"
          ? "E-posta uygulamanız açılıyor..."
          : "Opening your email app...";
    });

    document.getElementById("saveToChatNoteBtn").addEventListener("click", () => {
      const name = document.getElementById("cName").value.trim();
      const subject = document.getElementById("cSubject").value.trim();
      const msg = document.getElementById("cMessage").value.trim();
      if (!msg) {
        document.getElementById("contactFeedback").textContent =
          state.lang === "tr"
            ? "Lütfen önce mesaj alanını doldurun."
            : "Please write a message first.";
        return;
      }

      const fullNote = subject ? `[${subject}] ${msg}` : msg;
      postChatMessage("toSadiye", name || (state.lang === "tr" ? "Ziyaretçi" : "Visitor"), fullNote);
      document.getElementById("cMessage").value = "";
      document.getElementById("contactFeedback").textContent =
        state.lang === "tr"
          ? "Notun #sadiyeye-mesaj kanalına eklendi!"
          : "Your note was posted to #message-to-sadiye!";
    });

    // Asistan Widget
    const assistantPanel = document.getElementById("assistantPanel");
    const toggleAssistant = () => {
      const wasHidden = assistantPanel.classList.toggle("hidden");
      if (!wasHidden && document.getElementById("assistantMessages").children.length === 0) {
        appendAssistantMessage(SITE_DATA.assistant.welcome[state.lang]);
      }
    };

    document.getElementById("assistantToggleBtn").addEventListener("click", toggleAssistant);
    document.getElementById("assistantCloseBtn").addEventListener("click", () => {
      assistantPanel.classList.add("hidden");
    });

    document.getElementById("assistantForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("assistantInput");
      if (!input.value.trim()) return;
      const val = input.value.trim();
      input.value = "";
      handleAssistantQuery(val);
    });
  }

  // Başlangıç kurulumu
  initEvents();
  applyTheme();
  applyLanguage();
})();
