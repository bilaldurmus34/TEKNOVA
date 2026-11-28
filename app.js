if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

const CATS = new Array(
  "Yapay Zekâ & Otomasyon",
  "Yazılım & Geliştirici",
  "Tasarım & Medya Stüdyo",
  "Veri Analitiği & Finans",
  "Siber Güvenlik & Bulut",
  "Üretkenlik & İş Yönetimi"
);

const RAW1 = new Array(
  new Array(0, "🧠", "NovaChat AI Asistan", "Çok dilli akıllı sohbet ve içerik üretim motoru."),
  new Array(0, "⚙️", "Otomatik İş Akışı Stüdyosu", "Tekrarlayan dijital görevleri otomatikleştirin."),
  new Array(0, "📝", "Akıllı Metin Özetleyici", "Uzun raporları saniyeler içinde ana hatlara dönüştürür."),
  new Array(0, "🎙️", "Ses Sentez & Dublaj AI", "Metinleri doğal tonlamayla profesyonel sese çevirir."),
  new Array(0, "👁️", "Görüntü Tanıma Motoru", "Görsellerdeki nesne ve metinleri analiz eder."),
  new Array(0, "✨", "Prompt Mühendisliği Üssü", "Yapay zekâ modelleri için optimize komut şablonları."),
  new Array(0, "📡", "Duygu & Trend Analizörü", "Müşteri yorumlarından duygu analizi çıkarır."),
  new Array(0, "🌐", "Akıllı Çeviri Köprüsü", "Teknik metinleri bağlamını koruyarak 40+ dile çevirir."),
  new Array(0, "🤖", "Sanal Müşteri Temsilcisi", "7/24 çalışan bilgi tabanlı destek botu oluşturucu."),
  new Array(1, "⚡", "Kod Üretici & Refactor", "Modern dillerde temiz kod üretimi ve iyileştirme."),
  new Array(1, "🔌", "API Test & Simülatör", "REST ve GraphQL uç noktalarını canlı test edin."),
  new Array(1, "🧩", "JSON & XML Biçimlendirici", "Veri yapılarını doğrular, sıkıştırır ve düzenler."),
  new Array(1, "🔎", "Regex Laboratuvarı", "Düzenli ifadeleri gerçek zamanlı eşleştirme ile test edin."),
  new Array(1, "🗄️", "SQL Sorgu Optimize Edici", "Veritabanı sorgularını hızlandıran indeks önerileri."),
  new Array(1, "⏱️", "Web Performans Denetçisi", "Sayfa hızı ve Core Web Vitals metrik analizi."),
  new Array(1, "🌿", "Git Sürüm Rehberi", "Dal yönetimi ve çakışma çözümü komut üreteci."),
  new Array(1, "📦", "Docker Konteyner Üretici", "Uygulamalarınız için hazır Dockerfile şablonları."),
  new Array(1, "🐞", "Hata Ayıklama Asistanı", "Hata kayıtlarını analiz ederek çözüm önerir."),
  new Array(2, "🎨", "Neon UI Renk Paleti", "Modern arayüzler için uyumlu gradyan ve neon renkler."),
  new Array(2, "✒️", "SVG Vektör İkon Stüdyosu", "Ölçeklenebilir geometrik ikon taslakları oluşturun."),
  new Array(2, "🖼️", "Görsel Sıkıştırıcı Pro", "Kalite kaybı olmadan WebP ve PNG boyut küçültme."),
  new Array(2, "🪟", "Glassmorphism CSS Üreteci", "Buzlu cam kartlar için canlı bulanıklık ayarı."),
  new Array(2, "🔤", "Tipografi & Font Eşleştirici", "Başlık ve gövde için okunaklı yazı tipi ikilileri."),
  new Array(2, "📱", "Sosyal Medya Şablonları", "Gönderi ve hikâye boyutlarına uygun tasarım ızgaraları."),
  new Array(2, "🧊", "3D Mockup Sahnesi", "Ekran görüntülerinizi cihaz çerçevelerine yerleştirin."),
  new Array(2, "🎬", "Video Kare Hızı Hesaplayıcı", "Kurgu ve render için bit hızı ve boyut hesaplama."),
  new Array(2, "📲", "QR & Barkod Tasarımcısı", "Özel renkli ve logolu yüksek çözünürlüklü QR üretici.")
);
const RAW2 = new Array(
  new Array(3, "📈", "Canlı KPI Gösterge Paneli", "Büyüme ve gelir metriklerini tek bakışta izleyin."),
  new Array(3, "💳", "Bütçe & Nakit Planlayıcı", "Gelir-gider dengesi ve aylık tasarruf projeksiyonu."),
  new Array(3, "💹", "Bileşik Getiri Simülatörü", "Uzun vadeli yatırım senaryolarını hesaplayın."),
  new Array(3, "🧹", "CSV & Excel Veri Temizleyici", "Tekrarlayan kayıtları ayıklar ve tabloları düzenler."),
  new Array(3, "🧮", "Kâr Marjı & Maliyet Analizi", "Ürünler için başabaş noktası ve kârlılık hesabı."),
  new Array(3, "💱", "Döviz & Birim Dönüştürücü", "Para birimleri ve teknik ölçü birimleri çevirici."),
  new Array(3, "🧾", "Fatura & Teklif Oluşturucu", "Kurumsal görünümlü proforma fatura ve teklif taslağı."),
  new Array(3, "📊", "Anket & Veri Görselleştirme", "Ham istatistikleri grafik ve özetlere dönüştürür."),
  new Array(3, "⚖️", "Risk & Senaryo Modelleme", "İş kararları için finansal senaryo simülasyonu."),
  new Array(4, "🔐", "Kuantum Şifre Üreteci", "Kırılması imkânsız yüksek entropili parolalar üretir."),
  new Array(4, "🔒", "SSL & Alan Adı Denetleyici", "Sertifika süresi ve DNS güvenlik kontrolü."),
  new Array(4, "🧬", "Hash & Şifreleme Aracı", "SHA-256, SHA-512 ve Base64 doğrulama aracı."),
  new Array(4, "🧱", "Güvenlik Duvarı Kural Üreteci", "Sunucu port ve IP erişim politikaları yapılandırması."),
  new Array(4, "☁️", "Bulut Depolama Hesaplayıcı", "Yedekleme ve sunucu bant genişliği maliyet hesabı."),
  new Array(4, "🕵️", "Oltalama (Phishing) Analizörü", "Şüpheli bağlantıları risk açısından tarar."),
  new Array(4, "🎫", "JWT Token Çözücü", "Kimlik doğrulama jetonlarının içeriğini inceler."),
  new Array(4, "📜", "Gizlilik Politikası Oluşturucu", "KVKK ve GDPR uyumlu yasal metin taslakları."),
  new Array(4, "📶", "Sistem Kesinti İzleyici", "Web servislerinin yanıt sürelerini ve erişimini ölçer."),
  new Array(5, "📋", "Sprint & Görev Panosu", "Projelerinizi öncelik sırasına göre takip edin."),
  new Array(5, "⏳", "Odaklanma & Pomodoro Sayacı", "Derin çalışma seansları için akıllı zaman yönetimi."),
  new Array(5, "🗒️", "Toplantı Notu & Karar Matrisi", "Toplantı gündemlerini ve aksiyonları düzenler."),
  new Array(5, "🎯", "OKR Hedef Takip Sistemi", "Çeyreklik ekip hedeflerini ölçülebilir kılın."),
  new Array(5, "✏️", "Hızlı Karalama & Not Defteri", "Fikirlerinizi anında kaydeden yerel not alanı."),
  new Array(5, "🌍", "Zaman Dilimi Planlayıcı", "Farklı ülkeler için ortak toplantı saati bulucu."),
  new Array(5, "✉️", "E-Posta Şablon Kütüphanesi", "Profesyonel iş yazışmaları için hazır kalıplar."),
  new Array(5, "🗺️", "Proje Yol Haritası Çizici", "Geliştirme aşamalarını zaman çizelgesine dökün."),
  new Array(5, "🧭", "Karar Verme Matrisi", "Seçenekleri kriterlere göre puanlayarak karar verin.")
);

