import { LaunchOptions } from '@playwright/test';

// ============================================================================
// TR: Browser Konfigürasyonu | EN: Browser Configuration
// ============================================================================

// TR: Browser örneğinin gecikme süresi (milisaniye cinsinden, debug için kullanışlı) | EN: Browser instance delay in milliseconds (useful for debugging)
const BROWSER_SLOW_MO = parseInt(process.env.BROWSER_SLOW_MO ?? '0', 10);

// TR: Headless modu (false = browser görünür açılır) | EN: Headless mode (false = browser opens visibly)
const HEADLESS = process.env.HEADLESS !== 'false';

// TR: Viewport boyutları (null = maksimize, 1920x1080 = default) | EN: Viewport dimensions (null = maximize, 1920x1080 = default)
const VIEWPORT = process.env.VIEWPORT === 'null'
  ? null
  : {
    width: parseInt(process.env.VIEWPORT_WIDTH ?? '1920', 10),
    height: parseInt(process.env.VIEWPORT_HEIGHT ?? '1080', 10)
  };

// TR: Media stream desteği için browser başlangıç parametreleri | EN: Browser launch arguments for media stream support
const browserOptions: LaunchOptions = {
  headless: HEADLESS,
  slowMo: BROWSER_SLOW_MO,
  args: [
    '--use-fake-ui-for-media-stream',
    '--use-fake-device-for-media-stream'
  ],
  firefoxUserPrefs: {
    'media.navigator.streams.fake': true,
    'media.navigator.permission.disabled': true
  }
};

// ============================================================================
// TR: Uygulama Konfigürasyonu | EN: Application Configuration
// ============================================================================

interface Config {
  browser: 'chromium' | 'firefox' | 'webkit' | 'msedge' | 'chrome';
  browserOptions: LaunchOptions;
  BASE_URL: string;
  IMG_THRESHOLD: { threshold: number };
  BASE_API_URL: string;
  VIEWPORT: { width: number; height: number } | null;
}

export const config: Config = {
  // TR: Browser türü seçimi (varsayılan: chromium) | EN: Browser type selection (default: chromium)
  browser: (process.env.BROWSER ?? 'chromium') as Config['browser'],

  // TR: Browser başlangıç konfigürasyonu | EN: Browser launch configuration
  browserOptions,

  // TR: Test edilecek ana uygulamanın URL'si | EN: Main application URL for testing
  BASE_URL: process.env.BASE_URL ?? 'https://playwright.dev',

  // TR: Görüntü karşılaştırma eşiği (0.4 = %40 farka izin ver) | EN: Image comparison threshold (0.4 = allows 40% difference)
  IMG_THRESHOLD: { threshold: 0.4 },

  // TR: API uç noktası temel URL'si | EN: API endpoint base URL
  BASE_API_URL: process.env.BASE_API_URL ?? 'https://catfact.ninja/',

  // TR: Browser penceresi boyutlandırması | EN: Browser window viewport sizing
  VIEWPORT
};
