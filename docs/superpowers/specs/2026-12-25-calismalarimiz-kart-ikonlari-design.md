# Çalışmalarımız genel bakış kartlarına ikon — kısa tasarım

**Amaç:** `/calismalarimiz` sayfasındaki 6 alan kartı yalnızca yazıdan oluşuyor ve Hakkımızda kartlarıyla aynı görünüyor. Ana sayfadaki çalışma alanı çizimleri (`WorkAreaIcon`) bu kartlara eklenerek alanlar bir bakışta ayırt edilebilir olsun, ana sayfayla görsel bağ kurulsun.

**Seçilen görünüm (A2, kullanıcı seçti):** Mevcut kart yapısı korunur (beyaz, yuvarlak köşe, kenarlık, "Detaylı gör"). Kartın üstünde 72 px ikon, kart içeriğinin tamamı (ikon, başlık, açıklama, bağlantı) ortalı. Üzerine gelince mevcut gölge + ikon ana sayfadaki gibi baştan çizilir. Referans: `design/calismalarimiz-kart-sablonlari-a-ortali.html` (A2).

**Hedef dışı:** Hakkımızda genel bakış sayfası değişmez. Kart rengi/turkuaz dolgu (ana sayfa davranışı) yok. Zemin rengi kararı ayrı konu.

**Kısıtlar:** `SectionOverview` iki sayfada ortak (Hakkımızda, Çalışmalarımız). İkon verisi zaten `content/collections/work-areas.json` içinde (`icon`, `href`); `href` değerleri menüdeki alt sayfa yollarıyla aynı. Çizim animasyonu `work-areas.css` içinde global ve `.area-card` sınıfına bağlı.

**Yaklaşımlar:**
1. **`SectionOverview`'e isteğe bağlı ikon eşlemesi (seçilen).** Çalışmalarımız sayfası work-areas koleksiyonunu okuyup `href → ikon` eşlemesini verir; ikonu olan kart A2 düzeninde çizilir. Hakkımızda prop vermez, aynen kalır. En küçük değişiklik, tek kart bileşeni.
2. `SectionOverview` yol `/calismalarimiz` ise koleksiyonu kendisi okusun. Genel bileşeni tek sayfaya bağlar; elendi.
3. Ayrı `WorkAreasOverview` bileşeni. Kart düzeni kopyalanır, iki yerde bakım; elendi.

**Uygulayıcıya kalan:** Tailwind sınıf seçimi, ikon boyutunun sınıf karşılığı (`size-18` = 72 px), erişilebilirlik (ikon dekoratif, `aria-hidden`).

**Doğrulama:** `npm run lint`, `npm run build`; `/tr/calismalarimiz`, `/en/calismalarimiz` ve değişmemesi gereken `/tr/hakkimizda` ekran görüntüleri (masaüstü + mobil); üzerine gelince ikonun çizildiği kontrol edilir.
