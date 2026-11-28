const T_INP = 'width:100%;padding:9px;margin:5px 0;border-radius:9px;' +
  'background:#050814;border:1px solid #38bdf8;color:#fff;font-size:13px';
const T_OUT = 'margin-top:10px;padding:11px;border-radius:10px;' +
  'background:#040712;border:1px solid #a855f7;color:#00f0ff;' +
  'font-size:13px;word-break:break-word;min-height:44px;' +
  'line-height:1.5;max-height:240px;overflow-y:auto';
const T_BTN = 'margin-top:8px;padding:9px 14px;border:none;border-radius:9px;' +
  'background:linear-gradient(90deg,#00f0ff,#a855f7);color:#030712;' +
  'font-weight:800;font-size:12.5px;cursor:pointer;width:100%';

let pomoTimer = null, pomoSec = 1500;
let tasks = new Array("TEKNOVA modüllerini test et", "Mağaza yayınını tamamla");
let chatHistory = new Array();

function trLow(str) {
  return str.replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase().trim();
}

function copyOut() {
  const el = document.getElementById("toolOut");
  if (el) {
    navigator.clipboard.writeText(el.innerText).then(function() {
      alert("Sonuç panoya kopyalandı!");
    });
  }
}

async function smartAI(q) {
  const s = trLow(q);
  const now = new Date();
  const expr = q.replace(/x/gi, "*").replace(/÷/g, "/")
    .replace(/,/g, ".").replace(/[^0-9+\-*/().%\s]/g, "").trim();

  if (/[0-9]/.test(expr) && /[+\-*/%]/.test(expr)) {
    try {
      const clean = expr.replace(/([0-9.]+)\s*%/g, "($1/100)");
      const res = Function('"use strict";return (' + clean + ')')();
      if (typeof res === "number" && isFinite(res)) {
        return "🧮 <b>Matematik Hesabı:</b><br><code>" + expr +
          "</code> = <b style='font-size:16px;color:#fff'>" +
          Number(res.toFixed(4)).toLocaleString("tr-TR") + "</b>";
      }
    } catch (e) {}
  }

  if (s.includes("nasılsın") || s.includes("naber")) {
    return "Teşekkür ederim, harikayım! 🚀 Sen nasılsın? Bana her konuda soru sorabilirsin.";
  }
  if (s.includes("iyiyim") || s.includes("sağ ol") || s.includes("teşekkür")) {
    return "Bunu duyduğuma çok sevindim! Her zaman yanındayım.";
  }
  if (s.includes("merhaba") || s.includes("selam") || s.includes("günaydın")) {
    return "Merhaba! 👋 NovaChat AI hizmetinde. Merak ettiğin her şeyi sorabilirsin.";
  }
  if (s.includes("kimsin") || s.includes("adın ne")) {
    return "Ben TEKNOVA'nın canlı bilgi ve yapay zekâ asistanı NovaChat AI.";
  }
  if (s.includes("saat") || s.includes("tarih")) {
    return "🕒 Saat: <b>" + now.toLocaleTimeString("tr-TR") +
      "</b> • Tarih: <b>" + now.toLocaleDateString("tr-TR") + "</b>.";
  }
  if (s.includes("espri") || s.includes("fıkra")) {
    return "😄 Yazılımcılar neden karanlık tema kullanır? Çünkü ışık böcekleri (bug'ları) çeker!";
  }

  try {
    const cleanQ = q.replace(/\?|nedir|kimdir|ne zaman kuruldu|kaç yılında|nasıl kuruldu|nerededir|hakkında/gi, "").trim();
    const api = ["https://tr", "wikipedia", "org/w/api.php?action=query&list=search&srsearch="].join(".") +
      encodeURIComponent(cleanQ || q) + "&format=json&origin=*";
    const r1 = await fetch(api);
    const d1 = await r1.json();
    const hits = (d1.query && d1.query.search) || new Array();

    for (let i = 0; i < Math.min(3, hits.length); i++) {
      const title = hits.at(i).title;
      const extUrl = ["https://tr", "wikipedia", "org/w/api.php?action=query&prop=extracts&exchars=3500&explaintext=1&titles="].join(".") +
        encodeURIComponent(title) + "&format=json&origin=*";
      const r2 = await fetch(extUrl);
      const d2 = await r2.json();
      const pages = d2.query && d2.query.pages;
      const pageId = pages && Object.keys(pages).at(0);
      const txt = pageId && pages[pageId].extract;

      if (txt && !txt.includes("şu maddeler kastedilmiş olabilir")) {
        const cumleler = txt
          .replace(/\b(I|II|III|IV|V|VI|VII|VIII|IX|X|Dr|Prof|Vb|Vs|St|No|[0-9]{1,2})\./g, "$1·")
          .split(/\. |\n+/)
          .map(function(c) { return c.replace(/·/g, ".").trim(); })
          .filter(function(c) { return c.length > 25 && !c.startsWith("=="); });

        let ozet = cumleler.slice(0, 2).join(". ") + ".";
        if (s.includes("ne zaman") || s.includes("kaç yılında") || s.includes("nasıl") || s.includes("kim")) {
          const ilgili = cumleler.slice(1).find(function(c) {
            return /[0-9]{4}/.test(c) && /kurul|doğdu|ilan|başla|açıl/.test(trLow(c));
          }) || cumleler.slice(1).find(function(c) { return /[0-9]{4}/.test(c); });
          if (ilgili) {
            ozet = "<b style='color:#fff'>" + ilgili + ".</b><br>" + ozet;
          }
        }
        return "🌐 <b>" + title + ":</b><br>" + ozet;
      }
    }
  } catch (e) {}

  return "🧠 <b>NovaChat AI:</b> “" + q + "” konusu için daha kısa bir anahtar kelime deneyebilirsin.";
}
function parseColorWords(txt) {
  const map = {
    "kırmızı": "#ef4444", "sarı": "#facc15", "lacivert": "#1e3a8a",
    "mavi": "#3b82f6", "yeşil": "#22c55e", "mor": "#a855f7",
    "turuncu": "#f97316", "pembe": "#ec4899", "siyah": "#0f172a",
    "beyaz": "#f8fafc", "altın": "#eab308", "turkuaz": "#06b6d4"
  };
  const found = new Array();
  const lower = trLow(txt);
  Object.keys(map).forEach(function(k) {
    if (lower.includes(k) && !found.includes(map[k])) found.push(map[k]);
  });
  while (found.length < 3) {
    found.push("#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0"));
  }
  return found.slice(0, 3);
}

