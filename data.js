/* ==========================================================================
   Sadiye Nur Sağlam - Çok Dilli İçerik, Oyunlar, Sohbet & Asistan Verileri
   ========================================================================== */

const SITE_DATA = {
  translations: {
    tr: {
      brandSub: "Yazılım & Web Yolculuğu",
      navHome: "Ana Sayfa",
      navAbout: "Hakkımda",
      navGames: "Oyunlar",
      navChat: "Sohbet Odası",
      navContact: "İletişim",
      themeAuto: "Oto Renk",
      paletteAuto: "Menüye Göre Değişsin",
      paletteAmber: "Antep Bakırı & Gece",
      paletteEmerald: "Zümrüt Gelişim",
      paletteNeon: "Mor & Mercan Oyun",
      paletteOcean: "Karadeniz Mavisi",
      paletteGold: "Altın & Lavanta",

      heroBadge: "Gaziantep'ten Zonguldak'a • Üreten Öğrenci",
      heroGreeting: "Merhaba, ben",
      heroDesc:
        "Zonguldak Devrek Bülent Ecevit Üniversitesi 1. sınıf öğrencisiyim. Sıfırdan başlayarak kendimi yazılım dünyasında iyi yerlere taşımayı hedefliyorum. Algoritma, Python ve web tasarım eğitimlerimi pratik projeler ve oyunlarla pekiştiriyorum.",
      mottoText:
        "Merakla başlayan her yolculuk, yeni bir şey üretme cesaretiyle anlam kazanır.",
      btnPlayGames: "Oyunları Keşfet",
      btnJoinChat: "Sohbet Odasına Katıl",
      btnMyJourney: "Yolculuğum →",

      profileRole: "Üniversite 1. Sınıf Öğrencisi",
      factFromLabel: "Memleket",
      factFromValue: "Gaziantep (Antepli)",
      factHighSchoolLabel: "Mezuniyet",
      factUniLabel: "Üniversite",
      factUniValue: "Zonguldak Devrek Bülent Ecevit Üni. (1. Sınıf)",
      skillWebDesign: "Web Tasarım",
      tileTabooTitle: "Tabu & Bilgi Oyunları",
      tileTabooSub: "Ders + Genel Kültür",
      tileChatTitle: "Topluluk Sohbeti",
      tileChatSub: "Bana & birbirinize yazın",

      aboutTag: "HİKAYEM & HEDEFLERİM",
      aboutTitle: "Sıfırdan Başlayan Üretim Yolculuğu",
      aboutSubtitle:
        "Her satır kodda yeni bir fikir, her pratikte biraz daha fazla tecrübe.",
      storyHeading: "Ben Kimim?",
      storyP1:
        "Ben Sadiye Nur Sağlam, Antepliyim. Lise eğitimimi Yeşievler Borsa İstanbul Anadolu Lisesi'nde tamamladım. Şu anda Zonguldak Devrek Bülent Ecevit Üniversitesi 1. sınıf öğrencisiyim.",
      storyP2:
        "Yazılım alanına sıfırdan adım attım ve adım adım kendimi çok iyi yerlere taşımayı hedefliyorum. Şu anda algoritma mantığı, Python programlama, web tasarım ve yazılım geliştirme üzerine eğitimler alıyor; öğrendiğim her konuyu küçük pratik örnekler ve bu web sitesindeki gibi etkileşimli oyunlarla pekiştiriyorum.",
      timelineHeading: "Eğitim Yolculuğum",
      tl1Badge: "Köken",
      tl1Title: "Gaziantep",
      tl1Desc: "Kültürü, enerjisi ve azmiyle beni şekillendiren memleketim.",
      tl2Badge: "Lise Mezuniyeti",
      tl2Desc:
        "Temel akademik birikimimi ve hedeflerime giden disiplini kazandığım dönem.",
      tl3Badge: "Şu An • 1. Sınıf",
      tl3Title: "Zonguldak Devrek Bülent Ecevit Üniversitesi",
      tl3Desc:
        "Algoritma, Python, HTML/CSS ve yazılım geliştirme eğitimleriyle kendimi geliştiriyorum.",
      skillsHeading: "Şu An Neler Öğreniyorum & Geliştiriyorum?",

      gamesTag: "EĞLENEREK ÖĞREN",
      gamesTitle: "Ders & Genel Kültür Oyun Alanı",
      gamesSubtitle:
        "Algoritma, Python, HTML/CSS bilgini Tabu ve Quiz ile test et, genel kültürde yarış!",
      tabTaboo: "Yazılım & Ders Tabu",
      tabLessonQuiz: "Ders Bilgi Yarışması",
      tabCultureQuiz: "Genel Kültür Yarışması",
      scoreLabel: "Skor",
      timerLabel: "Süre",
      passLeftLabel: "Pas Hakkı",
      categoryLabel: "Kategori:",
      catAll: "Tümü (Ders + Genel Kültür)",
      catTech: "Algoritma, Python & Web",
      catCulture: "Genel Kültür",
      tabooIntroTitle: "Tabu Nasıl Oynanır?",
      tabooIntroDesc:
        "Karttaki ana kelimeyi yasaklı kelimeleri kullanmadan arkadaşına anlat veya kendini test et! 60 saniyede en yüksek skoru yap.",
      startGameBtn: "Oyunu Başlat",
      forbiddenTitle: "YASAKLI KELİMELER",
      btnTaboo: "Tabu (-1)",
      btnPass: "Pas",
      btnCorrect: "Doğru (+1)",
      timeUpTitle: "Süre Doldu!",
      playAgainBtn: "Tekrar Oyna",

      chatTag: "TOPLULUK & MESAJLAŞMA",
      chatTitle: "Sohbet Odası & Mesaj Panosu",
      chatSubtitle:
        "Ziyaretçiler kendi aralarında sohbet edebilir, yazılım sorabilir veya bana doğrudan not bırakabilir.",
      nicknameLabel: "Takma Adın (Nick)",
      chatLocalNote:
        "💡 Mesajlar tarayıcında kaydedilir ve açık sekmeler arasında anlık senkronize olur.",
      channelsHeading: "Sohbet Kanalları",
      chGeneral: "genel-sohbet",
      chCoding: "algoritma-python-web",
      chGames: "oyun-ve-kultur",
      chSadiye: "sadiyeye-mesaj",
      directMailNote: "Bana doğrudan e-posta ile ulaşmak ister misin?",
      sendEmailBtn: "E-posta Gönder",
      chGeneralDesc: "Ziyaretçilerin tanışıp sohbet edebileceği ortak alan.",
      chCodingDesc: "Python, HTML/CSS ve algoritma soruları paylaşın.",
      chGamesDesc: "Tabu rekorlarını ve genel kültür sorularını tartışın.",
      chSadiyeDesc: "Sadiye'ye doğrudan selam, öneri veya mesaj bırakın.",
      chatActiveBadge: "Oda Aktif",
      sendBtn: "Gönder",

      contactTag: "BAĞLANTI KUR",
      contactTitle: "Benimle İletişime Geç",
      contactSubtitle:
        "Projeler, öğrenme tavsiyeleri, staj/eğitim paylaşımları veya tanışmak için bana yazabilirsin.",
      emailLabel: "E-posta",
      locationLabel: "Konum & Okul",
      locationValue: "Zonguldak Devrek Bülent Ecevit Üni. • Gaziantep",
      contactFormTitle: "Bana Hızlı Mesaj Gönder",
      formName: "Adın Soyadın",
      formSubject: "Konu",
      formMessage: "Mesajın",
      formSubmitMail: "E-posta Uygulamasıyla Gönder",
      formSubmitRoom: "Sohbet Odasına Not Bırak",

      footerQuote: "Merak ve cesaretle üretildi.",
      assistantBtn: "Asistan",
      assistantName: "NurBot • Site Asistanı",
      assistantStatus: "Sana yardımcı olmak için buradayım"
    },

    en: {
      brandSub: "Software & Web Journey",
      navHome: "Home",
      navAbout: "About Me",
      navGames: "Games",
      navChat: "Chat Room",
      navContact: "Contact",
      themeAuto: "Auto Color",
      paletteAuto: "Change by Menu",
      paletteAmber: "Antep Copper & Night",
      paletteEmerald: "Emerald Growth",
      paletteNeon: "Purple & Coral Play",
      paletteOcean: "Black Sea Blue",
      paletteGold: "Gold & Lavender",

      heroBadge: "From Gaziantep to Zonguldak • Builder Student",
      heroGreeting: "Hi, I'm",
      heroDesc:
        "I'm a freshman at Zonguldak Devrek Bülent Ecevit University. Starting from scratch, I aim to reach great heights in software development. I reinforce my training in algorithms, Python, and web design through hands-on examples and interactive games.",
      mottoText:
        "Every journey that begins with curiosity gains meaning through the courage to create something new.",
      btnPlayGames: "Explore Games",
      btnJoinChat: "Join Chat Room",
      btnMyJourney: "My Journey →",

      profileRole: "1st Year University Student",
      factFromLabel: "Hometown",
      factFromValue: "Gaziantep, Türkiye",
      factHighSchoolLabel: "High School",
      factUniLabel: "University",
      factUniValue: "Zonguldak Devrek Bülent Ecevit Univ. (1st Year)",
      skillWebDesign: "Web Design",
      tileTabooTitle: "Taboo & Trivia Games",
      tileTabooSub: "Lessons + General Culture",
      tileChatTitle: "Community Chat",
      tileChatSub: "Message me & each other",

      aboutTag: "MY STORY & GOALS",
      aboutTitle: "A Learning & Building Journey From Scratch",
      aboutSubtitle:
        "A new idea in every line of code, a bit more experience in every practice.",
      storyHeading: "Who Am I?",
      storyP1:
        "I'm Sadiye Nur Sağlam, originally from Gaziantep. I graduated from Yeşievler Borsa İstanbul Anatolian High School and I am currently a freshman at Zonguldak Devrek Bülent Ecevit University.",
      storyP2:
        "I started my software journey from zero with big ambitions. Right now I'm taking courses in algorithms, Python programming, web design, and software development—and reinforcing everything I learn with practical projects and interactive games like the ones on this site.",
      timelineHeading: "Education Timeline",
      tl1Badge: "Roots",
      tl1Title: "Gaziantep",
      tl1Desc: "My hometown that shaped me with its culture, energy, and resilience.",
      tl2Badge: "High School",
      tl2Desc:
        "Where I built my academic foundation and discipline toward my goals.",
      tl3Badge: "Present • Freshman",
      tl3Title: "Zonguldak Devrek Bülent Ecevit University",
      tl3Desc:
        "Leveling up with courses in algorithms, Python, HTML/CSS, and software engineering.",
      skillsHeading: "What Am I Learning & Practicing Right Now?",

      gamesTag: "LEARN BY PLAYING",
      gamesTitle: "Study & General Knowledge Arcade",
      gamesSubtitle:
        "Test your Algorithm, Python, HTML/CSS knowledge with Taboo & Quizzes, or compete in general culture!",
      tabTaboo: "Tech & Study Taboo",
      tabLessonQuiz: "Coding & Study Quiz",
      tabCultureQuiz: "General Knowledge Quiz",
      scoreLabel: "Score",
      timerLabel: "Time",
      passLeftLabel: "Passes Left",
      categoryLabel: "Category:",
      catAll: "All (Study + General)",
      catTech: "Algorithms, Python & Web",
      catCulture: "General Knowledge",
      tabooIntroTitle: "How to Play Taboo?",
      tabooIntroDesc:
        "Describe the main word without saying any of the forbidden words—play with a friend or challenge yourself! Score as high as you can in 60 seconds.",
      startGameBtn: "Start Game",
      forbiddenTitle: "FORBIDDEN WORDS",
      btnTaboo: "Taboo (-1)",
      btnPass: "Pass",
      btnCorrect: "Correct (+1)",
      timeUpTitle: "Time's Up!",
      playAgainBtn: "Play Again",

      chatTag: "COMMUNITY & MESSAGING",
      chatTitle: "Chat Room & Message Board",
      chatSubtitle:
        "Visitors can chat with each other, ask coding questions, or leave a direct note for me.",
      nicknameLabel: "Your Nickname",
      chatLocalNote:
        "💡 Messages are saved in your browser and sync live across open tabs.",
      channelsHeading: "Chat Channels",
      chGeneral: "general-chat",
      chCoding: "algorithms-python-web",
      chGames: "games-and-trivia",
      chSadiye: "message-to-sadiye",
      directMailNote: "Want to reach me directly via email?",
      sendEmailBtn: "Send Email",
      chGeneralDesc: "A shared space for visitors to meet and chat.",
      chCodingDesc: "Share Python, HTML/CSS, and algorithm tips or questions.",
      chGamesDesc: "Discuss Taboo high scores and trivia challenges.",
      chSadiyeDesc: "Leave a direct greeting, feedback, or note for Sadiye.",
      chatActiveBadge: "Room Active",
      sendBtn: "Send",

      contactTag: "GET IN TOUCH",
      contactTitle: "Connect With Me",
      contactSubtitle:
        "Feel free to reach out for learning tips, student projects, collaborations, or just to say hello.",
      emailLabel: "Email",
      locationLabel: "Location & University",
      locationValue: "Zonguldak Devrek Bülent Ecevit Univ. • Gaziantep",
      contactFormTitle: "Send Me a Quick Message",
      formName: "Your Name",
      formSubject: "Subject",
      formMessage: "Message",
      formSubmitMail: "Send via Email App",
      formSubmitRoom: "Post Note to Chat Room",

      footerQuote: "Built with curiosity and courage.",
      assistantBtn: "Assistant",
      assistantName: "NurBot • Site Assistant",
      assistantStatus: "Here to help you explore"
    }
  },

  skills: [
    {
      icon: "🧠",
      title: { tr: "Algoritma Mantığı", en: "Algorithmic Thinking" },
      level: { tr: "Eğitim & Pratik Aşaması", en: "Training & Practice" },
      percent: 55,
      desc: {
        tr: "Problem çözme, akış diyagramları, koşullar ve döngü mantığını örneklerle geliştiriyorum.",
        en: "Practicing problem-solving, flowcharts, conditions, and loop logic with hands-on exercises."
      }
    },
    {
      icon: "🐍",
      title: { tr: "Python Programlama", en: "Python Programming" },
      level: { tr: "Temel & Pratik Örnekler", en: "Fundamentals & Practice" },
      percent: 50,
      desc: {
        tr: "Değişkenler, listeler, fonksiyonlar ve küçük konsol uygulamalarıyla temeli sağlamlaştırıyorum.",
        en: "Strengthening my fundamentals through variables, lists, functions, and small console apps."
      }
    },
    {
      icon: "🌐",
      title: { tr: "HTML & CSS", en: "HTML & CSS" },
      level: { tr: "Başlangıç Seviyesi", en: "Beginner Level" },
      percent: 45,
      desc: {
        tr: "Semantik HTML etiketleri, Flexbox/Grid düzenleri ve renk geçişli modern arayüzler tasarlıyorum.",
        en: "Building semantic HTML structures, Flexbox/Grid layouts, and modern colorful interfaces."
      }
    },
    {
      icon: "⚙️",
      title: { tr: "Yazılım Geliştirme", en: "Software Development" },
      level: { tr: "Sürekli Öğrenme", en: "Continuous Learning" },
      percent: 48,
      desc: {
        tr: "Web tasarım ve yazılım geliştirme eğitimlerini birleştirip gerçek projelere dönüştürüyorum.",
        en: "Combining web design and software development lessons into real interactive projects."
      }
    }
  ],

  tabooCards: [
    {
      category: "tech",
      tr: {
        catLabel: "Algoritma",
        word: "ALGORİTMA",
        forbidden: ["Adım", "Çözüm", "Kod", "Problem", "Akış"]
      },
      en: {
        catLabel: "Algorithms",
        word: "ALGORITHM",
        forbidden: ["Step", "Solution", "Code", "Problem", "Flow"]
      }
    },
    {
      category: "tech",
      tr: {
        catLabel: "Python",
        word: "DEĞİŞKEN",
        forbidden: ["Veri", "Saklamak", "Değer", "İsim", "Kutu"]
      },
      en: {
        catLabel: "Python",
        word: "VARIABLE",
        forbidden: ["Data", "Store", "Value", "Name", "Box"]
      }
    },
    {
      category: "tech",
      tr: {
        catLabel: "HTML",
        word: "ETİKET (TAG)",
        forbidden: ["HTML", "Açılış", "Kapanış", "Parantez", "Başlık"]
      },
      en: {
        catLabel: "HTML",
        word: "HTML TAG",
        forbidden: ["Code", "Bracket", "Open", "Close", "Element"]
      }
    },
    {
      category: "tech",
      tr: {
        catLabel: "CSS",
        word: "STİL DOSYASI (CSS)",
        forbidden: ["Renk", "Tasarım", "Yazı Tipi", "Görünüm", "Web"]
      },
      en: {
        catLabel: "CSS",
        word: "STYLESHEET (CSS)",
        forbidden: ["Color", "Design", "Font", "Layout", "Web"]
      }
    },
    {
      category: "tech",
      tr: {
        catLabel: "Algoritma",
        word: "DÖNGÜ (LOOP)",
        forbidden: ["Tekrar", "For", "While", "Sürekli", "Bitmek"]
      },
      en: {
        catLabel: "Algorithms",
        word: "LOOP",
        forbidden: ["Repeat", "For", "While", "Again", "Iterate"]
      }
    },
    {
      category: "tech",
      tr: {
        catLabel: "Yazılım",
        word: "HATA AYIKLAMA (DEBUG)",
        forbidden: ["Bug", "Sorun", "Düzeltmek", "Çalışmak", "Kod"]
      },
      en: {
        catLabel: "Software",
        word: "DEBUGGING",
        forbidden: ["Bug", "Error", "Fix", "Code", "Test"]
      }
    },
    {
      category: "tech",
      tr: {
        catLabel: "Python",
        word: "FONKSİYON",
        forbidden: ["Def", "Çağırmak", "Parametre", "Görev", "Return"]
      },
      en: {
        catLabel: "Python",
        word: "FUNCTION",
        forbidden: ["Def", "Call", "Parameter", "Task", "Return"]
      }
    },
    {
      category: "tech",
      tr: {
        catLabel: "Web Tasarım",
        word: "RESPONSIVE TASARIM",
        forbidden: ["Mobil", "Ekran", "Telefon", "Uyumlu", "Boyut"]
      },
      en: {
        catLabel: "Web Design",
        word: "RESPONSIVE DESIGN",
        forbidden: ["Mobile", "Screen", "Phone", "Adapt", "Width"]
      }
    },
    {
      category: "culture",
      tr: {
        catLabel: "Genel Kültür",
        word: "GAZİANTEP",
        forbidden: ["Baklava", "Kebap", "Fıstık", "Zeugma", "Güneydoğu"]
      },
      en: {
        catLabel: "General Culture",
        word: "GAZIANTEP",
        forbidden: ["Baklava", "Pistachio", "Kebab", "Zeugma", "Turkey"]
      }
    },
    {
      category: "culture",
      tr: {
        catLabel: "Genel Kültür",
        word: "ZONGULDAK",
        forbidden: ["Kömür", "Maden", "Karadeniz", "Üniversite", "Batı"]
      },
      en: {
        catLabel: "General Culture",
        word: "BLACK SEA",
        forbidden: ["Sea", "North", "Coal", "Zonguldak", "Coast"]
      }
    },
    {
      category: "culture",
      tr: {
        catLabel: "Genel Kültür",
        word: "PİRAMİT",
        forbidden: ["Mısır", "Firavun", "Üçgen", "Tarih", "Mezar"]
      },
      en: {
        catLabel: "General Culture",
        word: "PYRAMID",
        forbidden: ["Egypt", "Pharaoh", "Triangle", "Ancient", "Tomb"]
      }
    },
    {
      category: "culture",
      tr: {
        catLabel: "Bilim",
        word: "YERÇEKİMİ",
        forbidden: ["Newton", "Elma", "Düşmek", "Dünya", "Kütle"]
      },
      en: {
        catLabel: "Science",
        word: "GRAVITY",
        forbidden: ["Newton", "Apple", "Fall", "Earth", "Mass"]
      }
    },
    {
      category: "culture",
      tr: {
        catLabel: "Sanat & Kültür",
        word: "KÜTÜPHANE",
        forbidden: ["Kitap", "Sessiz", "Okumak", "Ödünç", "Raf"]
      },
      en: {
        catLabel: "Arts & Culture",
        word: "LIBRARY",
        forbidden: ["Book", "Quiet", "Read", "Borrow", "Shelf"]
      }
    },
    {
      category: "culture",
      tr: {
        catLabel: "Teknoloji Tarihi",
        word: "İNTERNET",
        forbidden: ["Ağ", "Tarayıcı", "Bağlantı", "Site", "Çevrimiçi"]
      },
      en: {
        catLabel: "Tech History",
        word: "INTERNET",
        forbidden: ["Network", "Browser", "Online", "Website", "Wifi"]
      }
    }
  ],

  lessonQuiz: [
    {
      tr: {
        q: "HTML'de en büyük ana başlığı oluşturmak için hangi etiket kullanılır?",
        options: ["<h6>", "<h1>", "<head>", "<title>"],
        answer: 1,
        exp: "<h1> etiketi sayfadaki en yüksek dereceli ana başlığı temsil eder; <h6> en küçüğüdür."
      },
      en: {
        q: "Which HTML tag is used to create the largest main heading?",
        options: ["<h6>", "<h1>", "<head>", "<title>"],
        answer: 1,
        exp: "<h1> represents the highest-level main heading on a page, while <h6> is the smallest."
      }
    },
    {
      tr: {
        q: "Python'da ekrana yazı yazdırmak için hangi yerleşik fonksiyon kullanılır?",
        options: ["echo()", "console.log()", "print()", "write()"],
        answer: 2,
        exp: "Python'da çıktı almak için print() fonksiyonu kullanılır."
      },
      en: {
        q: "Which built-in function displays output to the screen in Python?",
        options: ["echo()", "console.log()", "print()", "write()"],
        answer: 2,
        exp: "In Python, the print() function outputs text or values to the console."
      }
    },
    {
      tr: {
        q: "CSS'te bir yazının rengini değiştirmek için hangi özellik (property) kullanılır?",
        options: ["font-color", "text-style", "color", "background-text"],
        answer: 2,
        exp: "CSS'te metin rengi doğrudan 'color' özelliği ile belirlenir."
      },
      en: {
        q: "Which CSS property changes the text color of an element?",
        options: ["font-color", "text-style", "color", "background-text"],
        answer: 2,
        exp: "In CSS, text color is set directly using the 'color' property."
      }
    },
    {
      tr: {
        q: "Bir problemi çözmek için izlenen adım adım mantıksal yola ne ad verilir?",
        options: ["Derleyici", "Algoritma", "Sunucu", "Tarayıcı"],
        answer: 1,
        exp: "Algoritma, belirli bir problemi çözmek veya hedefe ulaşmak için tanımlanan sonlu adımlar dizisidir."
      },
      en: {
        q: "What do we call a step-by-step logical procedure to solve a problem?",
        options: ["Compiler", "Algorithm", "Server", "Browser"],
        answer: 1,
        exp: "An algorithm is a finite sequence of well-defined steps to solve a problem."
      }
    },
    {
      tr: {
        q: "Python'da bir fonksiyon tanımlarken satır hangi anahtar kelime ile başlar?",
        options: ["func", "function", "def", "define"],
        answer: 2,
        exp: "Python'da fonksiyonlar 'def fonksiyon_adi():' şeklinde tanımlanır."
      },
      en: {
        q: "Which keyword starts a function definition in Python?",
        options: ["func", "function", "def", "define"],
        answer: 2,
        exp: "In Python, functions are defined using the 'def' keyword."
      }
    },
    {
      tr: {
        q: "HTML'de bir bağlantı (link) oluşturmak için hangi etiket kullanılır?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1,
        exp: "<a href='...'> etiketi kullanıcıyı başka bir sayfaya veya adrese yönlendiren bağlantılar oluşturur."
      },
      en: {
        q: "Which HTML tag creates a clickable hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1,
        exp: "The <a> (anchor) tag with an href attribute creates clickable links."
      }
    },
    {
      tr: {
        q: "CSS'te kutu modelinde (Box Model) içeriğin kenarlıkla arasındaki iç boşluğa ne denir?",
        options: ["margin", "padding", "border", "gap"],
        answer: 1,
        exp: "padding iç boşluğu, margin ise elementin dışındaki boşluğu ayarlar."
      },
      en: {
        q: "In the CSS Box Model, what is the inner space between content and border called?",
        options: ["margin", "padding", "border", "gap"],
        answer: 1,
        exp: "Padding controls inner spacing inside the border, while margin controls outer spacing."
      }
    },
    {
      tr: {
        q: "Python'da 'len([10, 20, 30, 40])' ifadesinin sonucu nedir?",
        options: ["3", "4", "40", "100"],
        answer: 1,
        exp: "len() fonksiyonu listenin eleman sayısını döndürür; listede 4 eleman vardır."
      },
      en: {
        q: "What does 'len([10, 20, 30, 40])' return in Python?",
        options: ["3", "4", "40", "100"],
        answer: 1,
        exp: "The len() function returns the number of items in the list, which is 4."
      }
    }
  ],

  cultureQuiz: [
    {
      tr: {
        q: "Dünyanın en büyük mozaik müzelerinden biri olan Zeugma Mozaik Müzesi hangi ilimizdedir?",
        options: ["Şanlıurfa", "Gaziantep", "Hatay", "Mardin"],
        answer: 1,
        exp: "Çingene Kızı mozaiğine de ev sahipliği yapan Zeugma Mozaik Müzesi Gaziantep'tedir!"
      },
      en: {
        q: "In which Turkish city is the famous Zeugma Mosaic Museum located?",
        options: ["Şanlıurfa", "Gaziantep", "Hatay", "Mardin"],
        answer: 1,
        exp: "Home to the famous 'Gypsy Girl' mosaic, Zeugma Mosaic Museum is in Gaziantep!"
      }
    },
    {
      tr: {
        q: "Türkiye'de taş kömürü madenciliği ile özdeşleşmiş Batı Karadeniz ilimiz hangisidir?",
        options: ["Sinop", "Zonguldak", "Rize", "Trabzon"],
        answer: 1,
        exp: "Zonguldak, Türkiye'nin en önemli taş kömürü havzasına ve köklü bir emeğe ev sahipliği yapar."
      },
      en: {
        q: "Which Western Black Sea province in Türkiye is historically famous for hard coal mining?",
        options: ["Sinop", "Zonguldak", "Rize", "Trabzon"],
        answer: 1,
        exp: "Zonguldak is known across Türkiye for its hard coal mines and Bülent Ecevit University."
      }
    },
    {
      tr: {
        q: "Dünyanın ilk bilgisayar programcısı olarak kabul edilen isim kimdir?",
        options: ["Alan Turing", "Ada Lovelace", "Grace Hopper", "Tim Berners-Lee"],
        answer: 1,
        exp: "Ada Lovelace, 1840'larda Charles Babbage'ın Analitik Makinesi için ilk algoritmayı yazmıştır."
      },
      en: {
        q: "Who is widely recognized as the world's first computer programmer?",
        options: ["Alan Turing", "Ada Lovelace", "Grace Hopper", "Tim Berners-Lee"],
        answer: 1,
        exp: "Ada Lovelace wrote the first algorithm intended for Charles Babbage's Analytical Engine."
      }
    },
    {
      tr: {
        q: "Güneş sistemindeki en büyük gezegen hangisidir?",
        options: ["Satürn", "Mars", "Jüpiter", "Neptün"],
        answer: 2,
        exp: "Jüpiter, kütlesi ve hacmiyle Güneş sisteminin açık ara en büyük gezegenidir."
      },
      en: {
        q: "Which is the largest planet in our Solar System?",
        options: ["Saturn", "Mars", "Jupiter", "Neptune"],
        answer: 2,
        exp: "Jupiter is by far the largest planet in our solar system by both mass and volume."
      }
    },
    {
      tr: {
        q: "UNESCO Dünya Mirası Listesi'nde yer alan 'Göbeklitepe' hangi şehrimizdedir?",
        options: ["Gaziantep", "Şanlıurfa", "Adıyaman", "Diyarbakır"],
        answer: 1,
        exp: "Tarihin bilinen en eski tapınak kalıntılarından Göbeklitepe Şanlıurfa'dadır."
      },
      en: {
        q: "In which Turkish city is the ancient UNESCO site Göbeklitepe located?",
        options: ["Gaziantep", "Şanlıurfa", "Adıyaman", "Diyarbakır"],
        answer: 1,
        exp: "Göbeklitepe, one of the oldest known monumental structures, is in Şanlıurfa."
      }
    },
    {
      tr: {
        q: "Bir yılda yaklaşık kaç gün vardır ve 4 yılda bir eklenen gün hangi aya konur?",
        options: ["365 gün - Ocak", "365 gün - Şubat", "366 gün - Mart", "364 gün - Aralık"],
        answer: 1,
        exp: "Artık yıllarda Şubat ayı 28 yerine 29 gün sürer."
      },
      en: {
        q: "In a leap year (every 4 years), which month gets an extra day?",
        options: ["January", "February", "March", "December"],
        answer: 1,
        exp: "In leap years, February has 29 days instead of 28."
      }
    },
    {
      tr: {
        q: "Su deniz seviyesinde kaç santigrat derecede kaynar?",
        options: ["90°C", "95°C", "100°C", "110°C"],
        answer: 2,
        exp: "Saf su standart deniz seviyesi atmosfer basıncında 100°C'de kaynar."
      },
      en: {
        q: "At what temperature does pure water boil at standard sea-level pressure?",
        options: ["90°C", "95°C", "100°C", "110°C"],
        answer: 2,
        exp: "At 1 atmosphere of pressure (sea level), pure water boils at 100°C."
      }
    }
  ],

  initialChat: {
    general: [
      {
        author: "Sadiye Nur",
        role: "Site Sahibi",
        time: "21:10",
        text: {
          tr: "Hoş geldiniz! Burası hem benimle hem de diğer ziyaretçilerle sohbet edebileceğiniz ortak alanımız. Kendinizi tanıtmaktan çekinmeyin 😊",
          en: "Welcome! This is our shared space where you can chat with me or with other visitors. Feel free to say hi 😊"
        }
      },
      {
        author: "Ziyaretçi",
        role: "Misafir",
        time: "21:15",
        text: {
          tr: "Selam Sadiye! Devrek Bülent Ecevit'te başarılar, menü geçişlerindeki renk değişimi çok hoş olmuş.",
          en: "Hi Sadiye! Wishing you success at Bülent Ecevit University—the color transitions between menus look super nice."
        }
      }
    ],
    coding: [
      {
        author: "Sadiye Nur",
        role: "Site Sahibi",
        time: "21:18",
        text: {
          tr: "Şu an Python ve Algoritma temellerini pratik örneklerle çalışıyorum. Yeni başlayanlar için önerdiğiniz en güzel alıştırma hangisi?",
          en: "I'm currently practicing Python and Algorithm basics with hands-on examples. What's your favorite beginner exercise?"
        }
      }
    ],
    games: [
      {
        author: "NurBot",
        role: "Asistan",
        time: "21:20",
        text: {
          tr: "Tabu oyununda 60 saniyede en yüksek skoru kim yapacak? Skorunuzu burada paylaşabilirsiniz! 🏆",
          en: "Who can get the highest score in 60 seconds in Taboo? Share your score right here! 🏆"
        }
      }
    ],
    toSadiye: [
      {
        author: "Sadiye Nur",
        role: "Site Sahibi",
        time: "21:22",
        text: {
          tr: "Bana bırakmak istediğiniz mesajları, tavsiyeleri veya selamlarınızı buraya yazabilirsiniz. Acil/özel konular için sadiyenursaglam@gmail.com adresime de mail atabilirsiniz!",
          en: "You can leave messages, advice, or greetings for me here. For direct contact, you can also email sadiyenursaglam@gmail.com!"
        }
      }
    ]
  },

  assistant: {
    welcome: {
      tr: "Merhaba! Ben NurBot ✨ Sadiye Nur Sağlam'ın web sitesinde sana rehberlik etmek için buradayım. Sadiye hakkında bilgi alabilir, oyunlara geçebilir veya sohbet odasına gidebilirsin!",
      en: "Hi! I'm NurBot ✨ I'm here to guide you through Sadiye Nur Sağlam's website. Ask me about Sadiye, jump to the games, or open the chat room!"
    },
    chips: {
      tr: [
        { label: "Sadiye kimdir?", query: "sadiye kimdir" },
        { label: "Neler öğreniyor?", query: "eğitim python html" },
        { label: "Oyunları aç 🎮", query: "oyunlar" },
        { label: "Sohbet odası 💬", query: "sohbet" },
        { label: "İletişim bilgileri ✉️", query: "iletişim" },
        { label: "Renkleri değiştir 🎨", query: "renk" }
      ],
      en: [
        { label: "Who is Sadiye?", query: "who is sadiye" },
        { label: "What is she learning?", query: "skills python html" },
        { label: "Open Games 🎮", query: "games" },
        { label: "Chat Room 💬", query: "chat" },
        { label: "Contact Info ✉️", query: "contact" },
        { label: "Switch Colors 🎨", query: "color" }
      ]
    },
    fallback: {
      tr: "Bunu tam anlayamadım ama Sadiye'nin eğitimi, mottosu, oyunlar (Tabu ve Bilgi Yarışması), sohbet odası veya iletişim bilgileri hakkında sorularını hemen yanıtlayabilirim!",
      en: "I didn't quite catch that, but I can answer questions about Sadiye's education, motto, games (Taboo & Quizzes), the chat room, or contact info!"
    }
  }
};
