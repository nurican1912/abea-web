# Ekip özgeçmişleri, yeni portreler, Yayınlar'ı gizleme ve footer — uygulama planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Yeni portreleri ve özgeçmişleri siteye işle (Ekibimiz 20 kişi, Danışma Kurulu 23 + 3 yeni kişi), Ceren Suntekin'in özgeçmişini verilen metinle güncelle, Yayınlar'ı tüm menülerden ve ana sayfadan gizle, footer'ı 3 sütuna (B düzeni) çevir.

**Architecture:** Portreler yeni "kart" görsellerinden (2048×2048, bej zemin, ortada yuvarlak foto, altında yazı) yalnızca yuvarlak fotoğraf kırpılarak üretilir; dosya adları aynı kaldığı için bileşen değişmez. Metinler `content/collections/*.json`'a yazılır. Yayınlar menüden `navigation.json`'daki `hidden` bayrağıyla düşer: `getNavigation` gizlileri eler, yol satırı ve Yayınlar sayfasının kendi sekmeleri (`getParents`/`getSection`) tam menüyü görmeye devam eder.

**Tech Stack:** Next.js 16 (App Router), next-intl, Tailwind v4, sharp (node_modules'ta mevcut, yalnızca tek seferlik kırpma için).

**Spec:** Ayrı spec yok. Kaynaklar: kullanıcının 29.12.2026 mesajı, soru yanıtları (aşağıda **Kararlar**), `_kaynak/yeni-belgeler/` (gitignore'da). Karşılaştırma görselleri: `_kaynak/yeni-belgeler/karsilastirma/`.

## Kararlar

- **Danışma Kurulu özgeçmişleri:** 23 kişinin eski uzun metni, belgedeki yeni metinle değişir. 3 yeni kişi eklenir.
- **Yayınlar:** Tüm siteden gizlenir (üst menü, mobil menü, footer, ana sayfadaki yayın bölümü). Sayfalar silinmez, adresle açılır. Geri açmak: `navigation.json`'da `"hidden": true` satırını silmek.
- **Footer:** B düzeni. Sütunlar: Hakkımızda (altında Hikâyemiz) | Çalışmalarımız | Paydaşlarımız.
- **Ceren Suntekin:** Belgedeki metin değil, kullanıcının mesajındaki metin kullanılır (aşağıda `CEREN_TR`).
- **Kurul görevleri kartlardaki gibi** (kullanıcı, 30.12.2026: "yeni belgedeki görev sıfatları kullanılsın"). Dalya Hazar, Orkun Doğan, Serdar Gülbahar ve Yeliz Erkoç Kök yedekten asile geçer: `role` "Yönetim Kurulu Üyesi" / "Board Member", `status` `asil`. Diğer 16 kişinin kart görevi zaten siteyle aynı.
- **Murad Tiryakioğlu:** Görev satırı "Yönetim Kurulu Üyesi" kalır (`TeamMember` yorumu: başkan gibi görevler netleşince yazılacak). Yeni özgeçmiş zaten "Yönetim Kurulu Başkanı" diyor. `title` ve `links` alanları korunur.
- **Ad yazımı:** Sitedeki yazım korunur: Saba Yağcı (belgede "Sabâ"), Leyla Arslan, Ümit Barış Urhan, Volkan Pirinççi. Dosya adlarındaki yazım hataları ("Araslan", "Tuüçe", "Ğirinçci") yok sayılır.
- **Foto kaynağı:** `EKİP ÖZGEÇMİŞLER.zip` içindeki `Yönetim Kurulu/` ve `Danışma Kurulu/` klasörleri. Serdar ve Ezgi'nin buradaki fotoğrafları `Ekip Fotoğraflar.zip`'tekilerden yenidir (18:14/21:20 vs 11:14/11:22).

## Global Constraints

- Yeni bağımlılık yok. Kırpma betiği ve doğrulama betikleri proje dışında: `%LOCALAPPDATA%/Temp/abea-photo-compare/` ve `%LOCALAPPDATA%/Temp/abea-shots/`.
- Portre: 600×600 JPEG, mevcut adlandırma `public/images/{team|advisory}/{id}.jpg`.
- Özgeçmiş TR: belgeden kelimesi kelimesine (Ceren hariç). EN: Türkçeden çeviri, mevcut EN özgeçmişlerin tonunda. Kişi adı ve kurum özel adları çevrilmez.
- Proje test koşucusu içermiyor. Doğrulama: proje dışı `node:assert` betikleri + Playwright (`playwright-core`, sistem Chrome) + `npx tsc --noEmit` + `npm run lint` + `npm run build`.
- `animation/`, `animation.rar`, `netlify.toml`, `design/zemin-alternatifleri/zemin-alternatifleri-tek-dosya.html` dokunulmaz.
- Çalışma dalı: `revizyon-ekip-footer` (`origin/main`'den). Commit/push yalnızca kullanıcı isteyince.

## Review Focus

1. **Kırpma kayması:** Bir kartta çember birkaç piksel kaymışsa sitedeki yuvarlağın kenarında bej şerit görünür. Task 1'deki kenar örnekleme assert'i ve maskeli temas sayfası yakalar.
2. **İngilizce sayfalar:** `/en/about/our-team` ve `/en/about/advisory-board` sayfalarında Türkçe metin sızmamalı. Task 2–3 assert'i her `bio.en`'nin boş olmadığını ve `bio.tr`'den farklı olduğunu kontrol eder.
3. **Gizli Yayınlar sayfaları:** `/tr/yayinlar`, `/tr/yayinlar/raporlar`, `/en/publications` 200 dönmeli. Alt sayfada yol satırında "Yayınlar" görünmeli. Build `getSection('/yayinlar')`'da patlamamalı. Task 4 kontrol eder.
4. **Mobil footer (390 px):** B düzeni tek sütuna inmeli, Hikâyemiz Hakkımızda'nın altında kalmalı, yatay taşma olmamalı. Task 5 kontrol eder.
5. **Sıra ve "yakında" yazısı:** 3 yeni danışman alfabetik yerine girmeli (Özgür → Nihal ile Seda arası, Tuğçe → Tuba'dan sonra, Zeynep → Zelal'den sonra). 20 kurul üyesinin panelinde "Özgeçmiş yakında eklenecek" kalkmalı. Task 2–3 assert'leri kontrol eder.

---

### Task 1: Portreler

**Files:**
- Modify: `public/images/team/*.jpg` (18 dosya), `public/images/advisory/*.jpg` (23 dosya)
- Create: `public/images/team/saba-yagci.jpg`, `public/images/team/yilmaz-ulkutas.jpg`, `public/images/advisory/ozgur-cetinkaya.jpg`, `public/images/advisory/tugce-tezer.jpg`, `public/images/advisory/zeynep-seker.jpg`
- Betik (proje dışı): `%LOCALAPPDATA%/Temp/abea-photo-compare/portraits.cjs`

**Interfaces:**
- Produces: Task 2–3'ün `photo` alanları için yukarıdaki 46 dosya.

- [ ] **Step 1: Dalı aç**

Run: `git fetch && git switch -c revizyon-ekip-footer origin/main`
Expected: `Switched to a new branch 'revizyon-ekip-footer'`. İzlenmeyen dosyalar yerinde kalır.

- [ ] **Step 2: `portraits.cjs` yaz**

- Girdi: zip'in açıldığı klasör (`%LOCALAPPDATA%/Temp/abea-yeni-belgeler/EKİP ÖZGEÇMİŞLER/`), proje kökü argüman olarak verilir. `sharp`, `<proje>/node_modules/sharp`'tan yüklenir.
- Kimlik: dosya adının Türkçe→ASCII slug'ı. Düzensiz olanlar sabit eşlemeyle çözülür: `Ş. Serkan Denli`→`serkan-denli`, `Ceyla ALTINDİŞ`→`ceyla-altindis`, `Leyla Araslan`→`leyla-arslan`, `Tuüçe Tezer`→`tugce-tezer`, `Volkan Ğirinçci`→`volkan-pirincci`.
- Kırpma: `extract({ left: 537, top: 405, width: 968, height: 968 })` → `resize(600, 600)` → `jpeg({ quality: 82, mozjpeg: true })`. Ölçüm: çember sol 521–524, sağ 1518–1522, üst 388–391 px (4 kartta). Merkez (1021, 889), yarıçap ≈ 499. Kırpma 15 px içeride.
- Assert'ler, her kart için:
  - Kaynak 2048×2048.
  - Kırpma karesinin 4 kenar ortası (4 px içeriden) kart zemini değil: `|r−246|+|g−245|+|b−240| > 18`.
  - Kimlik ya mevcut JSON kimliklerinden biri ya da 5 yeni kimlikten biri: `saba-yagci`, `yilmaz-ulkutas`, `ozgur-cetinkaya`, `tugce-tezer`, `zeynep-seker`.
- Sonda `assert.equal(team, 20)`, `assert.equal(advisory, 26)`, ardından `46 portre yazıldı` yazdırılır.

- [ ] **Step 3: Çalıştır**

Run: `node "%LOCALAPPDATA%/Temp/abea-photo-compare/portraits.cjs" <proje> <kaynak>`
Expected: `46 portre yazıldı`, assert hatası yok.

- [ ] **Step 4: Gözle kontrol**

46 portreyi yuvarlak maskeyle (sitedeki gibi) tek temas sayfasında üret ve bak. Hiçbir yuvarlakta bej şerit ya da kesik çember olmamalı. Not: yüzler şimdikinden biraz küçük görünür. Kartların kendi kadrajı bu, bilerek böyle.

---

### Task 2: Ekip özgeçmişleri

**Files:**
- Modify: `content/collections/team-members.json`
- Test (proje dışı): `%LOCALAPPDATA%/Temp/abea-shots/people-check.cjs` (team bölümü)

**Interfaces:**
- Consumes: Task 1 → `/images/team/saba-yagci.jpg`, `/images/team/yilmaz-ulkutas.jpg`

- [ ] **Step 1: Assert'leri yaz**

```js
// board ∈ {yonetim, denetim, etik} olan 20 kişi
for (const m of board) {
  assert.ok(m.bio?.tr && m.bio?.en && m.bio.en !== m.bio.tr, m.id);
  assert.ok(m.photo && fs.existsSync('public' + m.photo), m.id);
}
assert.equal(byId['ceren-suntekin'].bio.tr, CEREN_TR);
assert.deepEqual(byId['murad-tiryakioglu'].links, headById['murad-tiryakioglu'].links);
assert.deepEqual(byId['murad-tiryakioglu'].title, headById['murad-tiryakioglu'].title);
// görevler kartlardaki gibi: CARD_ROLES[id] = kartın altındaki görev yazısı (20 kişi)
for (const m of board) {
  assert.equal(m.role.tr, CARD_ROLES[m.id], m.id);
  if (m.board !== 'etik') assert.equal(m.status, m.role.tr.includes('Yedek') ? 'yedek' : 'asil', m.id);
}
for (const id of ['dalya-hazar', 'orkun-dogan', 'serdar-gulbahar', 'yeliz-erkoc-kok']) assert.equal(byId[id].role.en, 'Board Member', id);
```

`CARD_ROLES` kartlardan okunan görevler: Etik Kurulu Üyesi → `asli-albayrak`, `eda-tanoglu`, `saba-yagci`. Etik Kurulu Yedek Üyesi → `ceyla-altindis`. Denetim Kurulu Üyesi → `eda-emil-sever`, `hande-sogancilar`, `ridvan-oner`. Denetim Kurulu Yedek Üyesi → `hakan-polat`, `kerim-ozcan`, `kezban-karaboga`. Yönetim Kurulu Yedek Üyesi → `ezgi-arslan-demirtas`. Yönetim Kurulu Üyesi → kalan 9 kişi.

`headById`, `git show HEAD:content/collections/team-members.json` çıktısından kurulur. `CEREN_TR`:

> Hacettepe Üniversitesi Felsefe Bölümü mezunu olan Ceren Suntekin, aynı üniversitede sosyal hizmet alanında yüksek lisans yaptı. 2000 yılından bu yana insan hakları, çocuk hakları, çocuk ve gençlik katılımı, çocuk güvenliği ve toplumsal cinsiyet eşitliği alanlarında çalışıyor. Sivil toplum kuruluşları ve yerel yönetimlerde program ve politika geliştirme süreçlerinde görev aldı. Bağımsız uzman olarak hak temelli, katılımcı ve kapsayıcı yaklaşımların yaygınlaşmasına yönelik eğitim, danışmanlık, mentorluk ve kurumsal kapasite geliştirme çalışmaları yürütüyor.

(Kullanıcı metninde sondaki nokta eksikti; eklendi.)

- [ ] **Step 2: Çalıştır, başarısız olsun**

Run: `node people-check.cjs team`
Expected: FAIL, ilk eksik özgeçmişte (`serkan-denli`).

- [ ] **Step 3: JSON'u doldur**

- Kaynak: `_kaynak/yeni-belgeler/EKİP ÖZGEÇMİŞLER.docx`, "EKİP ÖZGEÇMİŞLER" başlığından "DANIŞMA KURULU ÖZGEÇMİŞLER" başlığına kadar. Her kişi tek paragraf: kalın koşu ad, kalanı özgeçmiş. `word/document.xml`'den okunur.
- 20 kişinin `bio.tr`'si belgeden, Ceren'inki `CEREN_TR`. `bio.en` çeviridir.
- `saba-yagci` ve `yilmaz-ulkutas` kayıtlarına `photo` eklenir.
- `uyeler` kurulundaki 4 kayda dokunulmaz.

- [ ] **Step 4: Çalıştır, geçsin**

Run: `node people-check.cjs team`
Expected: `team OK (20)`

---

### Task 3: Danışma Kurulu

**Files:**
- Modify: `content/collections/advisory-board.json`
- Test (proje dışı): `people-check.cjs` (advisory bölümü)

**Interfaces:**
- Consumes: Task 1 → `/images/advisory/{ozgur-cetinkaya,tugce-tezer,zeynep-seker}.jpg`

- [ ] **Step 1: Assert'leri yaz**

```js
assert.equal(adv.length, 26);
assert.deepEqual(adv.map((a) => a.name), adv.map((a) => a.name).toSorted((a, b) => a.localeCompare(b, 'tr')));
for (const a of adv) {
  assert.ok(a.bio.tr && a.bio.en && a.bio.en !== a.bio.tr && a.bio.tr !== headById[a.id]?.bio.tr, a.id); // eski metin kalmadı
  assert.ok(a.photo && fs.existsSync('public' + a.photo), a.id);
  if (headById[a.id]) assert.equal(a.linkedin, headById[a.id].linkedin, a.id);
}
for (const [id, tr, en] of INSTITUTIONS) assert.deepEqual(byId[id].institution, { tr, en });
```

`INSTITUTIONS` (değişen ve yeni kurumlar; tablodaki dışında kalanların kurumu zaten belgeyle aynı, dokunulmaz):

| id | tr | en |
|---|---|---|
| `mehmet-eryilmaz` | Afet Araştırmaları Derneği · SBÜ Gülhane Eğitim Araştırma Hastanesi | Disaster Research Association · University of Health Sciences Gülhane Training and Research Hospital |
| `nihal-eminoglu` | Ankara Üniversitesi · ECRI Türkiye | Ankara University · ECRI Türkiye |
| `selin-arslanhan` | TEPAV | TEPAV |
| `umit-baris-urhan` | TÜSİAD | TÜSİAD |
| `zelal-yalcin` | YERELİZ | YERELİZ |
| `ozgur-cetinkaya` | Kalkınma Atölyesi | Kalkınma Atölyesi |
| `tugce-tezer` | Mimar Sinan Güzel Sanatlar Üniversitesi | Mimar Sinan Fine Arts University |
| `zeynep-seker` | Metta Akademi ve Kurumsal Danışmanlık | Metta Academy and Corporate Consulting |

Belgede birden fazla kurumu bağlayan "ve" ile "&", dosyadaki kurala göre " · " olur (`Advisor.institution` yorumu).

- [ ] **Step 2: Çalıştır, başarısız olsun**

Run: `node people-check.cjs advisory`
Expected: FAIL, `adv.length` 23 ≠ 26.

- [ ] **Step 3: JSON'u güncelle**

- Kaynak: belgenin "DANIŞMA KURULU ÖZGEÇMİŞLER" bölümü. Kalın koşu `Ad | Kurum`, kalanı özgeçmiş.
- 23 kişinin `bio`'su değişir (TR belgeden, EN çeviri). Tablodaki kurumlar güncellenir.
- 3 yeni kayıt alfabetik yerine eklenir: `{ id, name, institution, bio, photo }`, `linkedin` yok. Adlar: `Özgür Çetinkaya`, `Tuğçe Tezer`, `Zeynep Şeker`.

- [ ] **Step 4: Çalıştır, geçsin**

Run: `node people-check.cjs advisory`
Expected: `advisory OK (26)`

---

### Task 4: Yayınlar'ı menülerden ve ana sayfadan gizle

**Files:**
- Modify: `src/types/content.ts` (`NavLink`, `NavGroup`)
- Modify: `src/lib/content/index.ts`
- Modify: `content/site/navigation.json` (Yayınlar öğesi)
- Modify: `src/app/[locale]/page.tsx`
- Test (proje dışı): `%LOCALAPPDATA%/Temp/abea-shots/nav-footer-check.mjs`

**Interfaces:**
- Produces:
  - `NavLink.hidden?: boolean` ve `NavGroup.hidden?: boolean`. Yorum: `true` → menülerde görünmez; sayfası ve yol satırı çalışır.
  - `getNavigation(locale)` → `main`'den `hidden` öğeleri eler. Üst menü, mobil menü, footer ve ana sayfa bunu kullanır.
  - Dosya içi `getFullNavigation(locale)` → elemeden yerelleştirilmiş menü. `getParents` ve `getSection` bunu kullanır.

- [ ] **Step 1: Kontrol betiğini yaz**

`next start -p 3100` üzerinde Playwright, 1440 px:
- `/tr` ve `/en`: `header` ve `footer` içinde `href` değeri `/tr/yayinlar` ya da `/en/publications` ile başlayan bağlantı yok. Ana sayfa `main`'inde de yok (yayın bölümü gizli).
- `/tr/yayinlar`, `/tr/yayinlar/raporlar`, `/en/publications` → 200.
- `/tr/yayinlar/raporlar` yol satırında (`nav[aria-label]` içindeki breadcrumb) "Yayınlar" metni var.

- [ ] **Step 2: Build al, betiği çalıştır, başarısız olsun**

Run: `npm run build && (npm run start -- -p 3100 &) && node nav-footer-check.mjs nav`
Expected: FAIL, header'da `/tr/yayinlar` bağlantısı bulundu.

- [ ] **Step 3: Uygula**

- `navigation.json`: Yayınlar öğesine `"hidden": true`.
- `index.ts`: `getFullNavigation` ekle. `getNavigation` onu eleyerek döndürsün. `getParents` ve `getSection` `getFullNavigation`'a geçsin.
- `page.tsx`: `const showPublications = navigation.main.some((item) => item.href === PUBLICATIONS_PATH);` (import `@/components/sections/yayinlar/publication-config`). `LatestPublications` yalnızca `showPublications` ise çizilir. Tek anahtar: Yayınlar menüye dönünce bölüm de döner.

- [ ] **Step 4: Build al, betiği çalıştır, geçsin**

Run: `npm run build && node nav-footer-check.mjs nav`
Expected: `nav OK`. Build hatasız (`getSection('/yayinlar')` gizli öğeyi bulur).

---

### Task 5: Footer B düzeni

**Files:**
- Modify: `src/components/layout/footer/Footer.tsx:25-27`
- Test: `nav-footer-check.mjs` (footer bölümü)

**Interfaces:**
- Consumes: Task 4 → `navigation.main` = [Hakkımızda, Hikâyemiz, Çalışmalarımız, Paydaşlarımız]

- [ ] **Step 1: Assert'leri ekle**

- `footer nav > div` tam 3 tane.
- 1. sütundaki başlık bağlantıları sırayla Hakkımızda, Hikâyemiz. 2. sütun Çalışmalarımız. 3. sütun Paydaşlarımız.
- 1440 ve 390 px'te `document.documentElement.scrollWidth <= innerWidth`.
- İki genişlikte footer ekran görüntüsü alınır: `footer-1440.png`, `footer-390.png`.

- [ ] **Step 2: Çalıştır, başarısız olsun**

Run: `node nav-footer-check.mjs footer`
Expected: FAIL, 1. sütunda Hikâyemiz yok.

- [ ] **Step 3: Sütunları değiştir**

```ts
// Hakkımızda ile altındaki Hikâyemiz (alt menüsü yok) ilk sütunda; kalan her başlık kendi sütununda.
// shortcut: 3 sütunluk ızgaraya göre; Yayınlar menüye dönerse 4. sütun alt satıra kayar, o zaman düzen yeniden ele alınmalı.
const [about, story, ...rest] = navigation.main;
const columns = [[about, story], ...rest.map((item) => [item])];
```

`sm:grid-cols-3` olduğu gibi kalır.

- [ ] **Step 4: Build al, çalıştır, geçsin, görüntülere bak**

Run: `npm run build && node nav-footer-check.mjs footer`
Expected: `footer OK`. Görüntüler `_kaynak/yeni-belgeler/karsilastirma/footer-B-hikayemiz-altta.png` ile aynı düzende.

---

### Task 6: Son kontrol ve teslim

- [ ] **Step 1: Statik kontroller**

Run: `npx tsc --noEmit && npm run lint && npm run build`
Expected: üçü de hatasız.

- [ ] **Step 2: Kullanıcıya gösterilecek ekran görüntüleri**

Playwright, `next start`:
- `/tr/hakkimizda/ekibimiz`: Ceren Suntekin paneli açık.
- `/tr/hakkimizda/danisma-kurulumuz`: Zeynep Şeker paneli açık.
- Bu iki sayfanın EN karşılığından birer görüntü.
- Footer 1440/390.

Görüntüler kullanıcıya gösterilir. EN çevirilerinin kullanıcı tarafından okunması gerektiği hatırlatılır.

- [ ] **Step 3: Commit/push — yalnızca kullanıcı isterse**

Önerilen commit'ler:
1. `Ekip ve danışma kurulu: yeni portreler`
2. `Ekibimiz: kurul üyelerinin özgeçmişleri`
3. `Danışma Kurulumuz: yeni özgeçmişler ve üç yeni üye`
4. `Yayınlar şimdilik menülerden ve ana sayfadan gizlendi`
5. `Footer: Hikâyemiz Hakkımızda'nın altında, Paydaşlarımız ayrı sütun`

Dal: `revizyon-ekip-footer` → GitHub'da PR, birleşince Netlify yayınlar.
