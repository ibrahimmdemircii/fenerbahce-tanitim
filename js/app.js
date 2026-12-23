document.addEventListener("DOMContentLoaded", () => {
  const temaButon = document.getElementById("tema-buton");
  const mobilMenuButon = document.getElementById("mobil-menu-buton");
  const navLinkleri = document.getElementById("nav-linkleri");

  const kayitliTema = localStorage.getItem("fbTema");
  if (kayitliTema === "karanlik") {
    document.body.classList.add("karanlik-mod");
    if (temaButon) temaButon.textContent = "Aydınlık Mod";
  }

  if (temaButon) {
    temaButon.addEventListener("click", () => {
      document.body.classList.toggle("karanlik-mod");
      const karanlikMi = document.body.classList.contains("karanlik-mod");
      localStorage.setItem("fbTema", karanlikMi ? "karanlik" : "aydinlik");
      temaButon.textContent = karanlikMi ? "Aydınlık Mod" : "Karanlık Mod";
    });
  }

  if (mobilMenuButon && navLinkleri) {
    mobilMenuButon.addEventListener("click", () => {
      navLinkleri.classList.toggle("acik");
    });
  }

  const kadroListesi = document.getElementById("kadro-listesi");
  const kadroDurum = document.getElementById("kadro-durum");
  const oyuncuArama = document.getElementById("oyuncu-arama");
  const mevkiFiltre = document.getElementById("mevki-filtre");

  let tumOyuncular = [];
  let veriYuklendi = false;

  function kartlariOlustur(liste) {
    kadroListesi.replaceChildren();

    if (liste.length === 0) {
      kadroDurum.style.display = "block";
      kadroDurum.classList.remove("hata-durum");
      kadroDurum.textContent = "Aramanıza uygun futbolcu bulunamadı.";
      return;
    }

    kadroDurum.style.display = "none";
    kadroDurum.classList.remove("hata-durum");

    liste.forEach((oyuncu) => {
      const kart = document.createElement("article");
      kart.className = "oyuncu-karti";

      const resim = document.createElement("img");
      resim.src = oyuncu.resim;
      resim.alt = oyuncu.ad + " profil görseli";

      const numara = document.createElement("span");
      numara.className = "forma-no";
      numara.textContent = "#" + oyuncu.numara;

      const isim = document.createElement("h3");
      isim.textContent = oyuncu.ad;

      const meta = document.createElement("p");
      meta.className = "oyuncu-meta";
      meta.textContent = oyuncu.mevki + " • " + oyuncu.ulke;

      kart.appendChild(resim);
      kart.appendChild(numara);
      kart.appendChild(isim);
      kart.appendChild(meta);
      kadroListesi.appendChild(kart);
    });
  }

  function filtreleVeGoster() {
    if (!veriYuklendi) return;

    const aranan = oyuncuArama.value.trim().toLocaleLowerCase("tr-TR");
    const secilenMevki = mevkiFiltre.value;

    const filtrelenmis = tumOyuncular.filter((oyuncu) => {
      const isimUyumu = oyuncu.ad.toLocaleLowerCase("tr-TR").includes(aranan);
      const mevkiUyumu = secilenMevki === "Tümü" || oyuncu.mevki === secilenMevki;
      return isimUyumu && mevkiUyumu;
    });

    kartlariOlustur(filtrelenmis);
  }

  async function kadroyuGetir() {
    kadroDurum.style.display = "block";
    kadroDurum.classList.remove("hata-durum");
    kadroDurum.textContent = "Kadro bilgileri yükleniyor...";

    try {
      const cevap = await fetch("data/kadro.json");
      if (!cevap.ok) {
        throw new Error("Kadro verisi sunucudan alınamadı (HTTP " + cevap.status + ").");
      }
      tumOyuncular = await cevap.json();
      veriYuklendi = true;
      kartlariOlustur(tumOyuncular);
    } catch (hata) {
      veriYuklendi = false;
      kadroListesi.replaceChildren();
      kadroDurum.style.display = "block";
      kadroDurum.classList.add("hata-durum");
      kadroDurum.textContent = "Kadro bilgileri yüklenirken bir hata oluştu. Lütfen sayfayı yerel bir sunucu (ör. VS Code Live Server) üzerinden açıp tekrar deneyin.";
    }
  }

  if (kadroListesi) {
    kadroyuGetir();
    oyuncuArama.addEventListener("input", filtreleVeGoster);
    mevkiFiltre.addEventListener("change", filtreleVeGoster);
  }

  const iletisimForm = document.getElementById("iletisim-form");

  if (iletisimForm) {
    iletisimForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const adInput = document.getElementById("ad-soyad");
      const epostaInput = document.getElementById("eposta");
      const mesajInput = document.getElementById("mesaj");

      const hataAd = document.getElementById("hata-ad");
      const hataEposta = document.getElementById("hata-eposta");
      const hataMesaj = document.getElementById("hata-mesaj");
      const formBasari = document.getElementById("form-basari");

      hataAd.textContent = "";
      hataEposta.textContent = "";
      hataMesaj.textContent = "";
      formBasari.classList.remove("goster");

      let gecerli = true;

      if (adInput.value.trim().length < 3) {
        hataAd.textContent = "Lütfen en az 3 karakterden oluşan adınızı ve soyadınızı girin.";
        gecerli = false;
      }

      const epostaDeseni = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!epostaDeseni.test(epostaInput.value.trim())) {
        hataEposta.textContent = "Lütfen geçerli bir e-posta adresi girin.";
        gecerli = false;
      }

      if (mesajInput.value.trim().length < 15) {
        hataMesaj.textContent = "Mesajınız en az 15 karakter uzunluğunda olmalıdır.";
        gecerli = false;
      }

      if (gecerli) {
        formBasari.textContent = "Teşekkürler " + adInput.value.trim() + ", mesajınız başarıyla kulübümüze iletildi!";
        formBasari.classList.add("goster");
        iletisimForm.reset();
      }
    });
  }
});
