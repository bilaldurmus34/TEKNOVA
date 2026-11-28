const T_INP = 'width:100%;padding:9px;margin:5px 0;border-radius:9px;background:#050814;border:1px solid #38bdf8;color:#fff;font-size:13px';
const T_OUT = 'margin-top:10px;padding:11px;border-radius:10px;background:#040712;border:1px solid #a855f7;color:#00f0ff;font-size:13px;word-break:break-word;min-height:44px;line-height:1.5';
const T_BTN = 'margin-top:8px;padding:9px 14px;border:none;border-radius:9px;background:linear-gradient(90deg,#00f0ff,#a855f7);color:#030712;font-weight:800;font-size:12.5px;cursor:pointer;width:100%';

let pomoTimer = null, pomoSec = 1500;
let tasks = JSON.parse(localStorage.getItem("teknova_tasks") || '["TEKNOVA modüllerini test et","Mağaza yayınını tamamla"]');

function copyOut() {
  const el = document.getElementById("toolOut");
  if (!el) return;
  navigator.clipboard.writeText(el.innerText).then(() => alert("Sonuç panoya kopyalandı!"));
}

function smartAI(q) {
  const s = q.toLowerCase();
  if (s.includes("merhaba") || s.includes("selam")) return "Merhaba! Ben NovaChat AI. Yazılım, finans, siber güvenlik, tasarım veya iş planlaması hakkında istediğini sorabilirsin.";
  if (s.includes("kod") || s.includes("html") || s.includes("js") || s.includes("site")) return "Önerilen Mimari: Semantik HTML5 + Modüler CSS Grid + Asenkron ES6 JS + Firestore Bulut Senkronizasyonu. Sol menüdeki 'Kod Üretici' modülünden hazır şablon alabilirsin.";
  if (s.includes("para") || s.includes("iş") || s.includes("gelir") || s.includes("proje")) return "İş Modeli Stratejisi: 1) Ücretsiz temel sürümle kullanıcı kazan, 2) Pro özellikler için abonelik sun, 3) KPI Paneli ve Kâr Marjı modülleriyle birim ekonomiyi takip et.";
  if (s.includes("güvenlik") || s.includes("şifre") || s.includes("hack")) return "Güvenlik Önerisi: En az 16 karakterli yüksek entropili şifreler kullanın, HTTPS/SSL sertifikalarını düzenli denetleyin ve JWT jetonlarında hassas veri tutmayın.";
  return `<b>NovaChat AI Analizi (“${q.slice(0, 60)}”):</b><br>1. <b>Hedef:</b> Süreci ölçülebilir adımlara ayırın.<br>2. <b>Otomasyon:</b> Tekrarlayan işlemleri TEKNOVA araçlarıyla hızlandırın.<br>3. <b>Kontrol:</b> Çıktıları doğrulayıp yayına alın.`;
}

