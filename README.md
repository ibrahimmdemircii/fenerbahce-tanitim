# Fenerbahçe SK Tanıtım Portalı

* **Canlı Site Adresi:** https://ibrahimmdemircii.github.io/fenerbahce-tanitim/
* **GitHub Deposu:** https://github.com/ibrahimmdemircii/fenerbahce-tanitim
* **Hazırlayan:** İbrahim Demirci – 241401070 (CEN303 Web Mobil Programlama Final Projesi)

---

## 1. Projenin Amacı
Bu proje, hiçbir hazır CSS veya JavaScript çerçevesi (Bootstrap, Tailwind, jQuery vb.) kullanılmadan, yalnızca saf **HTML5**, **CSS3** ve **Vanilla JavaScript** teknolojileri ile geliştirilmiş çok sayfalı, duyarlı (responsive) ve etkileşimli bir spor kulübü tanıtım portalıdır. Fenerbahçe Spor Kulübü'nün köklü tarihini, başkanlık vizyonunu, stadyum bilgilerini ve güncel A Takım futbol kadrosunu ziyaretçilere modern bir arayüzle sunmayı amaçlar.

---

## 2. Sayfaların Kısa Açıklaması
1. **`index.html` (Ana Sayfa):** Kulübün 1907 kuruluş hikayesi, Kurtuluş Savaşı ve Harington Kupası zaferi, Avrupa başarıları, Kulüp Başkanı Aziz Yıldırım'ın vizyonu, Şükrü Saracoğlu Stadyumu bilgileri ve resmi sosyal medya bağlantıları yer alır.
2. **`kadro.html` (Kadro Sayfası):** Yerel `data/kadro.json` dosyasından `fetch` ve `async/await` kullanılarak çekilen 26 futbolcunun kartlarını CSS Grid yapısında listeler. İsme göre canlı arama ve mevkiye göre (Kaleci, Defans, Orta Saha, Forvet) filtreleme özellikleri sunar.
3. **`iletisim.html` (İletişim Sayfası):** Taraftarların kulübe görüş ve önerilerini iletebileceği, HTML5 ve JavaScript tabanlı istemci tarafı doğrulama (validation) kurallarına sahip iletişim formunu barındırır.

---

## 3. Teknik Gereksinimlerin Karşılandığı Dosya ve Satırlar

| Katman | Gereksinim | Dosya ve Satır Konumu |
| :--- | :--- | :--- |
| **HTML** | En az 3 sayfa ve ortak gezinme menüsü (`header`, `nav`) | `index.html` (13-28. satırlar), `kadro.html` (13-28. satırlar), `iletisim.html` (13-28. satırlar) |
| **HTML** | Anlamsal etiketler (`main`, `section`, `article`, `footer`) | `index.html` (30-100. satırlar) |
| **HTML** | `meta viewport` etiketi ve görsellerde anlamlı `alt` metni | Tüm HTML dosyaları (5. satır), `index.html` (16, 58, 70, 83, 87, 91. satırlar) |
| **HTML** | Doğrulama nitelikli form (`required`, `type="email"`, `minlength`) | `iletisim.html` (34-64. satırlar) |
| **CSS** | Tek harici stil dosyası ve `:root` CSS değişkenleri | `css/style.css` (1-20. satırlar) |
| **CSS** | Flexbox ve CSS Grid kullanımı | Flexbox: `css/style.css` (65, 199, 236, 253, 290. satırlar) / Grid: `css/style.css` (326. satır) |
| **CSS** | Geçiş (`transition`), `:hover` ve `:focus` durumları | `css/style.css` (11, 86, 106, 131, 178, 183, 213, 282, 314, 343, 417. satırlar) |
| **CSS** | 2 kırılma noktalı medya sorgusu ve açılır mobil menü | Tablet (`900px`): `css/style.css` (462. satır) / Telefon (`600px`): `css/style.css` (480. satır) |
| **JS (DOM)** | Harici JS dosyası ve `addEventListener` ile olay yönetimi | `js/app.js` (1, 13, 22, 114, 115, 121. satırlar) |
| **JS (DOM)** | `createElement` ile dinamik öğe üretimi ve arama/filtreleme | `js/app.js` (49-71. satırlar) ve `filtreleVeGoster` (75-88. satırlar) |
| **JS (DOM)** | `classList` ile görünüm değiştirme (Karanlık Mod & Mobil Menü) | `js/app.js` (8, 14, 15, 23, 40, 46, 92, 107, 136, 158. satırlar) |
| **JS (Veri)** | `fetch` & `async/await` ile JSON okuma, yükleniyor/hata durumu | `js/app.js` (90-109. satırlar) |
| **JS (Veri)** | `localStorage` ile tema tercihinin saklanması | `js/app.js` (6 ve 16. satırlar) |
| **JS (Form)** | `preventDefault` ile JS form doğrulama ve alan bazlı hata mesajları | `js/app.js` (121-161. satırlar) |
| **Güvenlik** | Kullanıcı girdilerinin `textContent` ile güvenli yazdırılması (`innerHTML` kullanılmaz) | `js/app.js` (41, 58, 61, 65, 93, 108, 141, 147, 152, 157. satırlar) |

---

## 4. Kullanılan Veri Kaynağı ve Dış Bağlantılar
* **Veri Kaynağı:** Dış API kesintilerinden etkilenmemek adına proje içerisinde yapılandırılmış yerel `data/kadro.json` dosyası kullanılmıştır.
* **Tipografi:** Google Fonts kütüphanesinden `Poppins` yazı tipi ailesi dahil edilmiştir.

