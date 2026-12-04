const grupDersleri = [
  {
    id: 1,
    ad: "HIIT Yağ Yakımı",
    kategori: "Kardiyo",
    seviye: "Orta",
    sure: "45 Dk",
    kalori: "550 - 700 kcal",
    ekipman: "Kettlebell, Battle Rope, Step",
    egitmen: "Burak Kaya",
    aciklama: "Yüksek yoğunluklu aralıklı antrenman protokolü ile antrenman sonrasında bile devam eden yağ yakımı sağlar."
  },
  {
    id: 2,
    ad: "Kick Boks & Savunma",
    kategori: "Kardiyo",
    seviye: "Baslangic",
    sure: "60 Dk",
    kalori: "600 - 750 kcal",
    ekipman: "Boks Eldiveni, Kum Torbası",
    egitmen: "Emre Demir",
    aciklama: "Temel yumruk-tekme kombinasyonları ile reflekslerini geliştirir, yüksek kalori harcatır ve stresi azaltır."
  },
  {
    id: 3,
    ad: "Full Body Güç & Hipertrofi",
    kategori: "Guc",
    seviye: "Baslangic",
    sure: "50 Dk",
    kalori: "400 - 520 kcal",
    ekipman: "Olimpik Bar, Dambıl, Bench",
    egitmen: "Selin Arslan",
    aciklama: "Squat, Deadlift ve Press gibi temel bileşik hareketlerle tüm ana kas gruplarını dengeli biçimde güçlendirir."
  },
  {
    id: 4,
    ad: "CrossFit Atletik Performans",
    kategori: "Guc",
    seviye: "Ileri",
    sure: "55 Dk",
    kalori: "650 - 800 kcal",
    ekipman: "Barfiks İstasyonu, Kürek, Halter",
    egitmen: "Burak Kaya",
    aciklama: "Kuvvet, dayanıklılık ve çevikliği birleştiren yüksek tempolu WOD istasyonlarından oluşur."
  },
  {
    id: 5,
    ad: "Reformer & Mat Pilates",
    kategori: "Esneklik",
    seviye: "Baslangic",
    sure: "45 Dk",
    kalori: "280 - 380 kcal",
    ekipman: "Reformer Cihazı, Pilates Topu",
    egitmen: "Zeynep Yılmaz",
    aciklama: "Derin core kaslarını aktive ederek omurga sağlığını destekler, duruş bozukluklarını giderir."
  },
  {
    id: 6,
    ad: "Dinamik Vinyasa Yoga",
    kategori: "Esneklik",
    seviye: "Orta",
    sure: "50 Dk",
    kalori: "250 - 340 kcal",
    ekipman: "Yoga Matı, Esneme Bloğu",
    egitmen: "Zeynep Yılmaz",
    aciklama: "Nefes kontrolü ve akıcı poz geçişleriyle kas esnekliğini artırır, zihinsel odaklanmayı güçlendirir."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  mobilMenuVeTemaBaslat();
  havaDurumuApiGetir();
  vkiVeKaloriAraclariBaslat();
  programlarSayfasiBaslat();
  iletisimSayfasiBaslat();
});

function mobilMenuVeTemaBaslat() {
  const mobilMenuBtn = document.getElementById("mobilMenuBtn");
  const anaNav = document.getElementById("anaNav");

  if (mobilMenuBtn && anaNav) {
    mobilMenuBtn.addEventListener("click", () => {
      anaNav.classList.toggle("acik");
    });
  }

  const temaBtn = document.getElementById("temaBtn");
  const kayitliTema = localStorage.getItem("necatbuyuk_tema");

  if (kayitliTema === "karanlik") {
    document.body.classList.add("karanlik-mod");
    if (temaBtn) temaBtn.innerHTML = '<i class="bi bi-sun-fill"></i> <span>Aydınlık</span>';
  }

  if (temaBtn) {
    temaBtn.addEventListener("click", () => {
      document.body.classList.toggle("karanlik-mod");
      const karanlikMi = document.body.classList.contains("karanlik-mod");
      localStorage.setItem("necatbuyuk_tema", karanlikMi ? "karanlik" : "aydinlik");
      temaBtn.innerHTML = karanlikMi
        ? '<i class="bi bi-sun-fill"></i> <span>Aydınlık</span>'
        : '<i class="bi bi-moon-stars-fill"></i> <span>Karanlık</span>';
    });
  }
}

