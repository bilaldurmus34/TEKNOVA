if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

const CATS = [
  "Yapay Zekâ & Otomasyon",
  "Yazılım & Geliştirici",
  "Tasarım & Medya Stüdyo",
  "Veri Analitiği & Finans",
  "Siber Güvenlik & Bulut",
  "Üretkenlik & İş Yönetimi"
];

const RAW1 = [
  [0, "🧠", "NovaChat AI Asistan", "Çok dilli akıllı sohbet ve içerik üretim motoru."],
  [0, "⚙️", "Otomatik İş Akışı Stüdyosu", "Tekrarlayan dijital görevleri tetikleyicilerle otomatikleştirin."],
  [0, "📝", "Akıllı Metin Özetleyici", "Uzun rapor ve belgeleri saniyeler içinde ana hatlara dönüştürür."],
  [0, "🎙️", "Ses Sentez & Dublaj AI", "Metinleri doğal insan tonlamasıyla profesyonel sese çevirir."],
  [0, "👁️", "Görüntü Tanıma Motoru", "Görsellerdeki nesne ve metinleri yüksek doğrulukla analiz eder."],
  [0, "✨", "Prompt Mühendisliği Üssü", "Yapay zekâ modelleri için optimize edilmiş komut şablonları."],
  [0, "📡", "Duygu & Trend Analizörü", "Müşteri yorumları ve sosyal verilerden duygu analizi çıkarır."],
  [0, "🌐", "Akıllı Çeviri Köprüsü", "Teknik metinleri bağlamını koruyarak 40+ dile çevirir."],
  [0, "🤖", "Sanal Müşteri Temsilcisi", "7/24 çalışan bilgi tabanlı destek botu oluşturucu."],
  [1, "⚡", "Kod Üretici & Refactor", "Modern dillerde temiz kod üretimi ve performans iyileştirme."],
  [1, "🔌", "API Test & Simülatör", "REST ve GraphQL uç noktalarını canlı test edin."],
  [1, "🧩", "JSON & XML Biçimlendirici", "Karmaşık veri yapılarını doğrular, sıkıştırır ve düzenler."],
  [1, "🔎", "Regex Laboratuvarı", "Düzenli ifadeleri gerçek zamanlı eşleştirme ile test edin."],
  [1, "🗄️", "SQL Sorgu Optimize Edici", "Yavaş veritabanı sorgularını hızlandıran indeks önerileri."],
  [1, "⏱️", "Web Performans Denetçisi", "Sayfa yükleme hızı ve Core Web Vitals metrik analizi."],
  [1, "🌿", "Git Sürüm Rehberi", "Dal yönetimi ve çakışma çözümü için interaktif komut üreteci."],
  [1, "📦", "Docker Konteyner Üretici", "Uygulamalarınız için hazır Dockerfile ve Compose şablonları."],
  [1, "🐞", "Hata Ayıklama Asistanı", "Hata kayıtlarını analiz ederek kök neden ve çözüm önerir."],
  [2, "🎨", "Neon UI Renk Paleti", "Modern arayüzler için uyumlu gradyan ve neon renkler."],
  [2, "✒️", "SVG Vektör İkon Stüdyosu", "Ölçeklenebilir geometrik ikon ve logo taslakları oluşturun."],
  [2, "🖼️", "Görsel Sıkıştırıcı Pro", "Kalite kaybı olmadan WebP ve PNG boyut küçültme aracı."],
  [2, "🪟", "Glassmorphism CSS Üreteci", "Buzlu cam efektli kartlar için canlı bulanıklık ayarı."],
  [2, "🔤", "Tipografi & Font Eşleştirici", "Başlık ve gövde metinleri için en okunaklı yazı tipi ikilileri."],
  [2, "📱", "Sosyal Medya Şablonları", "Gönderi ve hikâye boyutlarına uygun tasarım ızgaraları."],
  [2, "🧊", "3D Mockup Sahnesi", "Uygulama ekran görüntülerinizi cihaz çerçevelerine yerleştirin."],
  [2, "🎬", "Video Kare Hızı Hesaplayıcı", "Kurgu ve render süreçleri için bit hızı ve boyut hesaplama."],
  [2, "📲", "QR & Barkod Tasarımcısı", "Özel renkli ve logolu yüksek çözünürlüklü QR üretici."]
];
const RAW2 = [
  [3, "📈", "Canlı KPI Gösterge Paneli", "Büyüme, dönüşüm ve gelir metriklerini tek bakışta izleyin."],
  [3, "💳", "Bütçe & Nakit Akışı Planlayıcı", "Gelir-gider dengesi ve aylık tasarruf projeksiyonu."],
  [3, "💹", "Bileşik Getiri Simülatörü", "Uzun vadeli yatırım ve birikim senaryolarını hesaplayın."],
  [3, "🧹", "CSV & Excel Veri Temizleyici", "Tekrarlayan kayıtları ayıklar ve veri tablolarını düzenler."],
  [3, "🧮", "Kâr Marjı & Maliyet Analizi", "Ürün ve hizmetler için başabaş noktası ve kârlılık hesabı."],
  [3, "💱", "Döviz & Birim Dönüştürücü", "Uluslararası para birimleri ve teknik ölçü birimleri."],
  [3, "🧾", "Fatura & Teklif Oluşturucu", "Kurumsal görünümlü proforma fatura ve teklif taslağı."],
  [3, "📊", "Anket & Veri Görselleştirme", "Ham istatistikleri grafik ve özetlere dönüştürür."],
  [3, "⚖️", "Risk & Senaryo Modelleme", "İş kararları için finansal senaryo simülasyonu."],
  [4, "🔐", "Kuantum Şifre Üreteci", "Kırılması imkânsız yüksek entropili parolalar oluşturur."],
  [4, "🔒", "SSL & Alan Adı Denetleyici", "Sertifika geçerlilik süresi ve DNS güvenlik kontrolü."],
  [4, "🧬", "Hash & Şifreleme Aracı", "SHA-256, SHA-512 ve Base64 doğrulama ve dönüştürme."],
  [4, "🧱", "Güvenlik Duvarı Kural Üreteci", "Sunucu port ve IP erişim politikaları yapılandırması."],
  [4, "☁️", "Bulut Depolama Hesaplayıcı", "Yedekleme ve sunucu bant genişliği maliyet hesabı."],
  [4, "🕵️", "Oltalama (Phishing) Analizörü", "Şüpheli bağlantıları ve e-posta başlıklarını tarar."],
  [4, "🎫", "JWT Token Çözücü", "Kimlik doğrulama jetonlarının başlık ve yükünü inceler."],
  [4, "📜", "Gizlilik Politikası Oluşturucu", "KVKK ve GDPR uyumlu yasal metin taslakları hazırlar."],
  [4, "📶", "Sistem Kesinti İzleyici", "Web servislerinin yanıt sürelerini ve erişilebilirliğini ölçer."],
  [5, "📋", "Sprint & Görev Panosu", "Projelerinizi öncelik sırasına göre planlayın ve izleyin."],
  [5, "⏳", "Odaklanma & Pomodoro Sayacı", "Derin çalışma seansları için akıllı zaman yönetimi."],
  [5, "🗒️", "Toplantı Notu & Karar Matrisi", "Toplantı gündemlerini ve aksiyon maddelerini düzenler."],
  [5, "🎯", "OKR Hedef Takip Sistemi", "Çeyreklik şirket ve ekip hedeflerini ölçülebilir kılın."],
  [5, "✏️", "Hızlı Karalama & Not Defteri", "Fikirlerinizi anında kaydeden yerel tarayıcı not alanı."],
  [5, "🌍", "Zaman Dilimi Planlayıcı", "Farklı ülkelerdeki ekipler için ortak toplantı saati."],
  [5, "✉️", "E-Posta Şablon Kütüphanesi", "Profesyonel iş yazışmaları için hazır metin kalıpları."],
  [5, "🗺️", "Proje Yol Haritası Çizici", "Ürün geliştirme aşamalarını zaman çizelgesine dökün."],
  [5, "🧭", "Karar Verme Matrisi", "Seçenekleri kriterlere göre puanlayarak en doğru kararı seçin."]
];

