# Cucumber Playwright - BDD Test Otomasyonu

Playwright ile TypeScript'te yazılmış E2E test otomasyonu projesi. BDD (Behavior Driven Development) yaklaşımını kullanarak Gherkin özellikleri tanımlar ve Cucumber ile yönetir.

---

## 📋 İçindekiler

- [Türkçe](#-türkçe)
- [English](#-english)

---

# 🇹🇷 TÜRKÇE

## 📁 Proje Yapısı

```
cucumber-playwright/
├── src/
│   ├── steps/           # Test adımları
│   │   ├── general.steps.ts      # Genel adımlar
│   │   ├── playwright.steps.ts   # Playwright özgü adımlar
│   │   └── api.steps.ts          # API test adımları
│   ├── support/         # Destek dosyaları
│   │   ├── common-hooks.ts       # Test başında/sonunda çalışan kodlar
│   │   ├── config.ts             # Proje konfigürasyonu
│   │   ├── custom-world.ts       # Test context ve paylaşılan veriler
│   └── utils/           # Yardımcı fonksiyonlar
│       └── compareImages.ts      # Görüntü karşılaştırma
├── features/            # Test senaryoları (.feature dosyaları)
├── reports/             # Test raporları
├── package.json         # Bağımlılıklar
└── cucumber.js          # Cucumber konfigürasyonu
```

## 📄 Dosyaların Açıklaması

### `src/steps/`
- **general.steps.ts**: Sayfa navigasyonu, wait işlemleri gibi genel test adımları
- **playwright.steps.ts**: Tema değiştirme, görüntü karşılaştırma gibi özel adımlar
- **api.steps.ts**: API çağrıları ve veri alma adımları

### `src/support/`
- **common-hooks.ts**: Her test öncesi/sonrası çalışan kodlar
  - Browser başlatma
  - Test context oluşturma
  - Screenshot alma
  - Tracing kaydetme
  
- **config.ts**: Proje ayarları
  - Browser seçimi
  - Base URL
  - API endpoint
  - Browser ayarları (resolution, headless mod, vb.)
  
- **custom-world.ts**: Test sırasında paylaşılan veriler
  - Page nesnesi
  - Browser context
  - API servisi
  - Kullanıcı bilgisi

### `src/utils/`
- **compareImages.ts**: Görüntü karşılaştırma ve validation fonksiyonları

### `features/`
- Gherkin formatında yazılmış test senaryoları (.feature dosyaları)

## ⚙️ Kurulum (Installation)

### Gereksinimler (Requirements)
- **Node.js**: v14 veya daha yeni
- **npm**: v6 veya daha yeni
- **Git**: Versiyon kontrol için

### 1️⃣ Projeyi Klonla
```bash
git clone https://github.com/erdncyz/cucumber-playwright.git
cd cucumber-playwright
```

### 2️⃣ Bağımlılıkları Kur
```bash
npm install
```

### 3️⃣ Playwright Browser'larını Kur
```bash
npx playwright install
```

### 4️⃣ Testleri Çalıştır
```bash
npm run test
```

✅ Testler başarıyla başlamalı!

---

## 🌐 Browser Seçimi

Varsayılan olarak **Chromium** kullanılır. Değiştirmek için:

### Mac/Linux
```bash
BROWSER=firefox npm run test
BROWSER=webkit npm run test
BROWSER=chrome npm run test
BROWSER=msedge npm run test
```

### Windows
```bash
set BROWSER=firefox
npm run test
```

## ⚙️ Ortam Değişkenleri

| Değişken | Açıklama | Örnek |
|----------|----------|-------|
| `BROWSER` | Hangi browserda çalışacağı | `chromium`, `firefox`, `webkit`, `chrome`, `msedge` |
| `HEADLESS` | Browser görünür açılsın mı | `false` (görünür), `true` (arka planda) |
| `VIEWPORT` | Pencere boyutu | `null` (maksimize), `1920` (custom) |
| `VIEWPORT_WIDTH` | Genişlik (px) | `1920` |
| `VIEWPORT_HEIGHT` | Yükseklik (px) | `1080` |
| `BASE_URL` | Test edilecek website | `https://example.com` |
| `BASE_API_URL` | API endpoint | `https://api.example.com` |
| `PWVIDEO` | Video kayıt etme | `1` (video kaydeder) |
| `PWDEBUG` | Debug modu | `1` (step by step çalıştırır) |
| `BROWSER_SLOW_MO` | Her adım arasındaki gecikme (ms) | `500` |

## 🚀 Test Çalıştırma

### Tüm testleri çalıştırma
```bash
npm run test
```

### Belirli bir feature çalıştırma
```bash
npm run test features/playwright.feature
```

### Belirli tag'li testleri çalıştırma
```bash
npm run cucumber -- --tags @foo
```

### Yalnızca `@only` tag'li testleri çalıştırma
```bash
npm run only
```

### Testleri paralel çalıştırma
```bash
npm run test:parallel
```

### Browser Açık Tutarak Çalıştırma
```bash
HEADLESS=false npm run test
```
- Browser görünür açılır
- İşlemleri izleyebilirsiniz

### Browser Maksimize Olarak Çalıştırma
```bash
HEADLESS=false VIEWPORT=null npm run test
```
- Browser maksimum boyutla açılır
- Full screen görüntü elde edersiniz

### Yavaş Çalıştırma (Her Adımı Takip Etmek İçin)
```bash
HEADLESS=false BROWSER_SLOW_MO=1000 npm run test
```
- Browser açık
- Her adım 1 saniye bekler
- Adım adım izleyebilirsiniz

### Maksimize + Yavaş + Firefox
```bash
HEADLESS=false VIEWPORT=null BROWSER_SLOW_MO=1000 BROWSER=firefox npm run test
```
- Firefox'ta maksimize
- Her adım 1 saniye bekleme
- Detaylı gözlem yapabilirsiniz

## 🐛 Debug Etme

### Headful Modda (Browser Görünür)
```bash
npm run debug
```
- Browser açık görünür
- İşlemleri izleyebilirsiniz
- Adım adım çalışır

### Video Kaydı ile
```bash
npm run video
```
- Video kaydedilir
- `screenshots/` klasörüne kaydedilir

### VS Code'da Debug Etme
1. Feature dosyasını aç
2. VS Code debugger'dan debug mode seç
3. Kodda breakpoint ekle
4. Test çalıştır

### Adımda Duraklamak
Feature dosyasına aşağıdaki adımı ekle:
```gherkin
Then debug
```

## 🤖 Playwright Agent CLI Entegrasyonu

Playwright Agent CLI, bu projedeki Cucumber testlerinin yerine geçmez. Onu tarayıcı akışlarını hızlıca keşfetmek, bir kullanıcı yolunu agent ile denemek ve etkileşimleri doğrulamak için ayrı bir araç olarak kullanırsın.

### Gereksinimler
- Playwright Agent CLI için Node.js 20 veya daha yeni bir sürüm gerekir.
- Proje testleri yine mevcut `npm run test` / `npm run debug` akışıyla çalışır.

### Kurulum
```bash
npm install -g @playwright/cli@latest
playwright-cli install --skills
```

### Hızlı kullanım
```bash
playwright-cli open https://hedef-site.com --headed
```

### Bu projede ne için kullanılır?
- Yeni bir akışı hızlıca keşfetmek
- Bir sayfadaki elementleri agent ile etkileşimli test etmek
- Cucumber step’lerini yazmadan önce davranışı doğrulamak

### Not
İstersen aynı oturumu ayırmak için ortam değişkeni kullanabilirsin:
```bash
PLAYWRIGHT_CLI_SESSION=cucumber-playwright playwright-cli open https://hedef-site.com
```

## 📊 Raporlar

### HTML Rapor (Varsayılan)
```bash
npm run report
```
- Son test çalıştırmasının raporu açılır

### Allure Rapor
```bash
USE_ALLURE=1 npm run test
npm run allure
```
- Daha detaylı ve güzel rapor

## 🔍 Diğer Komutlar

| Komut | Açıklama |
|-------|----------|
| `npm run build` | TypeScript, linting ve gherkin hataları kontrol et |
| `npm run lint` | ESLint ile kod kalitesini kontrol et |
| `npm run format` | Prettier ile kodu formatla |
| `npm run steps-usage` | Tüm adımların kullanımını göster |
| `npm run snippets` | Eksik adımlar için snippet oluştur |

## 🏷️ Test Etiketleri (Tags)

### Özel Etiketler
- `@ignore` - Test'i atla
- `@debug` - Debug modunda çalıştır
- `@only` - Sadece bu testi çalıştır
- `@foo` - Özel etiket

Feature dosyasında:
```gherkin
@foo @ignore
Scenario: Bu test atlanır
  Given adım 1
  When adım 2
```

## 📝 Page Yapısı (Gherkin)

Test senaryoları `.feature` dosyalarında yazılır:

```gherkin
Feature: Tema değiştirme
  Kullanıcı website'in temasını değiştirebilir

  @foo
  Scenario: Açık tema'ya geç
    Given Go to the playwright website
    When Change theme to "light" mode
    Then We see "light" mode
```

### Feature Yapısı
- **Feature**: Başlık
- **Scenario**: Tek bir test senaryosu
- **Given**: Başlangıç durumu (setup)
- **When**: Yapılan eylem
- **Then**: Beklenen sonuç

---

# 🇬🇧 ENGLISH

## 📁 Project Structure

```
cucumber-playwright/
├── src/
│   ├── steps/           # Test steps
│   │   ├── general.steps.ts      # General steps
│   │   ├── playwright.steps.ts   # Playwright-specific steps
│   │   └── api.steps.ts          # API test steps
│   ├── support/         # Support files
│   │   ├── common-hooks.ts       # Before/after test hooks
│   │   ├── config.ts             # Project configuration
│   │   ├── custom-world.ts       # Test context and shared data
│   └── utils/           # Utility functions
│       └── compareImages.ts      # Image comparison
├── features/            # Test scenarios (.feature files)
├── reports/             # Test reports
├── package.json         # Dependencies
└── cucumber.js          # Cucumber configuration
```

## 📄 File Descriptions

### `src/steps/`
- **general.steps.ts**: General test steps like page navigation, waits
- **playwright.steps.ts**: Custom steps like theme switching, image comparisons
- **api.steps.ts**: API calls and data fetching steps

### `src/support/`
- **common-hooks.ts**: Code executed before/after each test
  - Browser initialization
  - Test context creation
  - Screenshot capture
  - Trace recording
  
- **config.ts**: Project settings
  - Browser selection
  - Base URL
  - API endpoint
  - Browser options (resolution, headless, etc.)
  
- **custom-world.ts**: Shared data during tests
  - Page object
  - Browser context
  - API service
  - User information

### `src/utils/`
- **compareImages.ts**: Image comparison and validation functions

### `features/`
- Test scenarios written in Gherkin format (.feature files)

## ⚙️ Installation & Setup

### Requirements
- **Node.js**: v14 or newer
- **npm**: v6 or newer
- **Git**: For version control

### 1️⃣ Clone Repository
```bash
git clone https://github.com/erdncyz/cucumber-playwright.git
cd cucumber-playwright
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Install Playwright Browsers
```bash
npx playwright install
```

### 4️⃣ Run Tests
```bash
npm run test
```

✅ Tests should start successfully!

---

## 🌐 Browser Selection

By default **Chromium** is used. To change it:

### Mac/Linux
```bash
BROWSER=firefox npm run test
BROWSER=webkit npm run test
BROWSER=chrome npm run test
BROWSER=msedge npm run test
```

### Windows
```bash
set BROWSER=firefox
npm run test
```

## ⚙️ Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `BROWSER` | Which browser to use | `chromium`, `firefox`, `webkit`, `chrome`, `msedge` |
| `HEADLESS` | Browser visible or headless | `false` (visible), `true` (background) |
| `VIEWPORT` | Window size | `null` (maximize), `1920` (custom) |
| `VIEWPORT_WIDTH` | Width (px) | `1920` |
| `VIEWPORT_HEIGHT` | Height (px) | `1080` |
| `BASE_URL` | Website to test | `https://example.com` |
| `BASE_API_URL` | API endpoint | `https://api.example.com` |
| `PWVIDEO` | Record video | `1` (records video) |
| `PWDEBUG` | Debug mode | `1` (step by step execution) |
| `BROWSER_SLOW_MO` | Delay between steps (ms) | `500` |

## 🚀 Running Tests

### Run all tests
```bash
npm run test
```

### Run specific feature
```bash
npm run test features/playwright.feature
```

### Run tests with specific tag
```bash
npm run cucumber -- --tags @foo
```

### Run tests in parallel
```bash
npm run test:parallel
```

### Run Tests with Browser Visible
```bash
HEADLESS=false npm run test
```
- Browser opens visibly
- You can watch interactions

### Run Tests with Browser Maximized
```bash
HEADLESS=false VIEWPORT=null npm run test
```
- Browser opens at maximum size
- Full screen view

### Run Tests in Slow Motion (Step-by-Step)
```bash
HEADLESS=false BROWSER_SLOW_MO=1000 npm run test
```
- Browser visible
- Each step waits 1 second
- Easy to follow step-by-step

### Run Tests Maximized + Slow + Firefox
```bash
HEADLESS=false VIEWPORT=null BROWSER_SLOW_MO=1000 BROWSER=firefox npm run test
```
- Firefox maximized
- Each step waits 1 second
- Detailed observation

## 🐛 Debugging

### Headful Mode (Browser Visible)
```bash
npm run debug
```
- Browser appears on screen
- You can watch all interactions
- Runs step by step

### With Video Recording
```bash
npm run video
```
- Records video
- Saved in `screenshots/` folder

### Debug in VS Code
1. Open feature file
2. Select debug mode from VS Code debugger
3. Set breakpoints in code
4. Run test

### Pause at Step
Add this step in your feature file:
```gherkin
Then debug
```

## 🤖 Playwright Agent CLI Integration

Playwright Agent CLI does not replace the Cucumber test flow in this repo. Use it as a separate tool to quickly explore browser flows, try a user journey with an agent, and validate interactions.

### Requirements
- Playwright Agent CLI requires Node.js 20 or newer.
- Project tests still run through the existing `npm run test` / `npm run debug` flow.

### Install
```bash
npm install -g @playwright/cli@latest
playwright-cli install --skills
```

### Quick start
```bash
playwright-cli open https://your-site.com --headed
```

### What to use it for in this project
- Quickly exploring a new flow
- Interacting with page elements through an agent
- Validating behavior before writing Cucumber steps

### Optional session isolation
```bash
PLAYWRIGHT_CLI_SESSION=cucumber-playwright playwright-cli open https://your-site.com
```

## 📊 Reports

### HTML Report (Default)
```bash
npm run report
```
- Opens report of last test run

### Allure Report
```bash
USE_ALLURE=1 npm run test
npm run allure
```
- More detailed and beautiful report

## 🔍 Other Commands

| Command | Description |
|---------|-------------|
| `npm run build` | Check TypeScript, linting and gherkin errors |
| `npm run lint` | Check code quality with ESLint |
| `npm run format` | Format code with Prettier |
| `npm run steps-usage` | Show all steps usage |
| `npm run snippets` | Generate snippets for missing steps |

## 🏷️ Test Tags

### Special Tags
- `@ignore` - Skip test
- `@debug` - Run in debug mode
- `@only` - Run only this test
- `@foo` - Custom tag

In feature file:
```gherkin
@foo @ignore
Scenario: This test will be skipped
  Given step 1
  When step 2
```

## 📝 Page Structure (Gherkin)

Test scenarios are written in `.feature` files:

```gherkin
Feature: Theme switching
  Users can change the website theme

  @foo
  Scenario: Switch to light theme
    Given Go to the playwright website
    When Change theme to "light" mode
    Then We see "light" mode
```

### Feature Structure
- **Feature**: Title/description
- **Scenario**: Single test case
- **Given**: Initial state (setup)
- **When**: Action to perform
- **Then**: Expected result

---

## 📞 Support

For issues and questions, please open an issue on GitHub.