async function havaDurumuApiGetir() {
  const bilgiAlani = document.getElementById("havaDurumuBilgi");
  if (!bilgiAlani) return;

  try {
    const yanit = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=40.99&longitude=29.02&current_weather=true"
    );

    if (!yanit.ok) throw new Error("API yanıt vermedi");

    const veri = await yanit.json();
    const sicaklik = veri.current_weather.temperature;
    let tavsiye = "";

    if (sicaklik < 12) {
      tavsiye = "Dışarısı serin! Bugün Necat Büyük kapalı stüdyolarında yüksek tempolu HIIT veya ağırlık antrenmanı için harika bir gün.";
    } else if (sicaklik <= 24) {
      tavsiye = "Hava koşulları ideal! Kardiyo öncesi 15 dk açık hava ısınması yapabilirsin.";
    } else {
      tavsiye = "Hava sıcak! Klimalı stüdyolarımızda bol su tüketerek antrenman yapmanı öneririz.";
    }

    bilgiAlani.innerHTML = `İstanbul Anlık Sıcaklık: <strong>${sicaklik}°C</strong> — ${tavsiye}`;
  } catch (hata) {
    bilgiAlani.textContent = "Necat Büyük Kulübü 21°C sabit iklimlendirme ile tüm gün antrenmana hazır!";
  }
}

function vkiVeKaloriAraclariBaslat() {
  const vkiBtn = document.getElementById("vkiHesaplaBtn");
  const kaloriBtn = document.getElementById("kaloriHesaplaBtn");

  if (vkiBtn) {
    vkiBtn.addEventListener("click", () => {
      const boy = parseFloat(document.getElementById("boyInput").value);
      const kilo = parseFloat(document.getElementById("kiloInput").value);
      const sonuc = document.getElementById("vkiSonuc");

      if (!boy || !kilo || boy < 100 || boy > 250 || kilo < 30 || kilo > 300) {
        sonuc.className = "sonuc-kutusu sonuc-uyari";
        sonuc.textContent = "Lütfen geçerli bir boy (100-250 cm) ve kilo (30-300 kg) giriniz.";
        return;
      }

      const vki = (kilo / Math.pow(boy / 100, 2)).toFixed(1);
      let durum = "";
      let programOnerisi = "";

      if (vki < 18.5) {
        durum = "Zayıf";
        programOnerisi = "Önerilen Ders: Full Body Güç & Hipertrofi";
      } else if (vki < 25) {
        durum = "Normal (İdeal)";
        programOnerisi = "Önerilen Ders: CrossFit Atletik Performans";
      } else if (vki < 30) {
        durum = "Fazla Kilolu";
        programOnerisi = "Önerilen Ders: HIIT Yağ Yakımı & Kick Boks";
      } else {
        durum = "Yüksek VKİ";
        programOnerisi = "Önerilen Ders: Düşük Tempolu Kardiyo + Pilates";
      }

      sonuc.className = "sonuc-kutusu sonuc-basarili";
      sonuc.innerHTML = `<strong>VKİ Skorunuz: ${vki} (${durum})</strong><br>${programOnerisi}`;
    });
  }

  if (kaloriBtn) {
    kaloriBtn.addEventListener("click", () => {
      const boy = parseFloat(document.getElementById("boyInput").value) || 175;
      const kilo = parseFloat(document.getElementById("kiloInput").value);
      const yas = parseFloat(document.getElementById("yasInput").value);
      const carpan = parseFloat(document.getElementById("aktiviteSelect").value);
      const hedefFark = parseFloat(document.getElementById("kaloriHedefSelect").value);
      const sonuc = document.getElementById("kaloriSonuc");

      if (!kilo || !yas || yas < 14 || yas > 90) {
        sonuc.className = "sonuc-kutusu sonuc-uyari";
        sonuc.textContent = "Hesaplama için sol taraftan kilonuzu ve buradan yaşınızı giriniz.";
        return;
      }

      const bmh = 10 * kilo + 6.25 * boy - 5 * yas + 5;
      const gunlukKalori = Math.round(bmh * carpan + hedefFark);
      const proteinGram = Math.round(kilo * 1.8);

      sonuc.className = "sonuc-kutusu sonuc-basarili";
      sonuc.innerHTML = `
        <strong>Günlük Hedef: ${gunlukKalori} kcal</strong><br>
        Önerilen Günlük Protein: <strong>${proteinGram}g</strong> • Su: <strong>${(kilo * 0.035).toFixed(1)} Lt</strong>
      `;
    });
  }
}

let secilenProgramlar = JSON.parse(localStorage.getItem("necatbuyuk_secilenler")) || [];
let aktifModalDersId = null;

