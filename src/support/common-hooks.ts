import { ICustomWorld } from './custom-world';
import { config } from './config';
import { Before, After, BeforeAll, AfterAll, Status, setDefaultTimeout } from '@cucumber/cucumber';
import {
  chromium,
  firefox,
  webkit,
  request,
  Browser,
  ConsoleMessage
} from '@playwright/test';
import { ensureDir } from 'fs-extra';

// TR: Sabitler | EN: Constants
const TRACES_DIR = 'traces';
const SCREENSHOTS_DIR = 'screenshots';
const VIEWPORT = { width: 1200, height: 800 };

// TR: Global browser örneği | EN: Global browser instance
let browser: Browser;

declare global {
  // eslint-disable-next-line no-var
  var browser: Browser;
}

// TR: Timeout ayarı: debug modunda sınırsız, normal modda 60 saniye | EN: Set timeout: infinite in debug mode, 60 seconds otherwise
setDefaultTimeout(process.env.PWDEBUG ? -1 : 60 * 1000);

// TR: Tüm testlerden önce browser'ı başlat | EN: Initialize browser before all tests
BeforeAll(async function () {
  switch (config.browser) {
    case 'firefox':
      browser = await firefox.launch(config.browserOptions);
      break;
    case 'webkit':
      browser = await webkit.launch(config.browserOptions);
      break;
    case 'msedge':
      browser = await chromium.launch({ ...config.browserOptions, channel: 'msedge' });
      break;
    case 'chrome':
      browser = await chromium.launch({ ...config.browserOptions, channel: 'chrome' });
      break;
    default:
      browser = await chromium.launch(config.browserOptions);
  }
  await ensureDir(TRACES_DIR);
});

// TR: @ignore tag'li testleri atla | EN: Skip tests tagged with @ignore
Before({ tags: '@ignore' }, function () {
  return 'skipped';
});

// TR: @debug tag'li testler için debug modunu etkinleştir | EN: Enable debug mode for tests tagged with @debug
Before({ tags: '@debug' }, function (this: ICustomWorld) {
  this.debug = true;
});

// TR: Her test öncesi context ve page'i hazırla | EN: Setup test context before each scenario
Before(async function (this: ICustomWorld, { pickle }) {
  this.startTime = new Date();
  this.testName = pickle.name.replace(/\W/g, '-');

  this.context = await browser.newContext({
    acceptDownloads: true,
    recordVideo: process.env.PWVIDEO ? { dir: SCREENSHOTS_DIR } : undefined,
    viewport: VIEWPORT
  });

  this.server = await request.newContext({
    baseURL: config.BASE_API_URL
  });

  // TR: Tracing'i başlat | EN: Start tracing
  await this.context.tracing.start({ screenshots: true, snapshots: true });

  this.page = await this.context.newPage();
  // TR: Browser console mesajlarını raporta ekle | EN: Attach browser console messages to report
  this.page.on('console', (msg: ConsoleMessage) => {
    if (msg.type() === 'log') {
      this.attach(msg.text());
    }
  });

  this.feature = pickle;
});

// TR: Her test sonrası temizlik yap | EN: Cleanup after each test
After(async function (this: ICustomWorld, { result }) {
  if (result) {
    this.attach(`Status: ${result?.status}. Duration: ${result.duration?.seconds}s`);

    // TR: Test başarısız ise screenshot ve trace kaydet | EN: On failure, save screenshot and trace
    if (result.status !== Status.PASSED) {
      const screenshot = await this.page?.screenshot();
      const timestamp = this.startTime?.toISOString().split('.')[0].replaceAll(':', '_');

      if (screenshot) {
        this.attach(screenshot, 'image/png');
      }

      await this.context?.tracing.stop({
        path: `${TRACES_DIR}/${this.testName}-${timestamp}-trace.zip`
      });
    }
  }

  await this.page?.close();
  await this.context?.close();
});

AfterAll(async function () {
  await browser.close();
});