const MODULES = RAW1.concat(RAW2).map(function(r, i) {
  return {
    id: i + 1,
    cat: CATS.at(r.at(0)),
    icon: r.at(1),
    name: r.at(2),
    desc: r.at(3)
  };
});

let activeCategory = "Tümü";
let favorites = JSON.parse(localStorage.getItem("teknova_favs") || "[]");
let currentUser = null;
let cloudNotes = localStorage.getItem("teknova_notes") || "";

function updateClock() {
  const n = new Date();
  const c = document.getElementById("liveClock");
  const d = document.getElementById("liveDate");
  if (c) c.textContent = n.toLocaleTimeString("tr-TR");
  if (d) {
    d.textContent = n.toLocaleDateString("tr-TR", {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    });
  }
}
setInterval(updateClock, 1000);
updateClock();

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("sidebarBackdrop").classList.toggle("show");
}

function selectCategory(cat, navEl) {
  activeCategory = cat;
  document.querySelectorAll(".nav-item").forEach(function(el) {
    el.classList.toggle("active", el.getAttribute("data-cat") === cat);
  });
  document.querySelectorAll(".cat-tab").forEach(function(btn) {
    const t = btn.textContent;
    btn.classList.toggle("active", (cat === "Tümü" && t.startsWith("Tümü")) || t.includes(cat));
  });
  if (window.innerWidth <= 920 && navEl) toggleSidebar();
  renderModules();
}