const MODULES = RAW1.concat(RAW2).map((r, i) => ({
  id: i + 1,
  cat: CATS[r],
  icon: r,
  name: r,
  desc: r
}));

let activeCategory = "Tümü";
let favorites = JSON.parse(localStorage.getItem("teknova_favs") || "");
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
  document.querySelectorAll(".nav-item").forEach(el => {
    el.classList.toggle("active", el.getAttribute("data-cat") === cat);
  });
  document.querySelectorAll(".cat-tab").forEach(btn => {
    const t = btn.textContent;
    btn.classList.toggle("active", (cat === "Tümü" && t.startsWith("Tümü")) || t.includes(cat));
  });
  if (window.innerWidth <= 920 && navEl) toggleSidebar();
  renderModules();
}

function toggleFavorite(id, e) {
  e.stopPropagation();
  favorites = favorites.includes(id) ? favorites.filter(i => i !== id) : [...favorites, id];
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
  const favs = MODULES.filter(m => favorites.includes(m.id));
  strip.innerHTML = favs.length
    ? favs.map(m => `<div class="fav-pill" onclick="openModule(${m.id})"><span>${m.icon}</span><span>${m.name}</span></div>`).join("")
    : `<div style="color:#94a3b8;font-size:13px">Kartlardaki ★ ikonuna tıklayarak favorilere ekleyebilirsiniz.</div>`;
}