function programlarSayfasiBaslat() {
  const dersListesi = document.getElementById("dersListesi");
  if (!dersListesi) return;

  const aramaInput = document.getElementById("dersArama");
  const kategoriSelect = document.getElementById("kategoriFiltre");
  const seviyeSelect = document.getElementById("seviyeFiltre");
  const temizleBtn = document.getElementById("listeyiTemizleBtn");

  dersleriRenderEt(grupDersleri);
  secilenleriRenderEt();

  function filtrele() {
    const aranan = aramaInput.value.toLowerCase().trim();
    const kategori = kategoriSelect.value;
    const seviye = seviyeSelect.value;

    const sonuc = grupDersleri.filter((ders) => {
      const metinUyumu =
        ders.ad.toLowerCase().includes(aranan) || ders.egitmen.toLowerCase().includes(aranan);
      const kategoriUyumu = kategori === "hepsi" || ders.kategori === kategori;
      const seviyeUyumu = seviye === "hepsi" || ders.seviye === seviye;
      return metinUyumu && kategoriUyumu && seviyeUyumu;
    });

    dersleriRenderEt(sonuc);
  }

  aramaInput.addEventListener("input", filtrele);
  kategoriSelect.addEventListener("change", filtrele);
  seviyeSelect.addEventListener("change", filtrele);

  temizleBtn.addEventListener("click", () => {
    secilenProgramlar = [];
    localStorage.setItem("necatbuyuk_secilenler", JSON.stringify(secilenProgramlar));
    secilenleriRenderEt();
  });

  const modal = document.getElementById("dersModal");
  const modalKapatBtn = document.getElementById("modalKapatBtn");
  const modalEkleBtn = document.getElementById("modalProgramaEkleBtn");

  modalKapatBtn.addEventListener("click", () => modal.classList.remove("acik"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("acik");
  });
  modalEkleBtn.addEventListener("click", () => {
    if (aktifModalDersId) programaEkle(aktifModalDersId);
    modal.classList.remove("acik");
  });

  const yillikToggle = document.getElementById("yillikToggle");
  if (yillikToggle) {
    yillikToggle.addEventListener("change", () => {
      const fiyatlar = document.querySelectorAll(".fiyat-deger");
      fiyatlar.forEach((el) => {
        const yeniFiyat = yillikToggle.checked ? el.dataset.yillik : el.dataset.aylik;
        el.textContent = Number(yeniFiyat).toLocaleString("tr-TR");
      });
    });
  }
}

function dersleriRenderEt(liste) {
  const alan = document.getElementById("dersListesi");
  alan.innerHTML = "";

  if (liste.length === 0) {
    alan.innerHTML = "<p>Seçtiğiniz filtrelere uygun ders bulunamadı.</p>";
    return;
  }

  liste.forEach((ders) => {
    const kart = document.createElement("article");
    kart.className = "ders-kart";
    kart.innerHTML = `
      <div>
        <span class="ders-etiket">${ders.kategori} • ${ders.seviye} • ${ders.sure}</span>
        <h3>${ders.ad}</h3>
        <p>${ders.aciklama}</p>
        <p class="ders-detay"><i class="bi bi-person-badge"></i> <strong>Eğitmen:</strong> ${ders.egitmen}</p>
      </div>
      <div class="kart-butonlar">
        <button type="button" class="btn btn-ikincil" onclick="modalAc(${ders.id})">Detay</button>
        <button type="button" class="btn btn-ana" onclick="programaEkle(${ders.id})">+ Ekle</button>
      </div>
    `;
    alan.appendChild(kart);
  });
}

function modalAc(dersId) {
  const ders = grupDersleri.find((d) => d.id === dersId);
  if (!ders) return;

  aktifModalDersId = ders.id;
  document.getElementById("modalEtiket").textContent = `${ders.kategori} • ${ders.seviye}`;
  document.getElementById("modalBaslik").textContent = ders.ad;
  document.getElementById("modalAciklama").textContent = ders.aciklama;
  document.getElementById("modalEgitmen").textContent = ders.egitmen;
  document.getElementById("modalSure").textContent = ders.sure;
  document.getElementById("modalKalori").textContent = ders.kalori;
  document.getElementById("modalEkipman").textContent = ders.ekipman;

  document.getElementById("dersModal").classList.add("acik");
}