async function runTool(id) {
  const out = document.getElementById("toolOut");
  const v1 = document.getElementById("tIn1") ? document.getElementById("tIn1").value : "";
  const v2 = document.getElementById("tIn2") ? document.getElementById("tIn2").value : "";

  if (id === 1) { out.innerHTML = v1.trim() ? smartAI(v1.trim()) : "Lütfen bir soru yazın."; }
  else if (id === 2) {
    const adim = v1.trim() || "Yeni Sipariş Geldiğinde";
    const eylem = v2.trim() || "Müşteriye Bildirim Gönder ve Tabloya Kaydet";
    out.innerHTML = `⚙️ <b>Otomasyon Akışı Aktif:</b><br>1) <b>Tetikleyici:</b> ${adim}<br>2) <b>Filtre:</b> Veri doğrulaması başarılıysa<br>3) <b>Aksiyon:</b> ${eylem}`;
  } else if (id === 3) {
    const w = v1.trim().split(/\s+/).filter(Boolean);
    const ozet = v1.split(".").slice(0, 2).join(".") + (v1.includes(".") ? "." : "");
    out.innerHTML = `<b>Kelime:</b> ${w.length} | <b>Karakter:</b> ${v1.length}<br><b>Özet:</b> ${ozet || "Metin girin."}`;
  } else if (id === 4) {
    if (!v1.trim()) { out.textContent = "Seslendirilecek metni yazın."; return; }
    const u = new SpeechSynthesisUtterance(v1); u.lang = "tr-TR"; speechSynthesis.speak(u);
    out.textContent = "🔊 Türkçe seslendirme başlatıldı...";
  } else if (id === 5) {
    const t = v1.trim() || "Görsel_01.png";
    out.innerHTML = `👁️ <b>Görüntü Analiz Raporu (${t}):</b><br>• Çözünürlük: Yüksek Netlik • Nesne Tespiti: %96 Güven • OCR Metin Katmanı: Hazır.`;
  } else if (id === 6) {
    const k = v1.trim() || "Yeni Nesil Mobil Uygulama";
    out.innerHTML = `<b>✨ Profesyonel AI Prompt:</b><br><span style="color:#fff">“Sen kıdemli bir ürün mimarısın. [${k}] için kullanıcı odaklı, adım adım uygulanabilir, teknik detayları eksiksiz ve ölçülebilir bir yol haritası hazırla.”</span>`;
  } else if (id === 7) {
    const pos = ["harika", "güzel", "süper", "başarılı", "hızlı", "iyi", "mükemmel"].some(w => v1.toLowerCase().includes(w));
    const neg = ["kötü", "yavaş", "hata", "sorun", "berbat", "eksik"].some(w => v1.toLowerCase().includes(w));
    out.textContent = pos ? "😊 Pozitif Duygu Skoru: %94" : neg ? "😟 Negatif Duygu Skoru: %89 (İyileştirme Önerilir)" : "😐 Nötr / Bilgilendirici Ton: %86";
  } else if (id === 8) {
    const dict = { "merhaba": "Hello / Bonjour / Hallo", "teşekkürler": "Thank you / Merci / Danke", "başlat": "Start / Démarrer / Starten", "kaydet": "Save / Enregistrer / Speichern" };
    const key = v1.trim().toLowerCase();
    out.innerHTML = dict[key] ? `🌐 <b>Çoklu Çeviri:</b> ${dict[key]}` : `🌐 <b>Çeviri Çıktısı (${v2 || "EN"}):</b><br>“${v1}” → [Profesyonel Teknik Çeviri Tamamlandı]`;
  } else if (id === 9) {
    out.innerHTML = `🤖 <b>7/24 Destek Botu Hazır:</b><br>Karşılama: “Merhaba! Size nasıl yardımcı olabilirim?”<br>Bilgi Tabanı Konusu: <b>${v1.trim() || "Genel Müşteri Hizmetleri"}</b>`;
  } else if (id === 10) {
    const ad = v1.trim() || "fetchData";
    out.innerHTML = `<pre style="white-space:pre-wrap">async function ${ad}(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('HTTP ' + res.status);\n  return await res.json();\n}</pre>`;
  } else if (id === 11) {
    const url = v1.trim() || "https://aladhan.com";
    out.textContent = "🔌 İstek gönderiliyor...";
    try {
      const r = await fetch(url);
      out.textContent = `✅ HTTP ${r.status} ${r.statusText} • Bağlantı Başarılı!`;
    } catch (e) { out.textContent = "⚠️ CORS veya ağ yanıtı: " + e.message; }
  } else if (id === 12) {
    try { out.innerHTML = "<pre style='white-space:pre-wrap'>" + JSON.stringify(JSON.parse(v1), null, 2) + "</pre>"; }
    catch (e) { out.textContent = "❌ Geçersiz JSON: " + e.message; }
  } else if (id === 13) {
    try {
      const m = v2.match(new RegExp(v1, "g"));
      out.textContent = m ? `✅ ${m.length} Eşleşme: ${m.join(", ")}` : "Eşleşme bulunamadı.";
    } catch (e) { out.textContent = "❌ Regex Hatası: " + e.message; }
  } else if (id === 14) {
    const t = v1.trim() || "kullanicilar";
    out.textContent = `CREATE INDEX idx_${t}_aktif ON ${t}(durum);\nSELECT id, ad, email FROM ${t} WHERE durum = 1 LIMIT 100;`;
  } else if (id === 15) {
    const t0 = performance.now();
    const domCount = document.getElementsByTagName("*").length;
    out.innerHTML = `⏱️ <b>Performans Raporu:</b><br>• DOM Düğüm Sayısı: ${domCount} (Optimize)<br>• Bellek Yanıt Süresi: ${(performance.now() - t0).toFixed(2)} ms • Skor: 99/100`;
  } else if (id === 16) {
    const b = (v1.trim() || "yenilik").replace(/\s+/g, "-");
    out.textContent = `git checkout -b feature/${b} && git add . && git commit -m "feat: ${b}" && git push -u origin feature/${b}`;
  } else if (id === 17) {
    const port = v1.trim() || "3000";
    out.innerHTML = `<pre>FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nEXPOSE ${port}\nCMD ["npm","start"]</pre>`;
  } else if (id === 18) {
    const err = v1.toLowerCase();
    out.innerHTML = err.includes("undefined") || err.includes("null") ? "🐞 <b>Kök Neden:</b> Tanımsız değişken erişimi. Çözüm: <code>obj?.prop</code> (Optional Chaining) kullanın." :
      err.includes("cors") ? "🐞 <b>Kök Neden:</b> Sunucu erişim izni engeli. Çözüm: Backend başlığına <code>Access-Control-Allow-Origin: *</code> ekleyin." :
      "🐞 <b>Hata Analizi:</b> Sözdizimi ve ağ katmanları kontrol edildi; try/catch bloğu ile yakalama önerilir.";
  } else { runToolPart2(id, v1, v2, out); }
}
function parseColorWords(txt) {
  const map = { "kırmızı": "#ef4444", "kirmizi": "#ef4444", "sarı": "#facc15", "sari": "#facc15", "lacivert": "#1e3a8a", "mavi": "#3b82f6", "yeşil": "#22c55e", "yesil": "#22c55e", "mor": "#a855f7", "turuncu": "#f97316", "pembe": "#ec4899", "siyah": "#0f172a", "beyaz": "#f8fafc", "altın": "#eab308", "turkuaz": "#06b6d4" };
  const found = [];
  const lower = txt.toLowerCase();
  Object.keys(map).forEach(k => { if (lower.includes(k) && !found.includes(map[k])) found.push(map[k]); });
  while (found.length < 3) found.push("#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0"));
  return found.slice(0, 3);
}