function renderModules() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const grid = document.getElementById("modulesGrid");
  const list = MODULES.filter(m => {
    const mc = activeCategory === "Tümü" ? true : activeCategory === "Favoriler" ? favorites.includes(m.id) : m.cat === activeCategory;
    const mq = m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q) || m.cat.toLowerCase().includes(q);
    return mc && mq;
  });
  document.getElementById("gridHeading").textContent = `💠 ${activeCategory} (${list.length} Modül)`;
  grid.innerHTML = list.length
    ? list.map(m => `
      <div class="module-card" onclick="openModule(${m.id})">
        <div>
          <div class="card-top">
            <div class="mod-icon">${m.icon}</div>
            <button class="fav-btn ${favorites.includes(m.id) ? 'active' : ''}" onclick="toggleFavorite(${m.id}, event)">★</button>
          </div>
          <h3>${m.name}</h3>
          <p>${m.desc}</p>
        </div>
        <div class="card-footer">
          <span class="cat-tag">${m.cat}</span>
          <span class="launch-text">Başlat →</span>
        </div>
      </div>`).join("")
    : `<div style="grid-column:1/-1;text-align:center;padding:30px;color:#94a3b8">Eşleşen modül bulunamadı.</div>`;
}
function openModule(id) {
  const m = MODULES.find(x => x.id === id);
  if (!m) return;
  document.getElementById("modalTitle").innerHTML = `${m.icon} ${m.name}`;
  document.getElementById("modalBody").innerHTML = `
    <p>${m.desc}</p>
    <div class="demo-box">
      <b style="color:#00f0ff;display:block;margin-bottom:4px">Modül Durumu: Hazır (v1.0)</b>
      <span style="font-size:12px;color:#94a3b8">Kategori: ${m.cat} • Kod: #TKN-${String(m.id).padStart(2, '0')}</span>
    </div>
    <button class="action-primary" onclick="closeModal()">Çalışma Alanına Dön</button>`;
  document.getElementById("moduleModal").style.display = "flex";
}

function openSystemModal(title, text) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = `<p>${text}</p><button class="action-primary" onclick="closeModal()">Tamam</button>`;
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
    bodyEl.innerHTML = `
      <p style="color:#6ee7b7;margin-bottom:10px">● Bağlı Hesap: <b>${currentUser.email}</b></p>
      <div class="demo-box">
        <b style="color:#00f0ff;display:block;margin-bottom:6px">☁️ Bulut Senkronize Notlarım</b>
        <textarea id="cloudNoteInput" rows="4" style="width:100%;background:#050814;color:#fff;border:1px solid #38bdf8;border-radius:8px;padding:8px;font-size:13px">${cloudNotes}</textarea>
        <button class="action-primary" style="margin-top:8px" onclick="saveCloudData()">💾 Buluta Kaydet & Senkronize Et</button>
      </div>
      <button class="action-primary" style="background:#ef4444;color:#fff;margin-top:10px" onclick="logoutUser()">Çıkış Yap</button>`;
  } else {
    titleEl.textContent = "🔐 TEKNOVA Bulut Giriş / Kayıt";
    bodyEl.innerHTML = `
      <p style="margin-bottom:10px">Favorilerinizi ve notlarınızı bulutta saklamak için giriş yapın veya hesap oluşturun.</p>
      <input type="email" id="authEmail" placeholder="E-posta adresiniz" style="width:100%;padding:10px;margin-bottom:8px;border-radius:9px;background:#050814;border:1px solid #38bdf8;color:#fff">
      <input type="password" id="authPass" placeholder="Şifreniz (en az 6 karakter)" style="width:100%;padding:10px;margin-bottom:8px;border-radius:9px;background:#050814;border:1px solid #38bdf8;color:#fff">
      <div id="authMsg" style="font-size:12px;color:#fbbf24;margin-bottom:6px"></div>
      <div style="display:flex;gap:8px">
        <button class="action-primary" onclick="loginUser()">Giriş Yap</button>
        <button class="action-primary" style="background:linear-gradient(90deg,#a855f7,#6366f1);color:#fff" onclick="registerUser()">Kayıt Ol</button>
      </div>`;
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
  const base = ["https://www", "gstatic", "com/firebasejs/10.14.1/"].join(".");
  const libs = ["firebase-app-compat.js", "firebase-auth-compat.js", "firebase-firestore-compat.js"];
  let ok = 0;
  libs.forEach(f => {
    const s = document.createElement("script");
    s.src = base + f;
    s.onload = () => {
      if (++ok === libs.length) {
        firebase.initializeApp({
          apiKey: "AIzaSyBxZYXhfJITj6VgHHHKoo58_T0kIYHRJ7U",
          authDomain: "vuslat-a9bd5." + "firebaseapp.com",
          projectId: "vuslat-a9bd5",
          storageBucket: "vuslat-a9bd5.firebasestorage.app",
          messagingSenderId: "757001180650",
          appId: "1:757001180650:web:cc2cd7c0d2809dfb830e93"
        });
        window.teknovaAuth = firebase.auth();
        window.teknovaDB = firebase.firestore();
        window.teknovaAuth.onAuthStateChanged(async user => {
          currentUser = user;
          const metaB = document.querySelector(".profile-meta b");
          const metaS = document.querySelector(".profile-meta small");
          if (user) {
            if (metaB) metaB.textContent = user.email.split("@");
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