function toggleFavorite(id, e) {
  e.stopPropagation();
  if (favorites.includes(id)) {
    favorites = favorites.filter(function(i) { return i !== id; });
  } else {
    favorites.push(id);
  }
  localStorage.setItem("teknova_favs", JSON.stringify(favorites));
  renderFavorites();
  renderModules();
  if (currentUser && window.teknovaDB) {
    window.teknovaDB.collection("teknova_users").doc(currentUser.uid).set({ favorites: favorites }, { merge: true });
  }
}

function renderFavorites() {
  const strip = document.getElementById("favStrip");
  document.getElementById("favCountBadge").textContent = favorites.length;
  const favs = MODULES.filter(function(m) { return favorites.includes(m.id); });
  if (favs.length === 0) {
    strip.innerHTML = '<div style="color:#94a3b8;font-size:13px">Kartlardaki ★ ikonuna tıklayarak favorilere ekleyebilirsiniz.</div>';
    return;
  }
  strip.innerHTML = favs.map(function(m) {
    return '<div class="fav-pill" onclick="openModule(' + m.id + ')"><span>' + m.icon + '</span><span>' + m.name + '</span></div>';
  }).join("");
}

function renderModules() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const grid = document.getElementById("modulesGrid");
  const list = MODULES.filter(function(m) {
    const mc = activeCategory === "Tümü" ? true : activeCategory === "Favoriler" ? favorites.includes(m.id) : m.cat === activeCategory;
    const mq = m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q) || m.cat.toLowerCase().includes(q);
    return mc && mq;
  });
  document.getElementById("gridHeading").textContent = "💠 " + activeCategory + " (" + list.length + " Modül)";
  if (list.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:30px;color:#94a3b8">Eşleşen modül bulunamadı.</div>';
    return;
  }
  grid.innerHTML = list.map(function(m) {
    const cls = favorites.includes(m.id) ? "fav-btn active" : "fav-btn";
    return '<div class="module-card" onclick="openModule(' + m.id + ')">' +
      '<div><div class="card-top"><div class="mod-icon">' + m.icon + '</div>' +
      '<button class="' + cls + '" onclick="toggleFavorite(' + m.id + ', event)">★</button></div>' +
      '<h3>' + m.name + '</h3><p>' + m.desc + '</p></div>' +
      '<div class="card-footer"><span class="cat-tag">' + m.cat + '</span><span class="launch-text">Başlat →</span></div></div>';
  }).join("");
}
function openModule(id) {
  const m = MODULES.find(function(x) { return x.id === id; });
  if (!m) return;
  document.getElementById("modalTitle").innerHTML = m.icon + " " + m.name;
  document.getElementById("modalBody").innerHTML =
    '<p>' + m.desc + '</p>' +
    '<div class="demo-box"><b style="color:#00f0ff;display:block;margin-bottom:4px">Modül Durumu: Hazır (v1.0)</b>' +
    '<span style="font-size:12px;color:#94a3b8">Kategori: ' + m.cat + ' • Kod: #TKN-' + String(m.id).padStart(2, '0') + '</span></div>' +
    '<button class="action-primary" onclick="closeModal()">Çalışma Alanına Dön</button>';
  document.getElementById("moduleModal").style.display = "flex";
}

function openSystemModal(title, text) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = '<p>' + text + '</p><button class="action-primary" onclick="closeModal()">Tamam</button>';
  document.getElementById("moduleModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("moduleModal").style.display = "none";
}

function openAuthModal() {
  const titleEl = document.getElementById("modalTitle");
  const bodyEl = document.getElementById("modalBody");
  if (currentUser) {
    titleEl.textContent = "👤 TEKNOVA Bulut Hesabı";
    bodyEl.innerHTML =
      '<p style="color:#6ee7b7;margin-bottom:10px">● Bağlı Hesap: <b>' + currentUser.email + '</b></p>' +
      '<div class="demo-box"><b style="color:#00f0ff;display:block;margin-bottom:6px">☁️ Bulut Senkronize Notlarım</b>' +
      '<textarea id="cloudNoteInput" rows="4" style="width:100%;background:#050814;color:#fff;border:1px solid #38bdf8;border-radius:8px;padding:8px;font-size:13px">' + cloudNotes + '</textarea>' +
      '<button class="action-primary" style="margin-top:8px" onclick="saveCloudData()">💾 Buluta Kaydet & Senkronize Et</button></div>' +
      '<button class="action-primary" style="background:#ef4444;color:#fff;margin-top:10px" onclick="logoutUser()">Çıkış Yap</button>';
  } else {
    titleEl.textContent = "🔐 TEKNOVA Bulut Giriş / Kayıt";
    bodyEl.innerHTML =
      '<p style="margin-bottom:10px">Favorilerinizi ve notlarınızı bulutta saklamak için giriş yapın veya hesap oluşturun.</p>' +
      '<input type="email" id="authEmail" placeholder="E-posta adresiniz" style="width:100%;padding:10px;margin-bottom:8px;border-radius:9px;background:#050814;border:1px solid #38bdf8;color:#fff">' +
      '<input type="password" id="authPass" placeholder="Şifreniz (en az 6 karakter)" style="width:100%;padding:10px;margin-bottom:8px;border-radius:9px;background:#050814;border:1px solid #38bdf8;color:#fff">' +
      '<div id="authMsg" style="font-size:12px;color:#fbbf24;margin-bottom:6px"></div>' +
      '<div style="display:flex;gap:8px">' +
      '<button class="action-primary" onclick="loginUser()">Giriş Yap</button>' +
      '<button class="action-primary" style="background:linear-gradient(90deg,#a855f7,#6366f1);color:#fff" onclick="registerUser()">Kayıt Ol</button></div>';
  }
  document.getElementById("moduleModal").style.display = "flex";
}