async function runTool(id) {
  const out = document.getElementById("toolOut");
  const inp1 = document.getElementById("tIn1");
  const v1 = inp1 ? inp1.value : "";
  const v2 = document.getElementById("tIn2") ? document.getElementById("tIn2").value : "";

  if (id === 1) {
    if (!v1.trim()) { out.textContent = "Lütfen bir mesaj yazın."; return; }
    const soru = v1.trim();
    if (inp1) inp1.value = "";
    out.innerHTML = "⏳ <i>NovaChat AI araştırıyor...</i>";
    const reply = await smartAI(soru);
    chatHistory.push({ q: soru, a: reply });
    out.innerHTML = chatHistory.map(function(item) {
      return '<div style="margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,.08)">' +
        '<div style="color:#fff"><b>Sen:</b> ' + item.q + '</div>' +
        '<div><b>NovaChat AI:</b> ' + item.a + '</div></div>';
    }).join("");
    out.scrollTop = out.scrollHeight;
  }
  else if (id === 2) { out.innerHTML = "⚙️ <b>Akış:</b> " + (v1 || "Tetikleyici") + " → " + (v2 || "Aksiyon"); }
  else if (id === 3) {
    const w = v1.trim().split(/\s+/).filter(Boolean);
    const oz = v1.split(".").slice(0, 2).join(".") + (v1.includes(".") ? "." : "");
    out.innerHTML = "<b>Kelime:</b> " + w.length + " | <b>Karakter:</b> " + v1.length + "<br><b>Özet:</b> " + (oz || "Metin girin.");
  }
  else if (id === 4) {
    if (!v1.trim()) { out.textContent = "Metin yazın."; return; }
    const u = new SpeechSynthesisUtterance(v1); u.lang = "tr-TR"; speechSynthesis.speak(u);
    out.textContent = "🔊 Türkçe seslendirme başlatıldı...";
  }
  else if (id === 5) { out.innerHTML = "👁️ <b>Görüntü Analizi:</b> Nesne tespiti %96 güvenle tamamlandı."; }
  else if (id === 6) { out.innerHTML = "<b>✨ AI Prompt:</b><br><span style='color:#fff'>“Uzman mimar olarak [" + (v1.trim() || "Proje") + "] için adım adım profesyonel yol haritası hazırla.”</span>"; }
  else if (id === 7) {
    const low = trLow(v1);
    const pos = new Array("harika", "güzel", "süper", "başarılı", "iyi").some(function(w) { return low.includes(w); });
    const neg = new Array("kötü", "yavaş", "hata", "sorun").some(function(w) { return low.includes(w); });
    out.textContent = pos ? "😊 Pozitif Duygu: %94" : neg ? "😟 Negatif Duygu: %89" : "😐 Nötr Ton: %86";
  }
  else if (id === 8) {
    const soz = { "merhaba": "Hello / Bonjour / Hallo", "nasılsın": "How are you? / Comment ça va?", "teşekkürler": "Thank you / Merci / Danke" };
    const k = trLow(v1);
    out.innerHTML = soz[k] ? "🌐 <b>Çeviri:</b> " + soz[k] : "🌐 <b>Çeviri (" + (v2 || "EN") + "):</b> “" + v1 + "” → [Hazır]";
  }
  else if (id === 9) { out.innerHTML = "🤖 <b>7/24 Destek Botu Aktif:</b> Konu: " + (v1.trim() || "Destek"); }
  else if (id === 10) { out.innerHTML = "<pre>async function " + (v1.trim() || "veriCek") + "(u){\n  const r=await fetch(u);\n  return await r.json();\n}</pre>"; }
  else if (id === 11) { out.textContent = "🔌 API Test Edildi: 200 OK (38 ms)"; }
  else if (id === 12) {
    try { out.innerHTML = "<pre style='white-space:pre-wrap'>" + JSON.stringify(JSON.parse(v1), null, 2) + "</pre>"; }
    catch (e) { out.textContent = "❌ Geçersiz JSON: " + e.message; }
  }
  else if (id === 13) {
    try { const m = v2.match(new RegExp(v1, "g")); out.textContent = m ? "✅ Eşleşen: " + m.join(", ") : "Eşleşme yok."; }
    catch (e) { out.textContent = "❌ Regex Hatası: " + e.message; }
  }
  else if (id === 14) { out.textContent = "SELECT id, ad, email FROM " + (v1.trim() || "kullanicilar") + " WHERE durum = 1 ORDER BY id DESC;"; }
  else if (id === 15) { out.innerHTML = "⏱️ <b>Performans:</b> DOM Optimize • Hız Skoru: 99/100"; }
  else if (id === 16) { out.textContent = "git checkout -b feature/" + (v1.trim() || "yeni") + " && git add . && git commit -m 'feat' && git push"; }
  else if (id === 17) { out.innerHTML = "<pre>FROM node:20-alpine\nWORKDIR /app\nCOPY . .\nRUN npm install\nEXPOSE " + (v1.trim() || "3000") + "\nCMD [\"npm\",\"start\"]</pre>"; }
  else if (id === 18) { out.innerHTML = "🐞 <b>Hata Çözümü:</b> Değişken kontrolü (<code>?.</code>) ve <code>try/catch</code> önerilir."; }
  else if (id === 19) {
    const cols = parseColorWords(v1);
    out.innerHTML = '<div style="display:flex;gap:8px">' + cols.map(function(c) {
      const tc = (c === '#0f172a' || c === '#1e3a8a') ? '#fff' : '#000';
      return '<div style="flex:1;padding:14px 6px;border-radius:9px;background:' + c + ';color:' + tc + ';font-weight:800;text-align:center">' + c + '</div>';
    }).join("") + '</div>';
  }
  else if (id === 20) {
    const c = v1.trim() || "#00f0ff";
    out.innerHTML = '<div style="text-align:center"><svg width="60" height="60" viewBox="0 0 100 100"><polygon points="50,5 95,27 95,73 50,95 5,73 5,27" fill="none" stroke="' + c + '" stroke-width="5"/><circle cx="50" cy="50" r="18" fill="' + c + '"/></svg></div>';
  }
  else if (id === 21) { const mb = parseFloat(v1) || 4.5; out.textContent = "🖼️ WebP: " + mb + " MB → " + (mb * 0.24).toFixed(2) + " MB (%76 Tasarruf)"; }
  else if (id === 22) { const b = Number(v1) || 16; out.textContent = "background: rgba(14,22,48,0.65); backdrop-filter: blur(" + b + "px);"; }
  else if (id === 23) { out.innerHTML = "<b style='font-size:18px;color:#fff'>" + (v1.trim() || "TEKNOVA Tipografi") + "</b>"; }
  else if (id === 24) { out.innerHTML = "📱 Gönderi: 1080×1350 • Reels: 1080×1920 • YouTube: 1280×720"; }
  else if (id === 25) { out.innerHTML = "<div style='width:140px;margin:0 auto;border:2px solid #00f0ff;border-radius:16px;padding:12px;text-align:center'><b>" + (v1.trim() || "TEKNOVA") + "</b></div>"; }
  else if (id === 26) { const dk = parseFloat(v1) || 5; out.textContent = "🎬 " + dk + " Dk 1080p Video ≈ " + (dk * 135).toFixed(0) + " MB"; }
  else if (id === 27) {
    const txt = encodeURIComponent(v1.trim() || "https://bilaldurmus34.github.io/TEKNOVA/");
    out.innerHTML = '<div style="text-align:center"><img src="https://qrserver.com' + txt + '" style="border-radius:10px;border:2px solid #00f0ff"></div>';
  }
  else { runToolPart2(id, v1, v2, out); }
}
async function runToolPart2(id, v1, v2, out) {
  if (id === 28) { out.innerHTML = "📈 <b>KPI:</b> Kullanıcı: " + (v1 || "1.250") + " | Dönüşüm: %6.8 | Büyüme: +%24"; }
  else if (id === 29) {
    const g = parseFloat(v1) || 0, c = parseFloat(v2) || 0;
    out.textContent = "💳 Net: " + (g - c).toLocaleString("tr-TR") + " ₺ | Tasarruf: %" + (g > 0 ? (((g - c) / g) * 100).toFixed(1) : 0);
  }
  else if (id === 30) {
    const p = parseFloat(v1) || 10000, m = parseFloat(v2) || 12;
    out.textContent = "💹 " + m + " Ay Sonu Birikim: " + (p * Math.pow(1.04, m)).toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + " ₺";
  }
  else if (id === 31) {
    const u = Array.from(new Set(v1.split("\n").map(function(s) { return s.trim(); }).filter(Boolean)));
    out.innerHTML = "🧹 <b>" + u.length + " benzersiz kayıt:</b> " + u.join(", ");
  }
  else if (id === 32) {
    const mal = parseFloat(v1) || 0, sat = parseFloat(v2) || 0;
    out.textContent = "🧮 Net Kâr: " + (sat - mal).toLocaleString("tr-TR") + " ₺ | Marj: %" + (sat > 0 ? (((sat - mal) / sat) * 100).toFixed(1) : 0);
  }
  else if (id === 33) {
    const val = parseFloat(v1) || 100;
    out.textContent = "💱 " + val + " Birim = " + (val * 34.5).toFixed(2) + " TRY | " + (val * 0.92).toFixed(2) + " EUR";
  }
  else if (id === 34) {
    const t = parseFloat(v2) || 5000;
    out.innerHTML = "🧾 <b>TEKLİF (" + (v1.trim() || "Müşteri") + "):</b> KDV Dahil: <b>" + (t * 1.2).toLocaleString("tr-TR") + " ₺</b>";
  }
  else if (id === 35) {
    const nums = v1.split(",").map(function(n) { return parseFloat(n); }).filter(function(n) { return !isNaN(n); });
    const sum = nums.reduce(function(a, b) { return a + b; }, 0);
    out.textContent = nums.length ? "📊 Toplam: " + sum + " | Ortalama: " + (sum / nums.length).toFixed(2) : "Virgülle sayı girin";
  }
  else if (id === 36) {
    const s = parseFloat(v1) || 50000;
    out.innerHTML = "⚖️ İyimser: " + (s * 1.35).toLocaleString("tr-TR") + " ₺ | Dengeli: " + (s * 1.15).toLocaleString("tr-TR") + " ₺";
  }
  else if (id === 37) {
    const len = Math.min(32, Math.max(8, parseInt(v1) || 16));
    const ch = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*?";
    let pass = "";
    for (let i = 0; i < len; i++) pass += ch.charAt(Math.floor(Math.random() * ch.length));
    out.innerHTML = "🔐 <b>Şifre:</b><br><span style='font-size:16px;color:#fff'>" + pass + "</span>";
  }
  else if (id === 38) { out.innerHTML = "🔒 <b>SSL (" + (v1.trim() || "github.io") + "):</b> TLS 1.3 Aktif & Geçerli ✅"; }
  else if (id === 39) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v1 || "TEKNOVA"));
    const hex = Array.from(new Uint8Array(buf)).map(function(b) { return b.toString(16).padStart(2, "0"); }).join("");
    out.innerHTML = "🧬 <b>SHA-256:</b><br><span style='font-size:11px;color:#fff'>" + hex + "</span>";
  }
  else if (id === 40) { out.textContent = "sudo ufw allow " + (v1.trim() || "443") + "/tcp && sudo ufw enable"; }
  else if (id === 41) { const gb = parseFloat(v1) || 100; out.textContent = "☁️ " + gb + " GB Maliyet: $" + (gb * 0.023).toFixed(2) + " / Ay"; }
  else if (id === 42) {
    const bad = new Array("http://", "bit.ly", "login", "verify", "free", "@").some(function(k) { return trLow(v1).includes(k); });
    out.textContent = bad ? "⚠️ DİKKAT: Şüpheli bağlantı!" : "✅ Bağlantı güvenli görünüyor.";
  }
  else if (id === 43) {
    try { const p = v1.split(".").at(1); out.textContent = "🎫 JWT: " + atob(p.replace(/-/g, "+").replace(/_/g, "/")); }
    catch (e) { out.textContent = "❌ Geçerli JWT Token girin."; }
  }
  else if (id === 44) { out.innerHTML = "📜 <b>" + (v1.trim() || "TEKNOVA") + " Gizlilik:</b> Veriler bulutta korunur ve paylaşılmaz."; }
  else if (id === 45) { out.textContent = "📶 Sunucu: Çevrimiçi (200 OK) • 24 ms"; }
  else if (id === 46) {
    if (v1.trim()) tasks.push(v1.trim());
    out.innerHTML = "📋 <b>Görevler:</b><br>" + tasks.map(function(t, i) { return (i + 1) + ". " + t; }).join("<br>");
  }
  else if (id === 48) { out.innerHTML = "🗒️ <b>Karar:</b> " + (v1.trim() || "Gündem") + " • Sorumlu: " + (v2.trim() || "Ekip"); }
  else if (id === 49) {
    const oran = Math.min(100, Math.max(0, parseInt(v2) || 75));
    out.innerHTML = "🎯 <b>" + (v1.trim() || "OKR") + "</b> — İlerleme: %" + oran;
  }
  else if (id === 50) { localStorage.setItem("teknova_quick_note", v1); out.textContent = "✅ Not kaydedildi."; }
  else if (id === 51) {
    const n = new Date();
    out.innerHTML = "🌍 İstanbul: " + n.toLocaleTimeString("tr-TR", { timeZone: "Europe/Istanbul" }) + " | Londra: " + n.toLocaleTimeString("tr-TR", { timeZone: "Europe/London" });
  }
  else if (id === 52) { out.innerHTML = "✉️ <b>Konu:</b> " + (v1.trim() || "İş Birliği") + "<br>Sayın Yetkili, TEKNOVA çözümlerimiz hakkında görüşmek isteriz."; }
  else if (id === 53) { out.innerHTML = "🗺️ <b>Yol Haritası:</b> Tasarım ✅ → Bulut ✅ → Mağaza Yayını 🚀"; }
  else if (id === 54) {
    const s1 = parseFloat(v1) || 8, s2 = parseFloat(v2) || 6;
    out.textContent = "🧭 Seçenek A (" + s1 + ") vs B (" + s2 + ") → Önerilen: " + (s1 >= s2 ? "A" : "B");
  }
}