---

## 5. Ekran Görüntüleri
### Masaüstü Görünümleri

**Ana Sayfa – Hero ve Kulüp Tarihi (Aydınlık Mod)**
![Ana Sayfa Masaüstü Görünümü (Aydınlık Mod)](img/ekran-masaustu-anasayfa.png)

**Ana Sayfa – Kulüp Başkanı Bölümü (Karanlık Mod)**
![Kulüp Başkanı Bölümü Masaüstü Görünümü (Karanlık Mod)](img/ekran-masaustu-baskan-karanlik.png)

**Ana Sayfa – Stadyum ve Sosyal Medya Bölümü (Karanlık Mod)**
![Stadyum ve Sosyal Medya Masaüstü Görünümü (Karanlık Mod)](img/ekran-masaustu-stadyum-karanlik.jpg)

### Mobil Görünümler

| Kadro Sayfası (Açılır Mobil Menü) | İletişim Sayfası |
| :---: | :---: |
| <img src="img/ekran-mobil-kadro.jpg" alt="Kadro Sayfası Mobil Görünümü" width="280"> | <img src="img/ekran-mobil-iletisim.jpg" alt="İletişim Sayfası Mobil Görünümü" width="280"> |

---

## 6. Akademik Dürüstlük ve Yapay Zekâ Kullanım Beyanı

Bu projenin geliştirme sürecinde, ödev yönergesinde belirtilen akademik dürüstlük ve şeffaflık kurallarına uygun olarak yapay zekâ araçlarından (**Google Gemini**) yardımcı bir araç olarak yararlanılmıştır.

### Yapay Zekâ Desteği Alınan Kısımlar
* **Başlangıç Kod Şablonları ve CSS Düzenlemeleri:** Temel HTML5 iskeletinin, duyarlı (responsive) Flexbox/CSS Grid yapısının, `:root` değişkenleri ile karanlık mod (Dark Mode) stillerinin ve medya sorgularının ilk taslaklarının oluşturulmasında destek alınmıştır.
* **JavaScript Fonksiyon Taslakları:** `fetch` ve `async/await` ile yerel JSON dosyasının okunması, arama/filtreleme mantığı ve iletişim formunun istemci tarafı doğrulama (`preventDefault`) kod bloklarının yazımında yararlanılmıştır.
* **Dokümantasyon:** `README.md` dosyasındaki gereksinim tablosunun ve genel biçimlendirmenin düzenlenmesinde destek alınmıştır.
* **Yerel Çalışma ve Hata Yönetimi (`file://` ve CORS):** `index.html` dosyasının doğrudan klasörden (`file://` protokolü ile) açılması durumunda tarayıcı güvenlik kısıtlamaları (CORS) nedeniyle `fetch("data/kadro.json")` işleminin engellenmesi ve oluşan hata durumunun yönetilmesi konusunda yapay zekâdan teknik açıklama ve değerlendirme desteği alınmış; ödev yönergesine tam uyum sağlamak adına harici/yedek dizi eklenmeyerek hata mesajının ekranda gösterilmesi tercih edilmiştir.


### Geliştirici (Author) Tarafından Yapılan Mimari, Yönetim ve Kontrol Süreçleri
Projenin temel mimarisi, veri bütünlüğü ve kalite kontrol süreçleri doğrudan geliştirici (**İbrahim Demirci**) tarafından yürütülmüştür:

* **Proje Mimarisi ve Klasör Yapısı:** Çok sayfalı statik site yapısının (`index.html`, `kadro.html`, `iletisim.html`) planlanması, dosya yollarının ve `css/`, `js/`, `data/`, `img/` klasör hiyerarşisinin ödev ve sunucu (GitHub Pages/Linux) standartlarına uygun olarak yapılandırılması ve yönetilmesi.
* **İçerik Doğrulama ve Veri Yönetimi (`data/kadro.json`):** Güncel 2026-2027 sezonu A Takım kadrosunun (26 futbolcu, mevkiler, forma numaraları, kaptanlık bilgisi ve görsel eşleşmeleri) oluşturulması, güncellenmesi ve tüm kulüp tarihi/başkanlık/stadyum verilerinin gerçek kaynaklara dayalı olarak doğrulanıp projeye entegre edilmesi.
* **Özelleştirme ve Kullanıcı Deneyimi (UX) Kararları:** Üretilen taslakların proje konseptine göre yeniden şekillendirilmesi; gereksiz görülen favori ekleme mekanizmasının mimariden tamamen temizlenerek kodun sadeleştirilmesi, `localStorage` sorumluluğunun karanlık mod tercihine odaklanması, kurumsal logo yerleşimi, sosyal medya bağlantıları ve görsel iyileştirmelerin (ör. CSS `border-radius`, renk ve tipografi uyumu) uygulanması.
* **Hata Ayıklama (Debugging), Test ve Güvenlik Kontrolü:** Yerel sunucu (**VS Code Live Server**) üzerinden `fetch` işlemlerinin test edilmesi, dosya yolu ve Türkçe karakter uyumluluk sorunlarının tespit edilip giderilmesi, masaüstü/tablet/mobil kırılma noktalarında responsive testlerin gerçekleştirilmesi ve tüm form doğrulama senaryolarının tek tek denenmesi.
* **Sürüm Kontrolü ve Yayına Alma (Deployment):** Kodların GitHub deposuna düzenli ve anlamlı commit mesajlarıyla aktarılması, GitHub Pages üzerinden canlıya alınması ve teslim öncesi son kontrollerin yapılması.