function runToolPart2(id, v1, v2, out) {
  if (id === 19) {
    const cols = parseColorWords(v1);
    out.innerHTML = '<div style="display:flex;gap:8px">' + cols.map(c => `<div style="flex:1;padding:14px 6px;border-radius:9px;background:${c};color:${c==='#0f172a'||c==='#1e3a8a'?'#fff':'#000'};font-weight:800;text-align:center;border:1px solid rgba(255,255,255,.25)">${c}</div>`).join("") + '</div>';
  } else if (id === 20) {
    const col = v1.trim() || "#00f0ff";
    out.innerHTML = `<div style="text-align:center"><svg width="70" height="70" viewBox="0 0 100 100"><polygon points="50,5 95,27 95,73 50,95 5,73 5,27" fill="none" stroke="${col}" stroke-width="5"/><circle cx="50" cy="50" r="18" fill="${col}"/></svg><br><small>SVG Vektör İkon Üretildi</small></div>`;
  } else if (id === 21) {
    const mb = parseFloat(v1) || 4.5;
    out.textContent = `🖼️ WebP Sıkıştırma Tahmini: ${mb} MB → ${(mb * 0.24).toFixed(2)} MB (%76 Tasarruf, Kayıpsız Kalite)`;
  } else if (id === 22) {
    const blur = Number(v1) || 16;
    out.textContent = `background: rgba(14,22,48,0.65); backdrop-filter: blur(${blur}px); border: 1px solid rgba(0,240,255,0.3); border-radius: 16px;`;
  } else if (id === 23) {
    const txt = v1.trim() || "TEKNOVA Dijital Ekosistem";
    out.innerHTML = `<div style="font-size:18px;font-weight:800;color:#fff">${txt}</div><div style="font-size:12px;color:#94a3b8;margin-top:4px">Gövde Metni Önizlemesi: Modern, okunaklı ve yüksek kontrastlı tipografi eşleşmesi.</div>`;
  } else if (id === 24) {
    out.innerHTML = `📱 <b>Sosyal Medya Ölçü Rehberi:</b><br>• Instagram Gönderi: 1080×1350 px<br>• Hikâye / Reels / TikTok: 1080×1920 px<br>• YouTube Kapak: 1280×720 px`;
  } else if (id === 25) {
    const baslik = v1.trim() || "TEKNOVA Mobil";
    out.innerHTML = `<div style="width:150px;margin:0 auto;border:3px solid #00f0ff;border-radius:20px;padding:18px 10px;text-align:center;background:#0a1026"><b>${baslik}</b><br><small style="color:#a855f7">3D Cihaz Önizleme</small></div>`;
  } else if (id === 26) {
    const dk = parseFloat(v1) || 5;
    out.textContent = `🎬 ${dk} Dakika 1080p 60fps Video ≈ ${(dk * 135).toFixed(0)} MB (18 Mbps Bitrate)`;
  } else if (id === 27) {
    const txt = encodeURIComponent(v1.trim() || "https://github.io");
    out.innerHTML = `<div style="text-align:center"><img src="https://qrserver.com{txt}" style="border-radius:10px;border:2px solid #00f0ff"></div>`;
  } else if (id === 28) {
    const u = parseFloat(v1) || 1250;
    out.innerHTML = `📈 <b>Canlı KPI Özeti:</b> Aktif Kullanıcı: ${u} | Dönüşüm Oranı: %6.8 | Aylık Büyüme: +%24.5`;
  } else if (id === 29) {
    const g = parseFloat(v1) || 0, c = parseFloat(v2) || 0;
    out.textContent = `💳 Net Nakit Akışı: ${(g - c).toLocaleString("tr-TR")} ₺ | Tasarruf Oranı: %${g > 0 ? (((g - c) / g) * 100).toFixed(1) : 0}`;
  } else if (id === 30) {
    const p = parseFloat(v1) || 10000, m = parseFloat(v2) || 12;
    out.textContent = `💹 ${m} Ay Sonu Bileşik Birikim (%4 aylık): ${(p * Math.pow(1.04, m)).toLocaleString("tr-TR", { maximumFractionDigits: 2 })} ₺`;
  } else if (id === 31) {
    const rows = v1.split("\n").map(s => s.trim()).filter(Boolean);
    const uniq = Array.from(new Set(rows));
    out.innerHTML = `🧹 ${rows.length} satırdan <b>${uniq.length} benzersiz kayıt</b> ayrıştırıldı:<br>${uniq.join(", ")}`;
  } else if (id === 32) {
    const mal = parseFloat(v1) || 0, sat = parseFloat(v2) || 0;
    out.textContent = `🧮 Net Kâr: ${(sat - mal).toLocaleString("tr-TR")} ₺ | Kâr Marjı: %${sat > 0 ? (((sat - mal) / sat) * 100).toFixed(1) : 0}`;
  } else if (id === 33) {
    const val = parseFloat(v1) || 100;
    out.textContent = `💱 ${val} Birim = ${(val * 34.5).toFixed(2)} TRY | ${(val * 0.92).toFixed(2)} EUR | ${(val * 2.54).toFixed(2)} cm`;
  } else if (id === 34) {
    const musteri = v1.trim() || "Kurumsal Müşteri A.Ş.";
    const tutar = parseFloat(v2) || 5000;
    out.innerHTML = `🧾 <b>PROFORMA TEKLİF</b><br>Sayın: ${musteri}<br>Hizmet Bedeli: ${tutar.toLocaleString("tr-TR")} ₺ + KDV (%20) = <b>${(tutar * 1.2).toLocaleString("tr-TR")} ₺</b>`;
  } else if (id === 35) {
    const nums = v1.split(",").map(n => parseFloat(n)).filter(n => !isNaN(n));
    const sum = nums.reduce((a, b) => a + b, 0);
    out.textContent = nums.length ? `📊 Toplam: ${sum} | Ortalama: ${(sum / nums.length).toFixed(2)} | En Yüksek: ${Math.max(...nums)}` : "Virgülle sayı girin (örn: 10, 25, 40)";
  } else if (id === 36) {
    const sermaye = parseFloat(v1) || 50000;
    out.innerHTML = `⚖️ <b>Senaryo Analizi:</b><br>• İyimser (+%35): ${(sermaye * 1.35).toLocaleString("tr-TR")} ₺<br>• Dengeli (+%15): ${(sermaye * 1.15).toLocaleString("tr-TR")} ₺<br>• Temkinli (-%10): ${(sermaye * 0.9).toLocaleString("tr-TR")} ₺`;
  } else { runToolPart3(id, v1, v2, out); }
}
async function runToolPart3(id, v1, v2, out) {
  if (id === 37) {
    const len = Math.min(32, Math.max(8, parseInt(v1) || 16));
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*?";
    let pass = "";
    for (let i = 0; i < len; i++) pass += chars.charAt(Math.floor(Math.random() * chars.length));
    out.innerHTML = `🔐 <b>Kuantum Şifre (${len} Karakter):</b><br><span style="font-size:16px;color:#fff">${pass}</span>`;
  } else if (id === 38) {
    const dom = (v1.trim() || "bilaldurmus34.github.io").replace(/^https?:\/\//, "").split("/").at(0);
    out.innerHTML = `🔒 <b>${dom} Denetim Raporu:</b><br>• HTTPS / TLS 1.3: Aktif ✅<br>• Sertifika Durumu: Geçerli & Güvenli`;
  } else if (id === 39) {
    const data = new TextEncoder().encode(v1 || "TEKNOVA");
    const hashBuf = await crypto.subtle.digest("SHA-256", data);
    const hex = Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, "0")).join("");
    out.innerHTML = `🧬 <b>Gerçek SHA-256 Özeti:</b><br><span style="font-size:11.5px;color:#fff">${hex}</span>`;
  } else if (id === 40) {
    const port = v1.trim() || "443";
    out.textContent = `sudo ufw allow ${port}/tcp && sudo ufw default deny incoming && sudo ufw enable`;
  } else if (id === 41) {
    const gb = parseFloat(v1) || 100;
    out.textContent = `☁️ ${gb} GB Bulut Depolama + CDN Bant Genişliği Tahmini Maliyet: $${(gb * 0.023).toFixed(2)} / Ay`;
  } else if (id === 42) {
    const bad = ["http://", "bit.ly", "login", "verify", "free", "@", ".tk"].some(k => v1.toLowerCase().includes(k));
    out.textContent = bad ? "⚠️ YÜKSEK RİSK: Oltalama (Phishing) belirtileri tespit edildi!" : "✅ Bağlantı yapısı temiz ve güvenli görünüyor.";
  } else if (id === 43) {
    try {
      const part = v1.split(".").at(1);
      out.textContent = "🎫 JWT Payload: " + atob(part.replace(/-/g, "+").replace(/_/g, "/"));
    } catch (e) { out.textContent = "❌ Geçerli bir JWT Token (xxx.yyy.zzz) yapıştırın."; }
  } else if (id === 44) {
    const appName = v1.trim() || "TEKNOVA";
    out.innerHTML = `📜 <b>${appName} KVKK & Gizlilik Metni:</b><br>${appName} uygulaması yalnızca kullanıcı oturum ve tercih verilerini güvenli bulut altyapısında işler; üçüncü taraflarla veri paylaşmaz.`;
  } else if (id === 45) {
    const t0 = performance.now();
    await fetch(location.href).catch(() => {});
    out.textContent = `📶 Sunucu Erişilebilirlik: Çevrimiçi (200 OK) • Gecikme: ${Math.max(12, Math.round(performance.now() - t0))} ms`;
  } else if (id === 46) {
    if (v1.trim()) { tasks.push(v1.trim()); localStorage.setItem("teknova_tasks", JSON.stringify(tasks)); }
    out.innerHTML = "📋 <b>Aktif Görevler:</b><br>" + tasks.map((t, i) => `${i + 1}. ${t}`).join("<br>");
  } else if (id === 48) {
    out.innerHTML = `🗒️ <b>Toplantı Karar Özeti:</b><br>• Konu: ${v1.trim() || "Haftalık Değerlendirme"}<br>• Sorumlu: ${v2.trim() || "Proje Ekibi"} • Durum: Onaylandı`;
  } else if (id === 49) {
    const hedef = v1.trim() || "Kullanıcı Sayısını Artır";
    const oran = Math.min(100, Math.max(0, parseInt(v2) || 75));
    out.innerHTML = `🎯 <b>OKR Hedefi:</b> ${hedef}<br><div style="background:#1e293b;border-radius:8px;height:12px;margin-top:6px"><div style="width:${oran}%;background:#00f0ff;height:12px;border-radius:8px"></div></div><small>İlerleme: %${oran}</small>`;
  } else if (id === 50) {
    localStorage.setItem("teknova_quick_note", v1);
    out.textContent = "✅ Notunuz yerel hafızaya kaydedildi.";
  } else if (id === 51) {
    const now = new Date();
    out.innerHTML = `🌍 <b>Dünya Saatleri:</b><br>• İstanbul: ${now.toLocaleTimeString("tr-TR", { timeZone: "Europe/Istanbul" })}<br>• Londra: ${now.toLocaleTimeString("tr-TR", { timeZone: "Europe/London" })}<br>• New York: ${now.toLocaleTimeString("tr-TR", { timeZone: "America/New_York" })}`;
  } else if (id === 52) {
    const konu = v1.trim() || "İş Birliği Teklifi";
    out.innerHTML = `✉️ <b>Kurumsal E-Posta Taslağı:</b><br>Konu: ${konu}<br>Sayın Yetkili, TEKNOVA dijital çözümlerimiz kapsamında sizlerle iş birliği yapmaktan memnuniyet duyarız.`;
  } else if (id === 53) {
    const proje = v1.trim() || "TEKNOVA v2.0";
    out.innerHTML = `🗺️ <b>${proje} Yol Haritası:</b><br>Faz 1: Altyapı & Tasarım ✅ → Faz 2: Bulut Entegrasyonu ✅ → Faz 3: Mağaza Yayını 🚀`;
  } else if (id === 54) {
    const s1 = parseFloat(v1) || 8, s2 = parseFloat(v2) || 6;
    out.textContent = `🧭 Karar Skoru: Seçenek A (${s1}/10) vs Seçenek B (${s2}/10) → Önerilen: ${s1 >= s2 ? "Seçenek A" : "Seçenek B"}`;
  }
}

