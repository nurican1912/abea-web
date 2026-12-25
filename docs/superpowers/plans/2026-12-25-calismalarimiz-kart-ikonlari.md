# Çalışmalarımız kart ikonları — uygulama planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `/calismalarimiz` genel bakış kartlarına çalışma alanı ikonunu ekle; ikonlu kartlar A2 düzeninde (72 px ikon üstte, her şey ortalı, üzerine gelince ikon çizilir).

**Architecture:** `SectionOverview` isteğe bağlı `icons` eşlemesi alır (`AppPathname → WorkAreaIconName`). Çalışmalarımız sayfası eşlemeyi `work-areas` koleksiyonundan kurar; Hakkımızda prop vermez ve değişmez. Çizim animasyonu global `work-areas.css` içindeki `.area-card` sınıfından gelir.

**Tech Stack:** Next.js 16 (App Router), React 19, Tailwind v4, next-intl.

**Spec:** `docs/superpowers/specs/2026-12-25-calismalarimiz-kart-ikonlari-design.md`

## Global Constraints

- Hakkımızda genel bakış sayfası görsel olarak değişmez.
- Kart turkuaza dönmez; mevcut gölge davranışı kalır.
- İkon 72 px (`size-18`), dekoratif (`WorkAreaIcon` zaten `aria-hidden` değilse eklenir).
- Yeni bağımlılık yok. Proje test koşucusu içermiyor; doğrulama proje dışındaki Playwright betiği + `lint` + `build` ile.
- Commit yalnızca kullanıcı isterse.

## Review Focus

- `/en/calismalarimiz`: ikonlar İngilizcede de görünmeli (eşleme dil bağımsız `href` ile).
- Menüde olup koleksiyonda olmayan alt sayfa: kart ikonsuz, eski düzende çizilmeli; hata vermemeli.
- Mobil (390 px, tek sütun): ortalı kart taşmadan durmalı.
- Klavye odağı: `:focus-visible` ile de ikon çizilmeli (CSS zaten kapsıyor; kartta `area-card` sınıfı şart).
- Hareket azaltma: çizim oynamamalı (CSS zaten kapsıyor).

Her biri Task 1'in doğrulama betiğinde ya da ekran görüntüsü adımında kontrol edilir.

---

### Task 1: İkonlu genel bakış kartı

**Files:**
- Modify: `src/components/layout/SectionOverview.tsx`
- Modify: `src/app/[locale]/calismalarimiz/page.tsx`
- Test (proje dışı): `%LOCALAPPDATA%/Temp/abea-shots/overview-check.mjs`

**Interfaces:**
- Produces: `SectionOverviewProps.icons?: Partial<Record<AppPathname, WorkAreaIconName>>`

- [ ] **Step 1: Doğrulama betiğini yaz** — `overview-check.mjs <baseUrl>`:
  - `/tr/calismalarimiz` ve `/en/calismalarimiz`: `main ul > li` sayısı 6; her kartta `svg.area-icon` 1 adet; kart bağlantısında `area-card` sınıfı; kartın hesaplanan `text-align` değeri `center`.
  - `/tr/hakkimizda`: kartlarda `svg.area-icon` 0; `text-align` `start`/`left`.
  - Masaüstü (1440) ve mobil (390) tam sayfa ekran görüntüsü kaydeder.
- [ ] **Step 2: Betiği çalıştır, başarısız olduğunu gör** — beklenen: `calismalarimiz` için ikon sayısı 0 → assert hatası.
- [ ] **Step 3: `SectionOverview`'e `icons` prop'unu ekle** — `const icon = icons?.[child.href]`; ikon varsa bağlantıya `area-card items-center text-center` ekle ve başlığın üstüne `<WorkAreaIcon name={icon} className="mb-5 size-18 text-ink" />`; ikon yoksa bugünkü sınıflar aynen.
- [ ] **Step 4: Çalışmalarımız sayfasında eşlemeyi kur** — `getCollection<WorkArea>('work-areas', locale)` ile `Object.fromEntries(areas.map((a) => [a.href, a.icon]))`, `getPage` ile paralel (`Promise.all`); `<SectionOverview … icons={icons} />`.
- [ ] **Step 5: Betiği çalıştır, geçtiğini gör** — beklenen çıktı: `OK`. Ekran görüntülerine bak (masaüstü + mobil, TR/EN, Hakkımızda değişmemiş).
- [ ] **Step 6: `npm run lint` ve `npm run build`** — ikisi de hatasız.
- [ ] **Step 7: Commit** — yalnızca kullanıcı isterse.