async function loginUser() {
  const email = document.getElementById("authEmail").value.trim();
  const pass = document.getElementById("authPass").value;
  try {
    await window.teknovaAuth.signInWithEmailAndPassword(email, pass);
    closeModal();
  } catch (e) {
    document.getElementById("authMsg").textContent = "Hata: " + e.message;
  }
}

async function registerUser() {
  const email = document.getElementById("authEmail").value.trim();
  const pass = document.getElementById("authPass").value;
  try {
    await window.teknovaAuth.createUserWithEmailAndPassword(email, pass);
    await saveCloudData();
    closeModal();
  } catch (e) {
    document.getElementById("authMsg").textContent = "Hata: " + e.message;
  }
}

function logoutUser() {
  if (window.teknovaAuth) window.teknovaAuth.signOut();
  closeModal();
}

async function saveCloudData() {
  const noteEl = document.getElementById("cloudNoteInput");
  if (noteEl) {
    cloudNotes = noteEl.value;
    localStorage.setItem("teknova_notes", cloudNotes);
  }
  if (currentUser && window.teknovaDB) {
    await window.teknovaDB.collection("teknova_users").doc(currentUser.uid).set({
      email: currentUser.email,
      favorites: favorites,
      notes: cloudNotes,
      updatedAt: new Date().toISOString()
    }, { merge: true });
    alert("Favorileriniz ve notlarınız buluta kaydedildi!");
  }
}

const profileEl = document.querySelector(".profile-chip");
if (profileEl) profileEl.onclick = openAuthModal;

renderFavorites();
renderModules();

(function() {
  const base = new Array("https://www", "gstatic", "com/firebasejs/10.14.1/").join(".");
  const libs = new Array("firebase-app-compat.js", "firebase-auth-compat.js", "firebase-firestore-compat.js");
  let ok = 0;
  libs.forEach(function(f) {
    const s = document.createElement("script");
    s.src = base + f;
    s.onload = function() {
      if (++ok === libs.length) {
               firebase.initializeApp({
          apiKey: "AIzaSyBxZYXhfJITj6VgHHHKoo58_T0kIYHRJ7U",
          authDomain: "vuslat-a9bd5." + "firebaseapp.com",
          projectId: "vuslat-a9bd5",
          storageBucket: "vuslat-a9bd5.firebasestorage.app",
          messagingSenderId: "757001180650",
          appId: "1:757001180650:web:5cfe58fad364e31c830e93",
          measurementId: "G-V03WCWBGB6"
        });

        window.teknovaAuth = firebase.auth();
        window.teknovaDB = firebase.firestore();
        window.teknovaAuth.onAuthStateChanged(async function(user) {
          currentUser = user;
          const metaB = document.querySelector(".profile-meta b");
          const metaS = document.querySelector(".profile-meta small");
          if (user) {
            if (metaB) metaB.textContent = user.email.split("@").at(0);
            if (metaS) metaS.textContent = "● Bulut Senkronize";
            const doc = await window.teknovaDB.collection("teknova_users").doc(user.uid).get();
            if (doc.exists) {
              const d = doc.data();
              if (Array.isArray(d.favorites)) {
                favorites = d.favorites;
                localStorage.setItem("teknova_favs", JSON.stringify(favorites));
                renderFavorites();
                renderModules();
              }
              if (d.notes !== undefined) {
                cloudNotes = d.notes;
                localStorage.setItem("teknova_notes", cloudNotes);
              }
            }
          } else {
            if (metaB) metaB.textContent = "Giriş Yap";
            if (metaS) metaS.textContent = "TEKNOVA Bulut";
          }
        });
      }
    };
    document.body.appendChild(s);
  });
})();
