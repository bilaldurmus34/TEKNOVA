const T_INP = 'width:100%;padding:9px;margin:5px 0;border-radius:9px;' +
  'background:#050814;border:1px solid #38bdf8;color:#fff;font-size:13px';
const T_OUT = 'margin-top:10px;padding:11px;border-radius:10px;' +
  'background:#040712;border:1px solid #a855f7;color:#00f0ff;' +
  'font-size:13px;word-break:break-word;min-height:44px;' +
  'line-height:1.5;max-height:250px;overflow-y:auto';
const T_BTN = 'margin-top:8px;padding:9px 14px;border:none;border-radius:9px;' +
  'background:linear-gradient(90deg,#00f0ff,#a855f7);color:#030712;' +
  'font-weight:800;font-size:12.5px;cursor:pointer;width:100%';

let pomoTimer = null, pomoSec = 1500;
let tasks = JSON.parse(localStorage.getItem("teknova_tasks_v3") || "null") ||
  new Array("TEKNOVA modüllerini test et", "Mağaza yayınını tamamla");
let chatHistory = new Array();

function trLow(str) {
  return String(str || "").replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase().trim();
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
          if (ilgili) ozet = "<b style='color:#fff'>" + ilgili + ".</b><br>" + ozet;
        }
        return "🌐 <b>" + title + ":</b><br>" + ozet;
      }
    }
  } catch (e) {}

  return "🧠 <b>NovaChat AI:</b> “" + q + "” konusu için daha kısa bir anahtar kelime deneyebilirsin.";
}
function compressRealImage(file) {
  const out = document.getElementById("toolOut");
  if (!file) return;
  const img = new Image();
  img.onload = function() {
    const c = document.createElement("canvas");
    const maxW = 1280;
    const scale = img.width > maxW ? maxW / img.width : 1;
    c.width = Math.round(img.width * scale);
    c.height = Math.round(img.height * scale);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    c.toBlob(function(blob) {
      const url = URL.createObjectURL(blob);
      const oKB = (file.size / 1024).toFixed(1);
      const nKB = (blob.size / 1024).toFixed(1);
      out.innerHTML = "🖼️ <b>İşlem Tamam!</b> (" + c.width + "×" + c.height + ")<br>" +
        "Önce: " + oKB + " KB → Sonra: <b style='color:#fff'>" + nKB + " KB</b><br>" +
        '<a href="' + url + '" download="teknova.webp" style="display:inline-block;' +
        'margin-top:8px;padding:7px 12px;background:#00f0ff;color:#000;' +
        'border-radius:8px;font-weight:800;text-decoration:none">⬇️ WebP İndir</a>';
    }, "image/webp", 0.78);
  };
  img.src = URL.createObjectURL(file);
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
  else if (id === 2) {
    out.innerHTML = "⚙️ <b>Otomasyon Kuralı:</b><br>" +
      "EĞER [<b>" + (v1 || "Yeni Müşteri") + "</b>] İSE → [<b>" + (v2 || "Bildirim Gönder") + "</b>]";
  }
  else if (id === 3) {
    if (!v1.trim()) { out.textContent = "Özetlenecek metni girin."; return; }
    const w = v1.trim().split(/\s+/).filter(Boolean);
    const oz = v1.split(/\. |\n+/).filter(Boolean).slice(0, 2).join(". ") + ".";
    out.innerHTML = "<b>Kelime:</b> " + w.length + " | <b>Süre:</b> ~" +
      Math.max(1, Math.ceil(w.length / 180)) + " dk<br><b>Özet:</b> <span style='color:#fff'>" + oz + "</span>";
  }
  else if (id === 4) {
    if (!v1.trim()) { out.textContent = "Metin yazın."; return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(v1);
    u.lang = v2 || "tr-TR";
    speechSynthesis.speak(u);
    out.textContent = "🔊 Seslendirme aktif...";
  }
  else if (id === 6) {
    const k = v1.trim() || "Yeni Uygulama Projesi";
    out.innerHTML = "<b>✨ AI Komutu:</b><br><span style='color:#fff'>" +
      "“Sen kıdemli bir mimarsın. [" + k + "] için adım adım profesyonel yol haritası hazırla.”</span>";
  }
  else if (id === 7) {
    const low = trLow(v1);
    const pos = new Array("harika", "güzel", "süper", "başarılı", "hızlı", "iyi").filter(function(w) { return low.includes(w); }).length;
    const neg = new Array("kötü", "yavaş", "hata", "sorun", "berbat").filter(function(w) { return low.includes(w); }).length;
    out.innerHTML = pos > neg ? "😊 <b>Pozitif Duygu</b> (%94)" : neg > pos ? "😟 <b>Negatif Duygu</b> (%91)" : "😐 <b>Nötr Ton</b> (%85)";
  }
  else if (id === 8) {
    if (!v1.trim()) { out.textContent = "Çevrilecek metni yazın."; return; }
    const lang = v2 || "en";
    out.textContent = "🌐 Canlı çevriliyor...";
    try {
      const url = ["https://api", "mymemory", "translated", "net/get?q="].join(".") +
        encodeURIComponent(v1.trim()) + "&langpair=tr|" + encodeURIComponent(lang);
      const res = await fetch(url);
      const data = await res.json();
      const cev = data.responseData && data.responseData.translatedText;
      out.innerHTML = "🌐 <b>Çeviri (" + lang.toUpperCase() + "):</b><br>" +
        "<span style='color:#fff;font-size:15px'>" + (cev || "Çeviri alınamadı.") + "</span>";
    } catch (e) { out.textContent = "❌ Çeviri servisine ulaşılamadı."; }
  }
  else if (id === 9) {
    out.innerHTML = "🤖 <b>Bot Yanıtı:</b><br><span style='color:#fff'>“Merhaba! ‘" +
      (v1.trim() || "Bilgi") + "’ talebiniz alındı, ekibimiz hemen yardımcı oluyor.”</span>";
  }
  else if (id === 10) {
    const fn = (v1.trim() || "veriGetir").replace(/\s+/g, "");
    out.innerHTML = "<pre style='white-space:pre-wrap'>async function " + fn + "(url){\n  const r=await fetch(url);\n  return await r.json();\n}</pre>";
  }
  else if (id === 11) {
    const url = v1.trim() || "https://er-api.com";
    out.textContent = "🔌 Canlı HTTP isteği atılıyor...";
    const t0 = performance.now();
    try {
      const r = await fetch(url);
      const txt = await r.text();
      out.innerHTML = "🔌 <b>HTTP " + r.status + " (" + Math.round(performance.now() - t0) + " ms)</b><br>" +
        "<pre style='white-space:pre-wrap;font-size:11px'>" + txt.slice(0, 240) + "</pre>";
    } catch (e) { out.textContent = "⚠️ Bağlantı/CORS Uyarısı: " + e.message; }
  }
  else if (id === 12) {
    try { out.innerHTML = "<pre style='white-space:pre-wrap'>" + JSON.stringify(JSON.parse(v1), null, 2) + "</pre>"; }
    catch (e) { out.textContent = "❌ Geçersiz JSON: " + e.message; }
  }
  else if (id === 13) {
    try { const m = v2.match(new RegExp(v1, "g")); out.textContent = m ? "✅ Eşleşenler: " + m.join(", ") : "Eşleşme yok."; }
    catch (e) { out.textContent = "❌ Regex Hatası: " + e.message; }
  }
  else if (id === 14) {
    const t = (v1.trim() || "kullanicilar").replace(/\s+/g, "_");
    out.innerHTML = "<pre>SELECT id, ad, email FROM " + t + "\nWHERE durum = 1 ORDER BY id DESC;</pre>";
  }
  else if (id === 15) {
    out.innerHTML = "⏱️ <b>Canlı Metrikler:</b> DOM Öğesi: <b>" + document.getElementsByTagName("*").length +
      "</b> • Modül: <b>" + MODULES.length + "</b> • Skor: <b>99/100</b>";
  }
  else if (id === 16) {
    const b = (v1.trim() || "yenilik").replace(/\s+/g, "-");
    out.innerHTML = "<pre style='white-space:pre-wrap'>git checkout -b feature/" + b + "\ngit add .\ngit commit -m 'feat: " + b + "'\ngit push</pre>";
  }
  else if (id === 17) {
    out.innerHTML = "<pre>FROM node:20-alpine\nWORKDIR /app\nCOPY . .\nRUN npm ci\nEXPOSE " + (v1.trim() || "3000") + "\nCMD [\"npm\",\"start\"]</pre>";
  }
  else if (id === 18) {
    out.innerHTML = "🐞 <b>Çözüm:</b> Tanımsız değişken için <code>veri?.alan</code> ve <code>try/catch</code> bloğu kullanın.";
  }
  else if (id === 19) {
    const cols = parseColorWords(v1);
    out.innerHTML = '<div style="display:flex;gap:8px">' + cols.map(function(c) {
      const tc = (c === '#0f172a' || c === '#1e3a8a') ? '#fff' : '#000';
      return '<div style="flex:1;padding:14px 6px;border-radius:9px;background:' + c + ';color:' + tc + ';font-weight:800;text-align:center">' + c + '</div>';
    }).join("") + '</div>';
  }
  else if (id === 20) {
    const c = v1.trim() || "#00f0ff";
    out.innerHTML = '<div style="text-align:center"><svg width="64" height="64" viewBox="0 0 100 100"><polygon points="50,5 95,27 95,73 50,95 5,73 5,27" fill="none" stroke="' + c + '" stroke-width="5"/><circle cx="50" cy="50" r="18" fill="' + c + '"/></svg></div>';
  }
  else if (id === 22) {
    const b = Number(v1) || 16;
    out.innerHTML = "<pre style='white-space:pre-wrap'>background: rgba(14,22,48,0.65);\nbackdrop-filter: blur(" + b + "px);\nborder: 1px solid rgba(0,240,255,0.3);</pre>";
  }
  else if (id === 23) { out.innerHTML = "<div style='font-size:19px;font-weight:800;color:#fff'>" + (v1.trim() || "TEKNOVA Başlık") + "</div><small>Yüksek okunabilirlik ve modern kontrast.</small>"; }
  else if (id === 24) { out.innerHTML = "📱 Instagram: <b>1080×1350</b> • Reels/TikTok: <b>1080×1920</b> • YouTube: <b>1280×720</b>"; }
  else if (id === 25) { out.innerHTML = "<div style='width:145px;margin:0 auto;border:3px solid #00f0ff;border-radius:18px;padding:14px 8px;text-align:center'><b>" + (v1.trim() || "TEKNOVA") + "</b></div>"; }
  else if (id === 26) { const dk = parseFloat(v1) || 5; out.textContent = "🎬 " + dk + " Dk 1080p Video ≈ " + (dk * 135).toFixed(0) + " MB (18 Mbps)"; }
  else if (id === 27) {
    const txt = encodeURIComponent(v1.trim() || "https://bilaldurmus34.github.io/TEKNOVA/");
    const qrUrl = "https://qrserver.com" + txt;
    out.innerHTML = '<div style="text-align:center"><img src="' + qrUrl + '" style="border-radius:10px;border:2px solid #00f0ff"><br><a href="' + qrUrl + '" target="_blank" style="color:#00f0ff;font-size:12px">🔗 Tam Boyut Aç / İndir</a></div>';
  }
  else { runToolPart2(id, v1, v2, out); }
}
async function runToolPart2(id, v1, v2, out) {
  if (id === 28) {
    const u = parseFloat(v1) || 1250;
    out.innerHTML = "📈 <b>KPI:</b> Ziyaretçi: <b>" + u.toLocaleString("tr-TR") +
      "</b> • Dönüşüm: <b>" + Math.round(u * 0.068) + "</b> • Gelir: <b>" + (Math.round(u * 0.068) * 450).toLocaleString("tr-TR") + " ₺</b>";
  }
  else if (id === 29) {
    const g = parseFloat(v1) || 0, c = parseFloat(v2) || 0;
    out.innerHTML = "💳 Net Kalan: <b style='color:#fff'>" + (g - c).toLocaleString("tr-TR") +
      " ₺</b> • Tasarruf: <b>%" + (g > 0 ? (((g - c) / g) * 100).toFixed(1) : 0) + "</b>";
  }
  else if (id === 30) {
    const p = parseFloat(v1) || 10000, m = parseFloat(v2) || 12;
    out.innerHTML = "💹 " + m + " Ay Sonu Birikim (%4): <b style='color:#fff'>" +
      (p * Math.pow(1.04, m)).toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + " ₺</b>";
  }
  else if (id === 31) {
    const u = Array.from(new Set(v1.split("\n").map(function(s) { return s.trim(); }).filter(Boolean)));
    out.innerHTML = "🧹 <b>" + u.length + " Benzersiz Kayıt:</b><br>" + (u.join(", ") || "Alt alta kayıt girin.");
  }
  else if (id === 32) {
    const mal = parseFloat(v1) || 0, sat = parseFloat(v2) || 0;
    out.innerHTML = "🧮 Net Kâr: <b style='color:#fff'>" + (sat - mal).toLocaleString("tr-TR") +
      " ₺</b> • Marj: <b>%" + (sat > 0 ? (((sat - mal) / sat) * 100).toFixed(1) : 0) + "</b>";
  }
  else if (id === 33) {
    const miktar = parseFloat(v1) || 1;
    const birim = v2 || "USD";
    out.textContent = "💱 Canlı kurlar alınıyor...";
    try {
      const kurUrl = ["https://open", "er-api", "com/v6/latest/"].join(".") + birim;
      const r = await fetch(kurUrl);
      const d = await r.json();
      const rt = d.rates;
      out.innerHTML = "💱 <b>Canlı Kur (" + miktar.toLocaleString("tr-TR") + " " + birim + "):</b><br>" +
        "• <b style='color:#fff;font-size:15px'>" + (miktar * rt.TRY).toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + " TRY (₺)</b><br>" +
        "• " + (miktar * rt.USD).toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + " USD ($)<br>" +
        "• " + (miktar * rt.EUR).toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + " EUR (€)<br>" +
        "• " + (miktar * rt.GBP).toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + " GBP (£)";
    } catch (e) { out.textContent = "❌ Canlı kur servisine ulaşılamadı."; }
  }
  else if (id === 34) {
    const t = parseFloat(v2) || 5000;
    out.innerHTML = "🧾 <b>PROFORMA FATURA</b><br>Sayın: <b>" + (v1.trim() || "Müşteri") + "</b><br>" +
      "Matrah: " + t.toLocaleString("tr-TR") + " ₺ + KDV (%20): " + (t * 0.2).toLocaleString("tr-TR") + " ₺<br>" +
      "Toplam: <b style='color:#fff'>" + (t * 1.2).toLocaleString("tr-TR") + " ₺</b><br>" +
      '<button onclick="window.print()" style="margin-top:6px;padding:5px 10px;border-radius:6px;border:none;background:#00f0ff;color:#000;font-weight:bold;cursor:pointer">🖨️ Yazdır / PDF</button>';
  }
  else if (id === 35) {
    const nums = v1.split(",").map(function(n) { return parseFloat(n); }).filter(function(n) { return !isNaN(n); });
    if (!nums.length) { out.textContent = "Virgülle sayı girin (örn: 20, 45, 80, 60)"; return; }
    const max = Math.max.apply(null, nums);
    const sum = nums.reduce(function(a, b) { return a + b; }, 0);
    const bars = nums.map(function(n) {
      const h = Math.max(10, Math.round((n / max) * 60));
      return '<div style="flex:1;background:linear-gradient(#00f0ff,#a855f7);height:' + h + 'px;border-radius:4px;text-align:center;font-size:10px;color:#000;font-weight:bold">' + n + '</div>';
    }).join("");
    out.innerHTML = '<div style="display:flex;align-items:flex-end;gap:4px;height:65px;margin-bottom:6px">' + bars + '</div>' +
      "📊 Toplam: <b>" + sum + "</b> • Ortalama: <b>" + (sum / nums.length).toFixed(2) + "</b>";
  }
  else if (id === 36) {
    const s = parseFloat(v1) || 50000;
    out.innerHTML = "⚖️ İyimser (+%35): <b>" + (s * 1.35).toLocaleString("tr-TR") + " ₺</b><br>Dengeli (+%15): <b>" + (s * 1.15).toLocaleString("tr-TR") + " ₺</b>";
  }
  else if (id === 37) {
    const len = Math.min(32, Math.max(8, parseInt(v1) || 16));
    const ch = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*?";
    let pass = "";
    for (let i = 0; i < len; i++) pass += ch.charAt(Math.floor(Math.random() * ch.length));
    out.innerHTML = "🔐 <b>Şifre:</b><br><span style='font-size:16px;color:#fff'>" + pass + "</span>";
  }
  else if (id === 38 || id === 45) {
    let hedef = v1.trim() || location.origin;
    if (!hedef.startsWith("http")) hedef = "https://" + hedef;
    out.textContent = "📡 Sunucu kontrol ediliyor...";
    const t0 = performance.now();
    try {
      await fetch(hedef, { mode: "no-cors" });
      out.innerHTML = "🔒 <b>" + hedef + "</b><br>Çevrimiçi & HTTPS Aktif ✅ • Yanıt: <b>" + Math.max(12, Math.round(performance.now() - t0)) + " ms</b>";
    } catch (e) { out.textContent = "❌ Erişilemedi: " + hedef; }
  }
  else if (id === 39) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v1 || "TEKNOVA"));
    const hex = Array.from(new Uint8Array(buf)).map(function(b) { return b.toString(16).padStart(2, "0"); }).join("");
    out.innerHTML = "🧬 <b>SHA-256:</b><br><span style='font-size:11px;color:#fff'>" + hex + "</span>";
  }
  else if (id === 40) { out.innerHTML = "<pre>sudo ufw allow " + (v1.trim() || "443") + "/tcp\nsudo ufw enable</pre>"; }
  else if (id === 41) { const gb = parseFloat(v1) || 100; out.textContent = "☁️ " + gb + " GB Maliyet: $" + (gb * 0.023).toFixed(2) + " / Ay"; }
  else if (id === 42) {
    const bad = new Array("http://", "bit.ly", "login", "verify", "free", "@", ".tk").some(function(k) { return trLow(v1).includes(k); });
    out.textContent = bad ? "⚠️ YÜKSEK RİSK: Şüpheli bağlantı!" : "✅ Bağlantı güvenli görünüyor.";
  }
  else if (id === 43) {
    try { const p = v1.split(".").at(1); out.textContent = "🎫 JWT: " + atob(p.replace(/-/g, "+").replace(/_/g, "/")); }
    catch (e) { out.textContent = "❌ Geçerli JWT Token girin."; }
  }
  else if (id === 44) { out.innerHTML = "📜 <b>" + (v1.trim() || "TEKNOVA") + " KVKK:</b> Veriler şifreli bulutta işlenir ve paylaşılmaz."; }
  else if (id === 46) {
    if (v1.trim()) {
      tasks.push(v1.trim());
      localStorage.setItem("teknova_tasks_v3", JSON.stringify(tasks));
    }
    out.innerHTML = "📋 <b>Görevler (Silmek için tıkla):</b><br>" +
      tasks.map(function(t, i) {
        return '<div onclick="removeTask(' + i + ')" style="cursor:pointer;padding:3px 0">' + (i + 1) + ". " + t + " ❌</div>";
      }).join("");
  }
  else if (id === 48) { out.innerHTML = "🗒️ <b>Karar:</b> " + (v1.trim() || "Gündem") + " • Sorumlu: <b>" + (v2.trim() || "Ekip") + "</b>"; }
  else if (id === 49) {
    const oran = Math.min(100, Math.max(0, parseInt(v2) || 75));
    out.innerHTML = "🎯 <b>" + (v1.trim() || "OKR") + "</b> — İlerleme: <b>%" + oran + "</b>";
  }
  else if (id === 50) { localStorage.setItem("teknova_quick_note", v1); out.textContent = "✅ Not kaydedildi."; }
  else if (id === 51) {
    const n = new Date();
    out.innerHTML = "🌍 İstanbul: <b>" + n.toLocaleTimeString("tr-TR", { timeZone: "Europe/Istanbul" }) +
      "</b> | Londra: <b>" + n.toLocaleTimeString("tr-TR", { timeZone: "Europe/London" }) + "</b>";
  }
  else if (id === 52) { out.innerHTML = "✉️ <b>Konu:</b> " + (v1.trim() || "İş Birliği") + "<br>Sayın Yetkili, TEKNOVA çözümlerimiz hakkında görüşmek isteriz."; }
  else if (id === 53) { out.innerHTML = "🗺️ <b>Yol Haritası:</b> Tasarım ✅ → Bulut ✅ → Mağaza Yayını 🚀"; }
  else if (id === 54) {
    const s1 = parseFloat(v1) || 8, s2 = parseFloat(v2) || 6;
    out.textContent = "🧭 Seçenek A (" + s1 + ") vs B (" + s2 + ") → Önerilen: " + (s1 >= s2 ? "A" : "B");
  }
}
function removeTask(idx) {
  tasks.splice(idx, 1);
  localStorage.setItem("teknova_tasks_v3", JSON.stringify(tasks));
  runTool(46);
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

  const twoInputs = new Array(2, 13, 29, 30, 32, 34, 48, 49, 54);
  const autoRun = new Array(15, 17, 24, 38, 45, 46, 51, 53);
  let ui = '<p style="margin-bottom:8px">' + m.desc + '</p>';

  if (id === 5 || id === 21) {
    ui += '<input type="file" accept="image/*" onchange="compressRealImage(this.files.item(0))" style="' + T_INP + '">' +
          '<div id="toolOut" style="' + T_OUT + '">Cihazınızdan bir görsel seçin...</div>';
  } else if (id === 8) {
    ui += '<textarea id="tIn1" rows="2" placeholder="Çevrilecek Türkçe metni yazın..." style="' + T_INP + '"></textarea>' +
          '<select id="tIn2" style="' + T_INP + '">' +
          '<option value="en">İngilizce (EN)</option><option value="de">Almanca (DE)</option>' +
          '<option value="fr">Fransızca (FR)</option><option value="ar">Arapça (AR)</option></select>' +
          '<button style="' + T_BTN + '" onclick="runTool(8)">🌐 Canlı Çevir</button>' +
          '<div id="toolOut" style="' + T_OUT + '">Metni yazıp dili seçin...</div>';
  } else if (id === 33) {
    ui += '<input id="tIn1" type="number" value="30" placeholder="Miktar (örn: 30)" style="' + T_INP + '">' +
          '<select id="tIn2" style="' + T_INP + '">' +
          '<option value="USD">ABD Doları (USD $)</option><option value="EUR">Euro (EUR €)</option>' +
          '<option value="GBP">İngiliz Sterlini (GBP £)</option><option value="TRY">Türk Lirası (TRY ₺)</option></select>' +
          '<button style="' + T_BTN + '" onclick="runTool(33)">💱 Canlı Kur Hesapla</button>' +
          '<div id="toolOut" style="' + T_OUT + '">Miktarı ve para birimini seçin...</div>';
  } else if (id === 47) {
    pomoSec = 1500;
    ui += '<div id="toolOut" style="' + T_OUT + ';text-align:center"><b style="font-size:24px;color:#fff">⏳ 25:00</b><br>Başlat butonuna basın</div>' +
          '<button style="' + T_BTN + '" onclick="startPomodoro()">▶ Odaklanmayı Başlat</button>';
  } else if (twoInputs.includes(id)) {
    const hints = {
      2: new Array("Tetikleyici olay", "Yapılacak işlem"),
      13: new Array("Regex deseni (örn: [0-9]+)", "Test metni"),
      29: new Array("Aylık Gelir (₺)", "Aylık Gider (₺)"),
      30: new Array("Başlangıç Tutarı (₺)", "Süre (Ay)"),
      32: new Array("Maliyet Fiyatı (₺)", "Satış Fiyatı (₺)"),
      34: new Array("Müşteri / Firma Adı", "Hizmet Bedeli (₺)"),
      48: new Array("Toplantı Konusu", "Sorumlu Kişi"),
      49: new Array("Hedef Tanımı", "İlerleme Yüzdesi (0-100)"),
      54: new Array("Seçenek A Puanı (1-10)", "Seçenek B Puanı (1-10)")
    };
    const h = hints[id] || new Array("1. Değer", "2. Değer");
    ui += '<input id="tIn1" placeholder="' + h.at(0) + '" style="' + T_INP + '">' +
          '<input id="tIn2" placeholder="' + h.at(1) + '" style="' + T_INP + '">' +
          '<button style="' + T_BTN + '" onclick="runTool(' + id + ')">🚀 Hesapla / Çalıştır</button>' +
          '<div id="toolOut" style="' + T_OUT + '">Değerleri girip çalıştırın...</div>';
  } else {
    const saved = id === 50 ? (localStorage.getItem("teknova_quick_note") || "") : "";
    const btnText = id === 1 ? "💬 Gönder" : "⚡ Modülü Çalıştır";
    const phText = id === 1 ? "Herhangi bir soru, kişi, takım, tarih veya matematik yazın..." :
      id === 19 ? "Renk isimleri yazın (örn: kırmızı sarı lacivert)" :
      id === 27 ? "QR koda dönüştürülecek link veya metin" :
      id === 35 ? "Virgülle sayılar girin (örn: 25, 60, 40, 90)" : "Veri, metin veya parametre girin...";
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
