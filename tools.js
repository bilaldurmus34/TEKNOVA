let pomoTimer = null, pomoSec = 1500;
let tasks = JSON.parse(localStorage.getItem("teknova_tasks_v4") || "null") ||
  new Array("TEKNOVA modüllerini test et", "Mağaza yayınını tamamla");
let chatHistory = new Array();

function trLow(s) {
  return String(s || "").replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase().trim();
}

function el(tag, css, text) {
  const d = document.createElement(tag);
  if (css) d.style.cssText = css;
  if (text !== undefined) d.textContent = text;
  return d;
}

function copyOut() {
  const o = document.getElementById("toolOut");
  if (o) navigator.clipboard.writeText(o.innerText).then(function() { alert("Kopyalandı!"); });
}

async function smartAI(q) {
  const s = trLow(q);
  const now = new Date();
  const expr = q.replace(/x/gi, "*").replace(/÷/g, "/")
    .replace(/,/g, ".").replace(/[^0-9+\-*/().%\s]/g, "").trim();

  if (/[0-9]/.test(expr) && /[+\-*/%]/.test(expr)) {
    try {
      const res = Function('"use strict";return (' + expr.replace(/([0-9.]+)\s*%/g, "($1/100)") + ')')();
      if (typeof res === "number" && isFinite(res)) {
        return "🧮 " + expr + " = " + Number(res.toFixed(4)).toLocaleString("tr-TR");
      }
    } catch (e) {}
  }

  if (s.includes("nasılsın") || s.includes("naber")) return "Teşekkür ederim, harikayım! 🚀 Sen nasılsın?";
  if (s.includes("iyiyim") || s.includes("sağ ol")) return "Bunu duyduğuma çok sevindim! Her zaman yanındayım.";
  if (s.includes("teşekkür")) return "Rica ederim, ne demek! Her zaman yanındayım. 😊";
  if (s.includes("merhaba") || s.includes("selam")) return "Merhaba! 👋 NovaChat AI hizmetinde.";
  if (s.includes("kimsin") || s.includes("adın ne")) return "Ben TEKNOVA'nın canlı bilgi asistanı NovaChat AI.";
  if (s.includes("saat") || s.includes("tarih")) return "🕒 " + now.toLocaleTimeString("tr-TR") + " • " + now.toLocaleDateString("tr-TR");

    try {
    const cleanQ = q.replace(/\?|şidmi|şimdi|bana|ile|ilgili|spoiler|ver|anlat|söyle|yaz|nedir|kimdir|ne zaman kuruldu|kaç yılında|hakkında/gi, " ")
      .replace(/\s+/g, " ").trim();
    const langs = new Array("tr", "en");
    for (let l = 0; l < langs.length; l++) {
      const base = ["https://" + langs.at(l), "wikipedia", "org"].join(".");
      const r1 = await fetch(base + "/w/api.php?action=query&list=search&srsearch=" + encodeURIComponent(cleanQ || q) + "&format=json&origin=*");
      const d1 = await r1.json();
      const hits = (d1.query && d1.query.search) || new Array();
      if (hits.length) {
        const title = hits.at(0).title;
        const r2 = await fetch(base + "/w/api.php?action=query&prop=extracts&exchars=2500&explaintext=1&titles=" + encodeURIComponent(title) + "&format=json&origin=*");
        const d2 = await r2.json();
        const pages = d2.query && d2.query.pages;
        const pid = pages && Object.keys(pages).at(0);
        const txt = pid && pages[pid].extract;
        if (txt && !txt.includes("şu maddeler kastedilmiş olabilir") && !txt.includes("şu anlamlara gelebilir")) {
                             const oz = txt.replace(/\b(I|II|III|IV|V|VI|VII|VIII|IX|X|Dr|Prof|No|Jr|Sr|Mr|Mrs|Ms|[0-9]{1,3})\./g, "$1·")
            .split(/\. |\n+/).map(function(c) { return c.replace(/·/g, ".").trim(); })
            .filter(function(c) { return c.length > 25 && !c.startsWith("=="); })
            .slice(0, 5).join(". ") + ".";


          return "🌐 " + title + ":\n" + oz;
        }
      }
    }
  } catch (e) {}

  return "🧠 “" + q + "” için daha kısa bir anahtar kelime deneyebilirsin.";
}
function compressRealImage(file) {
  const out = document.getElementById("toolOut");
  if (!file) return;
  const img = new Image();
  img.onload = function() {
    const c = document.createElement("canvas");
    const scale = img.width > 1280 ? 1280 / img.width : 1;
    c.width = Math.round(img.width * scale);
    c.height = Math.round(img.height * scale);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    c.toBlob(function(blob) {
      out.textContent = "🖼️ " + (file.size / 1024).toFixed(1) +
        " KB → " + (blob.size / 1024).toFixed(1) + " KB (" +
        c.width + "x" + c.height + ")\n";
      const a = el("a", "display:inline-block;margin-top:8px;" +
        "padding:7px 12px;background:#00f0ff;color:#000;" +
        "border-radius:8px;font-weight:800;text-decoration:none",
        "⬇️ WebP İndir");
      a.href = URL.createObjectURL(blob);
      a.download = "teknova.webp";
      out.appendChild(a);
    }, "image/webp", 0.78);
  };
  img.src = URL.createObjectURL(file);
}