function programaEkle(dersId) {
  const ders = grupDersleri.find((d) => d.id === dersId);
  if (!ders) return;

  if (secilenProgramlar.some((item) => item.id === dersId)) {
    alert(`"${ders.ad}" dersi zaten program listenizde mevcut.`);
    return;
  }

  secilenProgramlar.push(ders);
  localStorage.setItem("necatbuyuk_secilenler", JSON.stringify(secilenProgramlar));
  secilenleriRenderEt();
}

function programdanCikar(dersId) {
  secilenProgramlar = secilenProgramlar.filter((item) => item.id !== dersId);
  localStorage.setItem("necatbuyuk_secilenler", JSON.stringify(secilenProgramlar));
  secilenleriRenderEt();
}

function secilenleriRenderEt() {
  const listeUl = document.getElementById("secilenProgramListesi");
  const sayac = document.getElementById("secilenSayisi");
  if (!listeUl || !sayac) return;

  sayac.textContent = secilenProgramlar.length;
  listeUl.innerHTML = "";

  if (secilenProgramlar.length === 0) {
    listeUl.innerHTML = "<li>Henüz ders eklemediniz. Yukarıdaki derslerden '+ Ekle' butonuna basabilirsiniz.</li>";
    return;
  }

  secilenProgramlar.forEach((ders) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${ders.ad} (${ders.sure})</span>
      <button type="button" class="sil-btn" title="Çıkar" onclick="programdanCikar(${ders.id})">&times;</button>
    `;
    listeUl.appendChild(li);
  });
}

function iletisimSayfasiBaslat() {
  const sorular = document.querySelectorAll(".sss-soru");
  sorular.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("acik");
    });
  });

  const form = document.getElementById("denemeFormu");
  if (!form) return;

  sonBasvuruyuGoster();

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const adSoyad = document.getElementById("adSoyad").value.trim();
    const eposta = document.getElementById("eposta").value.trim();
    const telefon = document.getElementById("telefon").value.trim().replace(/\s+/g, "");
    const hedef = document.getElementById("hedef").value;
    const tarih = document.getElementById("tarih").value;

    document.getElementById("adHata").textContent = "";
    document.getElementById("epostaHata").textContent = "";
    document.getElementById("telefonHata").textContent = "";
    document.getElementById("hedefHata").textContent = "";
    document.getElementById("tarihHata").textContent = "";

    let gecerli = true;

    if (adSoyad.length < 3) {
      document.getElementById("adHata").textContent = "Lütfen en az 3 karakterlik ad ve soyad giriniz.";
      gecerli = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)) {
      document.getElementById("epostaHata").textContent = "Geçerli bir e-posta adresi giriniz.";
      gecerli = false;
    }

    if (!/^05\d{9}$/.test(telefon)) {
      document.getElementById("telefonHata").textContent = "Telefon numarası 05XXXXXXXXX formatında 11 hane olmalıdır.";
      gecerli = false;
    }

    if (!hedef) {
      document.getElementById("hedefHata").textContent = "Lütfen bir antrenman hedefi seçiniz.";
      gecerli = false;
    }

    if (!tarih) {
      document.getElementById("tarihHata").textContent = "Lütfen deneme dersi için bir gün seçiniz.";
      gecerli = false;
    }

    const sonucKutusu = document.getElementById("formSonuc");
    if (!gecerli) {
      sonucKutusu.className = "sonuc-kutusu sonuc-uyari";
      sonucKutusu.textContent = "Lütfen formdaki kırmızı ile işaretlenen alanları düzeltiniz.";
      return;
    }

    const basvuruVerisi = { adSoyad, eposta, telefon, hedef, tarih };
    localStorage.setItem("necatbuyuk_son_basvuru", JSON.stringify(basvuruVerisi));

    sonucKutusu.className = "sonuc-kutusu sonuc-basarili";
    sonucKutusu.innerHTML = `
      <strong>Necat Büyük Fitness Randevunuz Onaylandı!</strong><br>
      Sayın <strong>${adSoyad}</strong>, <strong>${tarih}</strong> tarihi için "${hedef}" deneme seansınız oluşturulmuştur.
    `;

    form.reset();
    sonBasvuruyuGoster();
  });
}

function sonBasvuruyuGoster() {
  const kutu = document.getElementById("sonBasvuruKutusu");
  if (!kutu) return;

  const kayit = JSON.parse(localStorage.getItem("necatbuyuk_son_basvuru"));
  if (!kayit) return;

  kutu.style.display = "block";
  kutu.innerHTML = `
    <strong><i class="bi bi-check2-circle"></i> Kayıtlı Son Randevunuz:</strong><br>
    ${kayit.adSoyad} • ${kayit.tarih} (${kayit.hedef})
  `;
}