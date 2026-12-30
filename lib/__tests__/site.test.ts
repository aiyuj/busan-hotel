import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { APP_NAME, REGION, SITE } from '../site';
import { LIVE_ROOMS_URL } from '../liveRooms';
import { CITIES } from '../../scripts/collect/stays.mjs';

// 토스 검색은 이름 그대로 매칭된다: 콘솔 한글명 = layout title = 이 상수
describe('앱 이름·범위', () => {
  it('이름은 "부산 호텔 최저가"', () => { expect(APP_NAME).toBe('부산 호텔 최저가'); expect(REGION).toBe('부산'); });
  it('layout title·appName·수집 저장소가 이름과 맞다', () => {
    const layout = readFileSync('app/layout.tsx', 'utf8');
    expect(layout).toMatch(/title: \{ default: APP_NAME/);
    expect(readFileSync('apps-in-toss.config.ts', 'utf8')).toMatch(/appName: 'busan-hotel-deal'/);
    expect(LIVE_ROOMS_URL).toBe('https://raw.githubusercontent.com/aiyuj/busan-hotel/main/data/rooms.json');
    expect(SITE).toMatch(/^https:\/\//);
  });
  it('수집 지역은 전부 부산(첫 칩은 전체), 검색어는 호텔', () => {
    const c = CITIES as { id: string; name: string; kws?: string[] }[];
    expect(c[0]).toMatchObject({ id: 'all', name: '부산 전체' });
    expect(c.map((x) => x.name)).toEqual(['부산 전체', '해운대', '광안리', '서면', '남포·부산역', '기장·송정']);
    for (const x of c.slice(1)) for (const k of x.kws ?? []) expect(k).toMatch(/호텔$/);
  });
});
