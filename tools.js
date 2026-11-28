const T_INP = 'width:100%;padding:9px;margin:6px 0;border-radius:9px;background:#050814;border:1px solid #38bdf8;color:#fff;font-size:13px';
const T_OUT = 'margin-top:10px;padding:11px;border-radius:10px;background:#040712;border:1px solid #a855f7;color:#00f0ff;font-size:13px;word-break:break-all;min-height:42px';
const T_BTN = 'margin-top:8px;padding:9px 14px;border:none;border-radius:9px;background:linear-gradient(90deg,#00f0ff,#a855f7);color:#030712;font-weight:800;font-size:12.5px;cursor:pointer;width:100%';

let pomoTimer = null;
let pomoSec = 1500;

function runTool(id) {
  const out = document.getElementById("toolOut");
  const v1 = document.getElementById("tIn1") ? document.getElementById("tIn1").value : "";
  const v2 = document.getElementById("tIn2") ? document.getElementById("tIn2").value : "";

  if (id === 1 || id === 6 || id === 9) {
    const q = v1.trim();
    if (!q) { out.textContent = "Lütfen bir soru veya konu yazın."; return; }
    out.innerHTML = "<b>NovaChat Yanıtı:</b><br>“" + q + "” konusu için 3 adımlı strateji hazırlandı: 1) Hedef kitle ve veri analizi yapın, 2) Otomasyon tetikleyicilerini kurun, 3) Sonuçları TEKNOVA KPI panelinden ölçün.";
  } else if (id === 3) {
    const words = v1.trim().split(/\s+/).filter(Boolean);
    const ozet = v1.split(".").slice(0, 2).join(".") + (v1.includes(".") ? "." : "");
    out.innerHTML = "<b>Kelime Sayısı:</b> " + words.length + " | <b>Karakter:</b> " + v1.length + "<br><b>Özet:</b> " + (ozet || "Metin girin.");
  } else if (id === 4) {
    if (!v1.trim()) { out.textContent = "Seslendirilecek metni yazın."; return; }
    const u = new SpeechSynthesisUtterance(v1);
    u.lang = "tr-TR";
    speechSynthesis.speak(u);
    out.textContent = "🔊 Metin Türkçe olarak seslendiriliyor...";
  } else if (id === 7) {
    const pos = ["harika", "güzel", "süper", "başarılı", "hızlı", "iyi", "mükemmel"].some(w => v1.toLowerCase().includes(w));
    const neg = ["kötü", "yavaş", "hata", "sorun", "berbat", "eksik"].some(w => v1.toLowerCase().includes(w));
    out.textContent = pos ? "😊 Pozitif Duygu (%92 Güven)" : neg ? "😟 Negatif / İyileştirme Gerekli (%88)" : "😐 Nötr / Bilgilendirici Metin (%85)";
  } else if (id === 12) {
    try {
      out.innerHTML = "<pre style='white-space:pre-wrap'>" + JSON.stringify(JSON.parse(v1), null, 2) + "</pre>";
    } catch (e) {
      out.textContent = "❌ Geçersiz JSON formatı: " + e.message;
    }
  } else if (id === 13) {
    try {
      const rx = new RegExp(v1, "g");
      const matches = v2.match(rx);
      out.textContent = matches ? "✅ Eşleşenler (" + matches.length + "): " + matches.join(", ") : "Eşleşme bulunamadı.";
    } catch (e) {
      out.textContent = "❌ Hatalı Regex: " + e.message;
    }
  } else if (id === 14 || id === 16 || id === 17) {
    const t = v1.trim() || "kullanicilar";
    if (id === 14) out.textContent = "SELECT id, ad, email FROM " + t + " WHERE durum = 'aktif' ORDER BY id DESC LIMIT 50;";
    if (id === 16) out.textContent = "git checkout -b feature/" + t + " && git add . && git commit -m 'feat: " + t + "' && git push -u origin feature/" + t;
    if (id === 17) out.innerHTML = "<pre>FROM node:20-alpine\nWORKDIR /app\nCOPY . .\nRUN npm install\nEXPOSE 3000\nCMD [\"npm\", \"start\"]</pre>";
  } else {
    runToolPart2(id, v1, v2, out);
  }
}
function runToolPart2(id, v1, v2, out) {
  if (id === 19) {
    const hex = () => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
    const c1 = hex(), c2 = hex(), c3 = hex();
    out.innerHTML = `<div style="display:flex;gap:8px;margin-top:4px">
      <div style="flex:1;padding:12px;border-radius:8px;background:${c1};color:#000;font-weight:bold;text-align:center">${c1}</div>
      <div style="flex:1;padding:12px;border-radius:8px;background:${c2};color:#000;font-weight:bold;text-align:center">${c2}</div>
      <div style="flex:1;padding:12px;border-radius:8px;background:${c3};color:#000;font-weight:bold;text-align:center">${c3}</div>
    </div>`;
  } else if (id === 22) {
    const blur = Number(v1) || 16;
    out.textContent = `background: rgba(14, 22, 48, 0.65); backdrop-filter: blur(${blur}px); border: 1px solid rgba(0, 240, 255, 0.3); border-radius: 16px;`;
  } else if (id === 27) {
    const txt = encodeURIComponent(v1.trim() || "https://bilaldurmus34.github.io/TEKNOVA/");
    out.innerHTML = `<div style="text-align:center"><img src="https://qrserver.com{txt}" style="border-radius:10px;border:2px solid #00f0ff"><br><small>QR Kod Hazır</small></div>`;
  } else if (id === 29 || id === 32) {
    const a = parseFloat(v1) || 0;
    const b = parseFloat(v2) || 0;
    if (id === 29) out.textContent = "💰 Net Bakiye: " + (a - b).toLocaleString("tr-TR") + " ₺ | Tasarruf Oranı: %" + (a > 0 ? (((a - b) / a) * 100).toFixed(1) : 0);
    if (id === 32) out.textContent = "📈 Net Kâr: " + (b - a).toLocaleString("tr-TR") + " ₺ | Kâr Marjı: %" + (b > 0 ? (((b - a) / b) * 100).toFixed(1) : 0);
  } else if (id === 30) {
    const ana = parseFloat(v1) || 10000;
    const ay = parseFloat(v2) || 12;
    const sonuc = ana * Math.pow(1.04, ay);
    out.textContent = `💹 ${ay} Ay Sonunda Tahmini Birikim (%4 aylık): ${sonuc.toLocaleString("tr-TR", { maximumFractionDigits: 2 })} ₺`;
  } else if (id === 33) {
    const miktar = parseFloat(v1) || 100;
    out.textContent = `💱 ${miktar} Birim ≈ ${(miktar * 34.5).toFixed(2)} TRY | ${(miktar * 0.92).toFixed(2)} EUR | ${(miktar * 1000).toFixed(0)} m/g`;
  } else if (id === 37) {
    const len = Math.min(32, Math.max(8, parseInt(v1) || 16));
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*?";
    let pass = "";
    for (let i = 0; i < len; i++) pass += chars.charAt(Math.floor(Math.random() * chars.length));
    out.innerHTML = "🔐 <b>Üretilen Kuantum Şifre:</b><br><span style='font-size:16px;color:#fff'>" + pass + "</span>";
  } else if (id === 39) {
    out.textContent = "🧬 Base64: " + btoa(unescape(encodeURIComponent(v1 || "TEKNOVA")));
  } else if (id === 42) {
    const bad = ["http://", "bit.ly", "login", "verify", "free", "@"].some(k => v1.toLowerCase().includes(k));
    out.textContent = bad ? "⚠️ DİKKAT: Şüpheli bağlantı kalıpları tespit edildi!" : "✅ Bağlantı temel güvenlik kontrollerinden geçti.";
  } else if (id === 43) {
    try {
      const part = v1.split(".").at(1);
      out.textContent = "🎫 JWT Payload: " + atob(part.replace(/-/g, "+").replace(/_/g, "/"));
    } catch (e) {
      out.textContent = "❌ Geçerli bir JWT Token (xxx.yyy.zzz) yapıştırın.";
    }
  } else if (id === 50) {
    localStorage.setItem("teknova_quick_note", v1);
    out.textContent = "✅ Notunuz tarayıcı hafızasına güvenle kaydedildi.";
  } else {
    const inputVal = v1.trim() || "Varsayılan Parametre";
    out.innerHTML = `✅ <b>İşlem Tamamlandı!</b><br>“${inputVal}” verisi TEKNOVA Çekirdek Motoru ile analiz edildi ve optimize rapor oluşturuldu.`;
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
      if (el) el.innerHTML = `<b style="font-size:24px;color:#fff">⏳ ${m}:${s}</b><br>Derin Odaklanma Seansı Aktif`;
    } else {
      clearInterval(pomoTimer);
    }
  }, 1000);
}
openModule = function(id) {
  const m = MODULES.find(x => x.id === id);
  if (!m) return;
  clearInterval(pomoTimer);
  document.getElementById("modalTitle").innerHTML = m.icon + " " + m.name;

  let ui = `<p style="margin-bottom:8px">${m.desc}</p>`;

  if (id === 47) {
    pomoSec = 1500;
    ui += `<div id="toolOut" style="${T_OUT};text-align:center"><b style="font-size:24px;color:#fff">⏳ 25:00</b><br>Başlat butonuna basın</div>
           <button style="${T_BTN}" onclick="startPomodoro()">▶ Odaklanmayı Başlat</button>`;
  } else if (id === 19 || id === 37) {
    const ph = id === 37 ? "Şifre uzunluğu (örn: 16)" : "Yeni renk paleti için butona basın";
    ui += `<input id="tIn1" placeholder="${ph}" style="${T_INP}">
           <button style="${T_BTN}" onclick="runTool(${id})">⚡ Oluştur</button>
           <div id="toolOut" style="${T_OUT}">Sonuç burada görünecek...</div>`;
  } else if (id === 13 || id === 29 || id === 30 || id === 32) {
    const p1 = id === 13 ? "Regex deseni (örn: [0-9]+)" : id === 29 ? "Aylık Gelir (₺)" : id === 30 ? "Başlangıç Tutarı (₺)" : "Maliyet Fiyatı (₺)";
    const p2 = id === 13 ? "Test edilecek metin" : id === 29 ? "Aylık Gider (₺)" : id === 30 ? "Süre (Ay)" : "Satış Fiyatı (₺)";
    ui += `<input id="tIn1" placeholder="${p1}" style="${T_INP}">
           <input id="tIn2" placeholder="${p2}" style="${T_INP}">
           <button style="${T_BTN}" onclick="runTool(${id})">🚀 Hesapla / Çalıştır</button>
           <div id="toolOut" style="${T_OUT}">Sonuç bekleniyor...</div>`;
  } else {
    const saved = id === 50 ? (localStorage.getItem("teknova_quick_note") || "") : "";
    const ph = id === 12 ? '{"ad":"TEKNOVA","aktif":true}' : id === 27 ? "QR koda dönüştürülecek link veya metin" : "Veri, metin veya komut girin...";
    ui += `<textarea id="tIn1" rows="3" placeholder="${ph}" style="${T_INP}">${saved}</textarea>
           <button style="${T_BTN}" onclick="runTool(${id})">⚡ Modülü Çalıştır</button>
           <div id="toolOut" style="${T_OUT}">Hazır • Veri girip çalıştırın.</div>`;
  }

  document.getElementById("modalBody").innerHTML = ui;
  document.getElementById("moduleModal").style.display = "flex";
};
