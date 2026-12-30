import { defineConfig } from '@apps-in-toss/web-framework/config';
// 이름 일치: lib/site.ts APP_NAME "부산 호텔 최저가" = layout title = 콘솔 한글명
export default defineConfig({ appName: 'busan-hotel-deal', permissions: [], navigationBar: { withBackButton: true, withHomeButton: true }, webBundleDir: 'out' });