function makeSocialGrid(platRaw, out) {
  const plat = trLow(platRaw);
  let w = 1080, h = 1350, ad = "Instagram Gönderi (4:5)";
  if (plat.includes("youtube") || plat.includes("kapak")) {
    w = 1280; h = 720; ad = "YouTube Kapak (16:9)";
  } else if (plat.includes("reels") || plat.includes("tiktok")) {
    w = 1080; h = 1920; ad = "Reels / TikTok (9:16)";
  } else if (plat.includes("twitter") || plat === "x") {
    w = 1200; h = 675; ad = "X Gönderi (16:9)";
  } else if (plat.includes("linkedin")) {
    w = 1200; h = 627; ad = "LinkedIn Paylaşım";
  }

  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#0a1026"; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#00f0ff"; ctx.lineWidth = 8;
  ctx.strokeRect(24, 24, w - 48, h - 48);
  ctx.strokeStyle = "rgba(168,85,247,0.45)"; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h);
  ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2);
  ctx.stroke();
  ctx.fillStyle = "#ffffff"; ctx.font = "bold 46px sans-serif";
  ctx.textAlign = "center"; ctx.fillText(ad, w / 2, h / 2 - 20);
  ctx.fillStyle = "#00f0ff"; ctx.font = "34px sans-serif";
  ctx.fillText(w + " x " + h + " px • TEKNOVA", w / 2, h / 2 + 40);

  const png = cv.toDataURL("image/png");
  out.textContent = "📱 " + ad + " (" + w + "x" + h + " px)";
  const im = el("img", "max-height:110px;margin:8px auto;" +
    "display:block;border-radius:8px;border:1px solid #38bdf8");
  im.src = png;
  const a = el("a", "display:inline-block;padding:6px 12px;" +
    "background:#00f0ff;color:#000;border-radius:7px;" +
    "font-weight:800;text-decoration:none", "⬇️ PNG Izgara İndir");
  a.href = png; a.download = "grid_" + w + "x" + h + ".png";
  out.appendChild(im); out.appendChild(a);
}
async function runTool(id) {
  const out = document.getElementById("toolOut");
  const inp1 = document.getElementById("tIn1");
  const v1 = inp1 ? inp1.value : "";
  const v2 = document.getElementById("tIn2") ? document.getElementById("tIn2").value : "";
  out.style.whiteSpace = "pre-wrap";

  if (id === 1) {
    if (!v1.trim()) { out.textContent = "Mesaj yazın."; return; }
    const soru = v1.trim();
    if (inp1) inp1.value = "";
    out.textContent = "⏳ Araştırılıyor...";
    const reply = await smartAI(soru);
    chatHistory.push({ q: soru, a: reply });
    out.textContent = chatHistory.map(function(i) {
      return "Sen: " + i.q + "\nNovaChat AI: " + i.a;
    }).join("\n──────────\n");
    out.scrollTop = out.scrollHeight;
  }
  else if (id === 2) out.textContent = "⚙️ Otomasyon:\nEĞER [" + (v1 || "Yeni Müşteri") + "] → [" + (v2 || "Bildirim Gönder") + "]";
  else if (id === 3) {
    const w = v1.trim().split(/\s+/).filter(Boolean);
    out.textContent = "Kelime: " + w.length + "\nÖzet: " + v1.split(/\. |\n+/).slice(0, 2).join(". ");
  }
  else if (id === 4) {
    if (!v1.trim()) { out.textContent = "Metin yazın."; return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(v1); u.lang = "tr-TR"; speechSynthesis.speak(u);
    out.textContent = "🔊 Seslendiriliyor...";
  }
  else if (id === 6) out.textContent = "✨ AI Prompt:\n“Uzman mimar olarak [" + (v1.trim() || "Proje") + "] için adım adım yol haritası hazırla.”";
  else if (id === 7) {
    const low = trLow(v1);
    const p = new Array("harika", "güzel", "süper", "iyi").some(function(w) { return low.includes(w); });
    const n = new Array("kötü", "yavaş", "hata", "sorun").some(function(w) { return low.includes(w); });
    out.textContent = p ? "😊 Pozitif Duygu (%94)" : n ? "😟 Negatif Duygu (%91)" : "😐 Nötr Ton (%85)";
  }
  else if (id === 8) {
    if (!v1.trim()) { out.textContent = "Metin yazın."; return; }
    const lang = v2 || "en";
    out.textContent = "🌐 Çevriliyor...";
    try {
      const host = ["https://api", "mymemory", "translated", "net"].join(".");
      const r = await fetch(host + "/get?q=" + encodeURIComponent(v1.trim()) + "&langpair=tr|" + lang);
      const d = await r.json();
      out.textContent = "🌐 Çeviri (" + lang.toUpperCase() + "):\n" + ((d.responseData && d.responseData.translatedText) || "Alınamadı");
    } catch (e) { out.textContent = "❌ Çeviri hatası."; }
  }
  else if (id === 9) out.textContent = "🤖 Bot Yanıtı:\n“Merhaba! ‘" + (v1.trim() || "Destek") + "’ talebiniz alındı, hemen yardımcı oluyoruz.”";
  else if (id === 10) out.textContent = "async function " + (v1.trim() || "veriGetir").replace(/\s+/g, "") + "(url) {\n  const r = await fetch(url);\n  if (!r.ok) throw new Error(r.status);\n  return await r.json();\n}";
  else if (id === 11) {
    const url = v1.trim() || "https://er-api.com";
    out.textContent = "🔌 İstek gönderiliyor...";
    try { const r = await fetch(url); out.textContent = "🔌 HTTP " + r.status + "\n" + (await r.text()).slice(0, 220); }
    catch (e) { out.textContent = "⚠️ Hata: " + e.message; }
  }
  else if (id === 12) {
    try { out.textContent = JSON.stringify(JSON.parse(v1), null, 2); }
    catch (e) { out.textContent = "❌ Geçersiz JSON: " + e.message; }
  }
  else if (id === 13) {
    try { const m = v2.match(new RegExp(v1, "g")); out.textContent = m ? "✅ Eşleşen: " + m.join(", ") : "Yok."; }
    catch (e) { out.textContent = "❌ Regex: " + e.message; }
  }
  else if (id === 14) {
    const t = (v1.trim() || "kullanicilar").replace(/\s+/g, "_");
    out.textContent = "CREATE INDEX idx_" + t + "_durum ON " + t + "(durum);\nSELECT id, ad, email FROM " + t + " WHERE durum = 1 ORDER BY id DESC;";
  }
  else if (id === 15) {
    let site = v1.trim() || location.href;
    if (!site.startsWith("http")) site = "https://" + site;
    out.textContent = "⏱️ " + site + " analiz ediliyor...";
    const t0 = performance.now();
    try {
      await fetch(site, { mode: "no-cors", cache: "no-store" });
      const ms = Math.max(15, Math.round(performance.now() - t0));
      const skor = ms < 150 ? 98 : ms < 350 ? 91 : ms < 700 ? 82 : 68;
      out.textContent = "⏱️ Hedef: " + site + "\n• Sunucu Yanıtı: " + ms + " ms\n• Performans Puanı: " + skor + "/100";
    } catch (e) { out.textContent = "❌ Siteye erişilemedi: " + site; }
  }
  else if (id === 16) out.textContent = "git checkout -b feature/" + (v1.trim() || "yenilik").replace(/\s+/g, "-") + "\ngit add . && git commit -m 'feat' && git push";
  else if (id === 17) out.textContent = "FROM node:20-alpine\nWORKDIR /app\nCOPY . .\nRUN npm ci\nEXPOSE " + (parseInt(v1) || 3000) + "\nCMD [\"npm\",\"start\"]";
  else if (id === 18) out.textContent = "🐞 Çözüm: Tanımsız nesne için veri?.alan (Optional Chaining) ve try/catch bloğu kullanın.";
  else if (id === 19) {
    const map = { "kırmızı": "#ef4444", "sarı": "#facc15", "lacivert": "#1e3a8a", "mavi": "#3b82f6", "yeşil": "#22c55e", "mor": "#a855f7", "turuncu": "#f97316", "pembe": "#ec4899", "siyah": "#0f172a", "beyaz": "#f8fafc" };
    const cols = new Array();
    Object.keys(map).forEach(function(k) { if (trLow(v1).includes(k)) cols.push(map[k]); });
    while (cols.length < 3) cols.push("#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0"));
    out.textContent = "";
    const row = el("div", "display:flex;gap:8px");
    cols.slice(0, 3).forEach(function(c) {
      row.appendChild(el("div", "flex:1;padding:14px 6px;border-radius:9px;background:" + c + ";color:" + (c === "#0f172a" || c === "#1e3a8a" ? "#fff" : "#000") + ";font-weight:800;text-align:center", c));
    });
    out.appendChild(row);
  }
  else if (id === 20) {
    const c = v1.trim() || "#00f0ff";
    out.textContent = "";
    const ns = "http://w3.org";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "68"); svg.setAttribute("height", "68"); svg.setAttribute("viewBox", "0 0 100 100");
    svg.style.display = "block"; svg.style.margin = "0 auto";
    const poly = document.createElementNS(ns, "polygon");
    poly.setAttribute("points", "50,5 95,27 95,73 50,95 5,73 5,27");
    poly.setAttribute("fill", "none"); poly.setAttribute("stroke", c); poly.setAttribute("stroke-width", "5");
    const cir = document.createElementNS(ns, "circle");
    cir.setAttribute("cx", "50"); cir.setAttribute("cy", "50"); cir.setAttribute("r", "18"); cir.setAttribute("fill", c);
    svg.appendChild(poly); svg.appendChild(cir); out.appendChild(svg);
  }
  else if (id === 22) out.textContent = "background: rgba(14, 22, 48, 0.65);\nbackdrop-filter: blur(" + (Number(v1) || 16) + "px);\nborder: 1px solid rgba(0, 240, 255, 0.3);";
  else if (id === 23) { out.textContent = ""; out.appendChild(el("div", "font-size:19px;font-weight:800;color:#fff", v1.trim() || "TEKNOVA Başlık")); out.appendChild(el("div", "color:#94a3b8;margin-top:4px", "Gövde metni: Dengeli satır aralığı ve yüksek okunabilirlik.")); }
  else if (id === 24) makeSocialGrid(v1, out);
  else if (id === 25) { out.textContent = ""; out.appendChild(el("div", "width:145px;margin:0 auto;border:3px solid #00f0ff;border-radius:18px;padding:16px 8px;text-align:center;color:#fff;font-weight:800", v1.trim() || "TEKNOVA")); }
  else if (id === 26) out.textContent = "🎬 " + (parseFloat(v1) || 5) + " Dk 1080p ≈ " + ((parseFloat(v1) || 5) * 135).toFixed(0) + " MB";
  else if (id === 27) {
    const qr = "https://qrserver.com" + encodeURIComponent(v1.trim() || "https://bilaldurmus34.github.io/TEKNOVA/");
    out.textContent = "";
    const im = el("img", "display:block;margin:0 auto;border-radius:10px;border:2px solid #00f0ff");
    im.src = qr; out.appendChild(im);
  }
  else { runToolPart2(id, v1, v2, out); }
}
async function runToolPart2(id, v1, v2, out) {
  if (id === 28) {
    const u = parseFloat(v1) || 1250;
    const don = Math.round(u * 0.068);
    out.textContent = "📈 Canlı KPI:\n• Ziyaretçi: " + u.toLocaleString("tr-TR") + "\n• Dönüşüm (%6.8): " + don + " Müşteri\n• Tahmini Gelir: " + (don * 450).toLocaleString("tr-TR") + " ₺";
  }
  else if (id === 29) { const g = parseFloat(v1) || 0, c = parseFloat(v2) || 0; out.textContent = "💳 Net: " + (g - c).toLocaleString("tr-TR") + " ₺"; }
  else if (id === 30) { const p = parseFloat(v1) || 10000, m = parseFloat(v2) || 12; out.textContent = "💹 Birikim: " + (p * Math.pow(1.04, m)).toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + " ₺"; }
  else if (id === 31) { out.textContent = "🧹 Benzersiz: " + Array.from(new Set(v1.split("\n").map(function(s) { return s.trim(); }).filter(Boolean))).join(", "); }
  else if (id === 32) { const m = parseFloat(v1) || 0, s = parseFloat(v2) || 0; out.textContent = "🧮 Net Kâr: " + (s - m).toLocaleString("tr-TR") + " ₺"; }
  else if (id === 33) {
    const miktar = parseFloat(v1) || 1, birim = v2 || "USD";
    out.textContent = "💱 Canlı kurlar alınıyor...";
    try {
      const host = ["https://open", "er-api", "com"].join(".");
      const r = await fetch(host + "/v6/latest/" + birim);
      const d = await r.json();
      const rt = d.rates;
      out.textContent = "💱 " + miktar + " " + birim + ":\n• " + (miktar * rt.TRY).toFixed(2) + " TRY (₺)\n• " + (miktar * rt.USD).toFixed(2) + " USD ($)\n• " + (miktar * rt.EUR).toFixed(2) + " EUR (€)";
    } catch (e) { out.textContent = "❌ Kur alınamadı."; }
  }
  else if (id === 34) {
    const t = parseFloat(v2) || 5000;
    out.textContent = "🧾 PROFORMA FATURA (" + (v1.trim() || "Müşteri") + ")\nKDV Dahil Toplam: " + (t * 1.2).toLocaleString("tr-TR") + " ₺\n";
    const btn = el("button", "margin-top:6px;padding:6px 12px;border-radius:6px;border:none;background:#00f0ff;color:#000;font-weight:bold;cursor:pointer", "🖨️ Yazdır / PDF");
    btn.onclick = function() { window.print(); };
    out.appendChild(btn);
  }
  else if (id === 35) {
    const nums = v1.split(",").map(function(n) { return parseFloat(n); }).filter(function(n) { return !isNaN(n); });
    if (!nums.length) { out.textContent = "Virgülle sayı girin"; return; }
    const max = Math.max.apply(null, nums), sum = nums.reduce(function(a, b) { return a + b; }, 0);
    out.textContent = "";
    const box = el("div", "display:flex;align-items:flex-end;gap:4px;height:65px;margin-bottom:6px");
    nums.forEach(function(n) {
      box.appendChild(el("div", "flex:1;background:linear-gradient(#00f0ff,#a855f7);height:" + Math.max(10, Math.round((n / max) * 60)) + "px;border-radius:4px;text-align:center;font-size:10px;color:#000;font-weight:bold", String(n)));
    });
    out.appendChild(box);
    out.appendChild(el("div", "", "Toplam: " + sum + " • Ort: " + (sum / nums.length).toFixed(2)));
  }
  else if (id === 36) { const s = parseFloat(v1) || 50000; out.textContent = "⚖️ Senaryolar:\n• İyimser: " + (s * 1.35).toLocaleString("tr-TR") + " ₺\n• Dengeli: " + (s * 1.15).toLocaleString("tr-TR") + " ₺"; }
  else if (id === 37) {
    const len = Math.min(32, Math.max(8, parseInt(v1) || 16));
    const ch = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%";
    let pass = "";
    for (let i = 0; i < len; i++) pass += ch.charAt(Math.floor(Math.random() * ch.length));
    out.textContent = "🔐 Şifre:\n" + pass;
  }
  else if (id === 38 || id === 45) {
    let h = v1.trim() || location.origin;
    if (!h.startsWith("http")) h = "https://" + h;
    const t0 = performance.now();
    try { await fetch(h, { mode: "no-cors" }); out.textContent = "🔒 " + h + "\nÇevrimiçi ✅ • " + Math.max(12, Math.round(performance.now() - t0)) + " ms"; }
    catch (e) { out.textContent = "❌ Erişilemedi."; }
  }
  else if (id === 39) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v1 || "TEKNOVA"));
    out.textContent = "🧬 SHA-256:\n" + Array.from(new Uint8Array(buf)).map(function(b) { return b.toString(16).padStart(2, "0"); }).join("");
  }
  else if (id === 40) out.textContent = "sudo ufw allow " + (parseInt(v1) || 443) + "/tcp\nsudo ufw default deny incoming\nsudo ufw enable";
  else if (id === 41) { const gb = parseFloat(v1) || 100; out.textContent = "☁️ " + gb + " GB Maliyet: $" + (gb * 0.023).toFixed(2) + " / Ay"; }
  else if (id === 42) {
    const bad = new Array("http://", "bit.ly", "login", "verify", "@").some(function(k) { return trLow(v1).includes(k); });
    out.textContent = bad ? "⚠️ Şüpheli bağlantı!" : "✅ Güvenli görünüyor.";
  }
  else if (id === 43) {
    try { out.textContent = "🎫 JWT:\n" + atob(v1.split(".").at(1).replace(/-/g, "+").replace(/_/g, "/")); }
    catch (e) { out.textContent = "❌ Geçerli JWT girin."; }
  }
  else if (id === 44) out.textContent = "📜 " + (v1.trim() || "TEKNOVA") + " KVKK:\nKullanıcı verileri yalnızca hizmet sunumu amacıyla şifreli bulutta işlenir ve paylaşılmaz.";
  else if (id === 46) {
    if (v1.trim()) { tasks.push(v1.trim()); localStorage.setItem("teknova_tasks_v4", JSON.stringify(tasks)); }
    out.textContent = "📋 Görevler (Silmek için tıkla):";
    tasks.forEach(function(t, i) {
      const r = el("div", "cursor:pointer;padding:3px 0", (i + 1) + ". " + t + " ❌");
      r.onclick = function() { tasks.splice(i, 1); localStorage.setItem("teknova_tasks_v4", JSON.stringify(tasks)); runTool(46); };
      out.appendChild(r);
    });
  }
  else if (id === 48) out.textContent = "🗒️ Karar: " + (v1.trim() || "Gündem") + " • Sorumlu: " + (v2.trim() || "Ekip");
  else if (id === 49) { const o = Math.min(100, Math.max(0, parseInt(v2) || 75)); out.textContent = "🎯 " + (v1.trim() || "OKR") + " — İlerleme: %" + o; }
  else if (id === 50) { localStorage.setItem("teknova_quick_note", v1); out.textContent = "✅ Not kaydedildi."; }
  else if (id === 51) { const n = new Date(); out.textContent = "🌍 İstanbul: " + n.toLocaleTimeString("tr-TR", { timeZone: "Europe/Istanbul" }) + "\nLondra: " + n.toLocaleTimeString("tr-TR", { timeZone: "Europe/London" }); }
  else if (id === 52) out.textContent = "✉️ Konu: " + (v1.trim() || "İş Birliği") + "\n\nSayın Yetkili, TEKNOVA çözümlerimiz kapsamında sizlerle iş birliği yapmaktan memnuniyet duyarız.";
  else if (id === 53) out.textContent = "🗺️ " + (v1.trim() || "TEKNOVA") + " Yol Haritası:\n1. Tasarım ✅ → 2. Bulut ✅ → 3. Mağaza Yayını 🚀";
  else if (id === 54) { const s1 = parseFloat(v1) || 8, s2 = parseFloat(v2) || 6; out.textContent = "🧭 Seçenek A (" + s1 + "/10) vs B (" + s2 + "/10)\nÖnerilen: " + (s1 >= s2 ? "Seçenek A" : "Seçenek B"); }
}
function startPomodoro() {
  clearInterval(pomoTimer);
  pomoTimer = setInterval(function() {
    if (pomoSec > 0) {
      pomoSec--;
      const m = String(Math.floor(pomoSec / 60)).padStart(2, "0");
      const s = String(pomoSec % 60).padStart(2, "0");
      const o = document.getElementById("toolOut");
      if (o) o.textContent = "⏳ " + m + ":" + s + "\nOdaklanma Süresi İşliyor";
    } else { clearInterval(pomoTimer); }
  }, 1000);
}

