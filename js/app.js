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

  let tumOyuncular = [];

  function kartlariOlustur(liste) {
    kadroListesi.replaceChildren();

    if (liste.length === 0) {
      kadroDurum.style.display = "block";
      kadroDurum.classList.remove("hata-durum");
      kadroDurum.textContent = "Gösterilecek futbolcu bulunamadı.";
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
      kartlariOlustur(tumOyuncular);
    } catch (hata) {
      kadroListesi.replaceChildren();
      kadroDurum.style.display = "block";
      kadroDurum.classList.add("hata-durum");
      kadroDurum.textContent = "Kadro bilgileri yüklenirken bir hata oluştu. Lütfen sayfayı yerel bir sunucu (ör. VS Code Live Server) üzerinden açıp tekrar deneyin.";
    }
  }

  if (kadroListesi) {
    kadroyuGetir();
  }
});