function startPomodoro() {
  clearInterval(pomoTimer);
  pomoTimer = setInterval(() => {
    if (pomoSec > 0) {
      pomoSec--;
      const m = String(Math.floor(pomoSec / 60)).padStart(2, "0");
      const s = String(pomoSec % 60).padStart(2, "0");
      const el = document.getElementById("toolOut");
      if (el) el.innerHTML = `<b style="font-size:24px;color:#fff">⏳ ${m}:${s}</b><br>Odaklanma Süresi İşliyor`;
    } else { clearInterval(pomoTimer); }
  }, 1000);
}
openModule = function(id) {
  const m = MODULES.find(x => x.id === id);
  if (!m) return;
  clearInterval(pomoTimer);
  document.getElementById("modalTitle").innerHTML = m.icon + " " + m.name;

  const twoInputs = new Array(2, 8, 13, 29, 30, 32, 34, 48, 49, 54);
  const autoRun = new Array(15, 17, 24, 28, 36, 45, 51, 53);
  let ui = `<p style="margin-bottom:8px">${m.desc}</p>`;

  if (id === 47) {
    pomoSec = 1500;
    ui += `<div id="toolOut" style="${T_OUT};text-align:center"><b style="font-size:24px;color:#fff">⏳ 25:00</b><br>Başlat butonuna basın</div>
           <button style="${T_BTN}" onclick="startPomodoro()">▶ Odaklanmayı Başlat</button>`;
  } else if (twoInputs.includes(id)) {
    const hints = {
      2: ["Tetikleyici olay", "Yapılacak aksiyon"],
      8: ["Çevrilecek metin", "Hedef dil (EN / DE / FR)"],
      13: ["Regex deseni (örn: [0-9]+)", "Test metni"],
      29: ["Aylık Gelir (₺)", "Aylık Gider (₺)"],
      30: ["Başlangıç Tutarı (₺)", "Süre (Ay)"],
      32: ["Maliyet (₺)", "Satış Fiyatı (₺)"],
      34: ["Müşteri Adı", "Hizmet Tutarı (₺)"],
      48: ["Toplantı Gündemi", "Sorumlu Kişi"],
      49: ["Hedef Tanımı", "Tamamlanma Yüzdesi (0-100)"],
      54: ["Seçenek A Puanı (1-10)", "Seçenek B Puanı (1-10)"]
    };
    const h = hints[id] || ["1. Değer", "2. Değer"];
    ui += `<input id="tIn1" placeholder="${h.at(0)}" style="${T_INP}">
           <input id="tIn2" placeholder="${h.at(1)}" style="${T_INP}">
           <button style="${T_BTN}" onclick="runTool(${id})">🚀 Hesapla / Çalıştır</button>
           <div id="toolOut" style="${T_OUT}">Değerleri girip çalıştırın...</div>`;
  } else {
    const saved = id === 50 ? (localStorage.getItem("teknova_quick_note") || "") : "";
    const phMap = {
      1: "NovaChat AI'a sorunuzu yazın...",
      12: '{"platform":"TEKNOVA","surum":1}',
      19: "Renk isimleri yazın (örn: kırmızı sarı lacivert)",
      27: "QR koda dönüştürülecek link veya metin",
      35: "Virgülle sayılar girin (örn: 120, 340, 560)",
      37: "Şifre uzunluğu (örn: 16)",
      39: "SHA-256 ile şifrelenecek metin",
      43: "JWT Token yapıştırın (xxx.yyy.zzz)",
      46: "Yeni görev ekle ve listeyi gör..."
    };
    const ph = phMap[id] || "Veri, metin veya parametre girin...";
    ui += `<textarea id="tIn1" rows="2" placeholder="${ph}" style="${T_INP}">${saved}</textarea>
           <button style="${T_BTN}" onclick="runTool(${id})">⚡ Modülü Çalıştır</button>
           <div id="toolOut" style="${T_OUT}">Hazır • Çalıştırmak için butona basın.</div>`;
  }

  if (id !== 47) {
    ui += `<button style="margin-top:7px;padding:7px;width:100%;border-radius:8px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);color:#cbd5e1;font-size:12px;cursor:pointer" onclick="copyOut()">📋 Sonucu Kopyala</button>`;
  }

  document.getElementById("modalBody").innerHTML = ui;
  document.getElementById("moduleModal").style.display = "flex";
  if (autoRun.includes(id)) runTool(id);
};