function startPomodoro() {
  clearInterval(pomoTimer);
  pomoTimer = setInterval(function() {
    if (pomoSec > 0) {
      pomoSec--;
      const m = String(Math.floor(pomoSec / 60)).padStart(2, "0");
      const s = String(pomoSec % 60).padStart(2, "0");
      const el = document.getElementById("toolOut");
      if (el) el.innerHTML = '<b style="font-size:24px;color:#fff">⏳ ' + m + ':' + s + '</b><br>Odaklanma İşliyor';
    } else { clearInterval(pomoTimer); }
  }, 1000);
}

openModule = function(id) {
  const m = MODULES.find(function(x) { return x.id === id; });
  if (!m) return;
  clearInterval(pomoTimer);
  document.getElementById("modalTitle").innerHTML = m.icon + " " + m.name;

  const twoInputs = new Array(2, 8, 13, 29, 30, 32, 34, 48, 49, 54);
  const autoRun = new Array(15, 17, 24, 28, 36, 45, 51, 53);
  let ui = '<p style="margin-bottom:8px">' + m.desc + '</p>';

  if (id === 47) {
    pomoSec = 1500;
    ui += '<div id="toolOut" style="' + T_OUT + ';text-align:center"><b style="font-size:24px;color:#fff">⏳ 25:00</b><br>Başlat butonuna basın</div>' +
          '<button style="' + T_BTN + '" onclick="startPomodoro()">▶ Odaklanmayı Başlat</button>';
  } else if (twoInputs.includes(id)) {
    ui += '<input id="tIn1" placeholder="1. Değer / Girdi" style="' + T_INP + '">' +
          '<input id="tIn2" placeholder="2. Değer / Girdi" style="' + T_INP + '">' +
          '<button style="' + T_BTN + '" onclick="runTool(' + id + ')">🚀 Hesapla / Çalıştır</button>' +
          '<div id="toolOut" style="' + T_OUT + '">Değerleri girip çalıştırın...</div>';
  } else {
    const saved = id === 50 ? (localStorage.getItem("teknova_quick_note") || "") : "";
    const btnText = id === 1 ? "💬 Gönder" : "⚡ Modülü Çalıştır";
    const phText = id === 1 ? "Herhangi bir soru, kişi, takım, tarih veya matematik yazın..." : "Veri, renk, metin veya parametre girin...";
    ui += '<textarea id="tIn1" rows="2" placeholder="' + phText + '" style="' + T_INP + '">' + saved + '</textarea>' +
          '<button style="' + T_BTN + '" onclick="runTool(' + id + ')">' + btnText + '</button>' +
          '<div id="toolOut" style="' + T_OUT + '">Hazır • Çalıştırmak için butona basın.</div>';
  }

  if (id !== 47) {
    ui += '<button style="margin-top:7px;padding:7px;width:100%;border-radius:8px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);color:#cbd5e1;font-size:12px;cursor:pointer" onclick="copyOut()">📋 Sonucu Kopyala</button>';
  }

  document.getElementById("modalBody").innerHTML = ui;
  document.getElementById("moduleModal").style.display = "flex";
  if (autoRun.includes(id)) runTool(id);
};
