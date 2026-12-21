// ---------- 1) MOBİL MENÜ ----------
const menu = document.getElementById("menu");
const menuDugme = document.getElementById("menuDugme");

menuDugme.addEventListener("click", function () {
  // toggle: sınıf yoksa ekler (true), varsa siler (false)
  const acik = menu.classList.toggle("acik");
  menuDugme.setAttribute("aria-expanded", acik);
});

// Menüden bir bağlantıya tıklanınca menüyü kapat
menu.addEventListener("click", function (olay) {
  if (olay.target.tagName === "A") {
    menu.classList.remove("acik");
    menuDugme.setAttribute("aria-expanded", false);
  }
});


// ---------- 2) KATEGORİ FİLTRELEME ----------
const filtreler = document.querySelectorAll(".filtre");
const kartlar = document.querySelectorAll(".kart");

filtreler.forEach(function (dugme) {
  dugme.addEventListener("click", function () {
    const secilen = dugme.dataset.filtre;

    // Sadece tıklanan düğme aktif görünsün
    filtreler.forEach(function (d) {
      d.classList.toggle("aktif", d === dugme);
      d.setAttribute("aria-pressed", d === dugme);
    });

    // Kategorisi uymayan kartları gizle
    kartlar.forEach(function (kart) {
      const kategoriler = kart.dataset.kategori.split(" ");
      kart.hidden = secilen !== "tumu" && !kategoriler.includes(secilen);
    });
  });
});


// ---------- 3) DETAY PENCERESİ (MODAL) ----------
const detaylar = {
  kas: {
    baslik: "Kas gelişimi için beslenme",
    metin: "Kas gelişimi için direnç antrenmanı, yeterli enerji ve gün içine yayılmış protein birlikte önemlidir.",
    liste: ["Her öğüne yumurta, yoğurt, baklagil, tavuk veya balık ekle.", "Antrenman günlerinde karbonhidratı ihmal etme.", "Tarif: Yoğurt, yulaf, ceviz ve muzlu kase."]
  },
  yag: {
    baslik: "Yağ yakımı ipuçları",
    metin: "Kalıcı sonuç, hızlı diyetlerden değil sürdürülebilir alışkanlıklardan gelir.",
    liste: ["Şekerli içecekler yerine su tercih et.", "Tabağının yarısını sebzeye ayır.", "Yürüyüşü ve direnç antrenmanını birlikte planla."]
  },
  antrenman: {
    baslik: "Antrenman öncesi öğünler",
    metin: "Antrenmandan önce sindirimi kolay, enerji veren besinler seç.",
    liste: ["Büyük öğünü antrenmandan birkaç saat önce ye.", "Antrenmana az kala çok yağlı yiyeceklerden kaçın.", "Tarif: Tam buğday ekmeği üzerine fıstık ezmesi ve muz."]
  }
};

const pencere = document.getElementById("pencere");
const pencereListe = document.getElementById("pencereListe");

document.querySelectorAll(".detay").forEach(function (dugme) {
  dugme.addEventListener("click", function () {
    const bilgi = detaylar[dugme.dataset.detay];
    document.getElementById("pencereBaslik").textContent = bilgi.baslik;
    document.getElementById("pencereMetin").textContent = bilgi.metin;

    // Eski maddeleri temizle, yenilerini oluştur
    pencereListe.innerHTML = "";
    bilgi.liste.forEach(function (madde) {
      const li = document.createElement("li");
      li.textContent = madde;
      pencereListe.appendChild(li);
    });

    pencere.showModal();
  });
});

document.getElementById("pencereKapat").addEventListener("click", function () {
  pencere.close();
});


// ---------- 4) SSS AKORDEON VE "DAHA FAZLA BİLGİ" ----------
// Düğmenin aria-controls ile gösterdiği alanı açar veya kapatır
function acKapat(dugme) {
  const alan = document.getElementById(dugme.getAttribute("aria-controls"));
  alan.hidden = !alan.hidden;
  dugme.setAttribute("aria-expanded", !alan.hidden);
}

document.querySelectorAll(".soru button").forEach(function (dugme) {
  dugme.addEventListener("click", function () {
    acKapat(dugme);
  });
});

const hakkindaDugme = document.getElementById("hakkindaDugme");
hakkindaDugme.addEventListener("click", function () {
  acKapat(hakkindaDugme);
  const acik = hakkindaDugme.getAttribute("aria-expanded") === "true";
  hakkindaDugme.textContent = acik ? "Daha Az Göster" : "Daha Fazla Bilgi";
});


// ---------- 5) FORM DOĞRULAMA ----------
const form = document.getElementById("basvuruFormu");
const alanlar = ["adsoyad", "telefon", "eposta", "hedef", "seviye"];

// Hata varsa mesajı, yoksa boş metin döndürür
function hataBul(ad, deger) {
  if (deger === "") {
    return "Bu alan boş bırakılamaz.";
  }
  if (ad === "adsoyad" && deger.length < 3) {
    return "Ad soyad en az 3 karakter olmalıdır.";
  }
  // Rakam dışındaki karakterleri silip 10-13 hane kontrolü yapar
  if (ad === "telefon" && !/^\d{10,13}$/.test(deger.replace(/[\s()+-]/g, ""))) {
    return "Geçerli bir telefon numarası giriniz.";
  }
  // bir şey + @ + bir şey + nokta + en az 2 karakter
  if (ad === "eposta" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(deger)) {
    return "Geçerli bir e-posta adresi giriniz.";
  }
  return "";
}

function alaniKontrolEt(ad) {
  const kutu = document.getElementById(ad);
  const mesaj = hataBul(ad, kutu.value.trim());
  document.getElementById(ad + "Hata").textContent = mesaj;
  kutu.classList.toggle("hatali", mesaj !== "");
  kutu.setAttribute("aria-invalid", mesaj !== "");
  return mesaj === "";
}

form.addEventListener("submit", function (olay) {
  // Hatalı alanların listesi
  const hatalilar = alanlar.filter(function (ad) {
    return !alaniKontrolEt(ad);
  });

  if (hatalilar.length > 0) {
    olay.preventDefault(); // gönderimi durdur, sayfa yenilenmesin
    document.getElementById(hatalilar[0]).focus();
  }
  // Hata yoksa form normal şekilde islem.php'ye gider
});

// Kullanıcı hatalı alanı düzeltirken mesajı canlı güncelle
alanlar.forEach(function (ad) {
  const kutu = document.getElementById(ad);
  kutu.addEventListener("input", function () {
    if (kutu.classList.contains("hatali")) {
      alaniKontrolEt(ad);
    }
  });
});