openModule = function(id) {
  const m = MODULES.find(function(x) { return x.id === id; });
  if (!m) return;
  clearInterval(pomoTimer);
  document.getElementById("modalTitle").textContent = m.icon + " " + m.name;

  const body = document.getElementById("modalBody");
  body.textContent = "";
  const inpCss = "width:100%;padding:9px;margin:5px 0;border-radius:9px;background:#050814;border:1px solid #38bdf8;color:#fff;font-size:13px";
  const outCss = "margin-top:10px;padding:11px;border-radius:10px;background:#040712;border:1px solid #a855f7;color:#00f0ff;font-size:13px;word-break:break-word;min-height:44px;line-height:1.5;max-height:240px;overflow-y:auto";
  const btnCss = "margin-top:8px;padding:9px 14px;border:none;border-radius:9px;color:#030712;background:linear-gradient(90deg,#00f0ff,#a855f7);font-weight:800;font-size:12.5px;cursor:pointer;width:100%";

  body.appendChild(el("p", "margin-bottom:8px", m.desc));
  const twoInputs = new Array(2, 13, 29, 30, 32, 34, 48, 49, 54);
  const autoRun = new Array(15, 17, 24, 38, 45, 46, 51, 53);

  if (id === 5 || id === 21) {
    const f = el("input", inpCss); f.type = "file"; f.accept = "image/*";
    f.onchange = function() { compressRealImage(f.files.item(0)); };
    body.appendChild(f);
    const o = el("div", outCss, "Cihazınızdan bir görsel seçin..."); o.id = "toolOut";
    body.appendChild(o);
   } else if (id === 8 || id === 33) {
    const i1 = el(id === 8 ? "textarea" : "input", inpCss);
    i1.id = "tIn1";
    if (id === 33) {
      i1.type = "number";
      i1.value = "30";
    } else {
      i1.rows = 2;
      i1.placeholder = "Türkçe metin...";
    }
    const sel = el("select", inpCss);
    sel.id = "tIn2";
    const opts = id === 8 ? new Array(
      "en:İngilizce", "de:Almanca", "fr:Fransızca", "es:İspanyolca",
      "it:İtalyanca", "ru:Rusça", "ar:Arapça", "ja:Japonca",
      "ko:Korece", "zh:Çince", "pt:Portekizce", "nl:Hollandaca",
      "az:Azerbaycanca", "uz:Özbekçe", "kk:Kazakça", "el:Yunanca",
      "pl:Lehçe", "sv:İsveççe", "no:Norveççe", "da:Danca",
      "fi:Fince", "cs:Çekçe", "hu:Macarca", "ro:Romence",
      "bg:Bulgarca", "uk:Ukraynaca", "sr:Sırpça", "hr:Hırvatça",
      "bs:Boşnakça", "sq:Arnavutça", "fa:Farsça", "ur:Urduca",
      "hi:Hintçe", "bn:Bengalce", "id:Endonezce", "ms:Malayca",
      "th:Tayca", "vi:Vietnamca", "he:İbranice", "ka:Gürcüce",
      "hy:Ermenice", "sw:Svahili"
    ) : new Array(
      "USD:ABD Doları ($)", "EUR:Euro (€)",
      "GBP:İngiliz Sterlini (£)", "TRY:Türk Lirası (₺)"
    );
    opts.forEach(function(item) {
      const p = item.split(":");
      const op = el("option", "", p.at(1));
      op.value = p.at(0);
      sel.appendChild(op);
    });
    const b = el("button", btnCss, id === 8 ? "🌐 Canlı Çevir" : "💱 Canlı Kur Hesapla");
    b.onclick = function() { runTool(id); };
    const o = el("div", outCss, "Hazır...");
    o.id = "toolOut";
    body.appendChild(i1);
    body.appendChild(sel);
    body.appendChild(b);
    body.appendChild(o);
  }

  } else if (id === 47) {
    pomoSec = 1500;
    const o = el("div", outCss + ";text-align:center;font-size:20px;color:#fff", "⏳ 25:00\nBaşlat butonuna basın"); o.id = "toolOut";
    const b = el("button", btnCss, "▶ Odaklanmayı Başlat"); b.onclick = startPomodoro;
    body.appendChild(o); body.appendChild(b);
  } else if (twoInputs.includes(id)) {
    const hints = {
      2: new Array("Tetikleyici olay (örn: Yeni Sipariş)", "Yapılacak işlem (örn: Bildirim Gönder)"),
      13: new Array("Regex deseni (örn: [0-9]+)", "Test edilecek metin"),
      29: new Array("Aylık Gelir (₺)", "Aylık Gider (₺)"),
      30: new Array("Başlangıç Tutarı (₺)", "Süre (Ay)"),
      32: new Array("Maliyet Fiyatı (₺)", "Satış Fiyatı (₺)"),
      34: new Array("Müşteri / Firma Adı", "Hizmet Bedeli (₺)"),
      48: new Array("Toplantı Gündemi", "Sorumlu Kişi"),
      49: new Array("Hedef Tanımı", "Tamamlanma Yüzdesi (0-100)"),
      54: new Array("Seçenek A Puanı (1-10)", "Seçenek B Puanı (1-10)")
    };
    const h = hints[id] || new Array("1. Değer", "2. Değer");
    const i1 = el("input", inpCss); i1.id = "tIn1"; i1.placeholder = h.at(0);
    const i2 = el("input", inpCss); i2.id = "tIn2"; i2.placeholder = h.at(1);
    const b = el("button", btnCss, "🚀 Hesapla / Çalıştır"); b.onclick = function() { runTool(id); };
    const o = el("div", outCss, "Değerleri girin..."); o.id = "toolOut";
    body.appendChild(i1); body.appendChild(i2); body.appendChild(b); body.appendChild(o);
  } else {
    const i1 = el("textarea", inpCss); i1.id = "tIn1"; i1.rows = 2;
    i1.placeholder = id === 15 ? "Test edilecek web adresi (örn: bilaldurmus34.github.io/TEKNOVA/)" :
      id === 24 ? "Platform yazın (YouTube, Reels, Instagram, X)..." :
      id === 19 ? "Renk isimleri (örn: kırmızı sarı lacivert)..." :
      id === 35 ? "Virgülle sayılar (örn: 25, 60, 40, 90)..." : "Veri veya soru girin...";
    if (id === 50) i1.value = localStorage.getItem("teknova_quick_note") || "";
    const b = el("button", btnCss, id === 1 ? "💬 Gönder" : "⚡ Modülü Çalıştır");
    b.onclick = function() { runTool(id); };
    const o = el("div", outCss, "Hazır..."); o.id = "toolOut";
    body.appendChild(i1); body.appendChild(b); body.appendChild(o);
  }

  if (id !== 47) {
    const cb = el("button", "margin-top:7px;padding:7px;width:100%;border-radius:8px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);color:#cbd5e1;font-size:12px;cursor:pointer", "📋 Sonucu Kopyala");
    cb.onclick = copyOut;
    body.appendChild(cb);
  }

  document.getElementById("moduleModal").style.display = "flex";
  if (autoRun.includes(id)) runTool(id);
};
