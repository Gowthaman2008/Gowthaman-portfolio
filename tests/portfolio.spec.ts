import { test, expect } from '@playwright/test';

const VIEWPORTS = [
  { name: '360x800', width: 360, height: 800, isMobile: true },
  { name: '390x844', width: 390, height: 844, isMobile: true },
  { name: '412x915', width: 412, height: 915, isMobile: true },
  { name: '430x932', width: 430, height: 932, isMobile: true },
  { name: '768x1024', width: 768, height: 1024, isMobile: true },
  { name: '1366x768', width: 1366, height: 768, isMobile: false },
  { name: '1920x1080', width: 1920, height: 1080, isMobile: false },
];

test.describe('Gowthaman Cinematic Portfolio — Sticky Track & ScrollTrigger Suite', () => {
  for (const vp of VIEWPORTS) {
    test(`renders cleanly, advances at 25%/50%/75%/100%, and transitions to About at ${vp.name}`, async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });
      page.on('pageerror', (err) => errors.push(err.message));

      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(350);

      // 1. Ensure sticky stage fills full viewport height with zero white gap
      const stageRect = await page.evaluate(() => {
        const el = document.querySelector('.cinematic-stage');
        return el ? el.getBoundingClientRect() : null;
      });
      expect(stageRect).not.toBeNull();
      expect(stageRect!.height).toBeGreaterThanOrEqual(vp.height - 2);

      // 2. Ensure zero horizontal overflow inside internal scroller
      const overflow = await page.evaluate(() => {
        const scroller = document.getElementById('app-scroll-container');
        return scroller ? scroller.scrollWidth > scroller.clientWidth : true;
      });
      expect(overflow).toBe(false);

      // 3. Verify 0%, 25%, 50%, 75%, 100% scroll progress advances scenes, timestamp & stays sticky
      const distance = vp.height * 8;

      const initialTimecode = await page.locator('.cinematic-stage').innerText();
      expect(initialTimecode).toContain('00:00:00');

      await page.evaluate((y) => {
        document.getElementById('app-scroll-container')?.scrollTo(0, y);
      }, Math.round(distance * 0.25));
      await page.waitForTimeout(250);
      const rect25 = await page.evaluate(() =>
        document.querySelector('.cinematic-stage')?.getBoundingClientRect()
      );
      expect(Math.abs(rect25!.top)).toBeLessThanOrEqual(2);
      await expect(page.locator('.cinematic-stage')).not.toContainText('00:00:00');

      await page.evaluate((y) => {
        document.getElementById('app-scroll-container')?.scrollTo(0, y);
      }, Math.round(distance * 0.5));
      await page.waitForTimeout(250);
      const rect50 = await page.evaluate(() =>
        document.querySelector('.cinematic-stage')?.getBoundingClientRect()
      );
      expect(Math.abs(rect50!.top)).toBeLessThanOrEqual(2);

      await page.evaluate((y) => {
        document.getElementById('app-scroll-container')?.scrollTo(0, y);
      }, Math.round(distance * 0.75));
      await page.waitForTimeout(250);
      const rect75 = await page.evaluate(() =>
        document.querySelector('.cinematic-stage')?.getBoundingClientRect()
      );
      expect(Math.abs(rect75!.top)).toBeLessThanOrEqual(2);

      // 4. Scroll to 98% of track to verify FinalScene
      await page.evaluate((y) => {
        document.getElementById('app-scroll-container')?.scrollTo(0, y);
      }, Math.round(distance * 0.98));
      await page.waitForTimeout(350);

      await expect(page.getByText('Building ideas into digital reality.')).toBeVisible();
      await expect(page.getByRole('button', { name: 'Explore portfolio' })).toBeVisible();

      // 5. Reverse scroll test back to 0% restores 00:00:00 and forward to 98%
      await page.evaluate(() => {
        document.getElementById('app-scroll-container')?.scrollTo(0, 0);
      });
      await expect(page.locator('.cinematic-stage')).toContainText('00:00:00');
      await page.evaluate((y) => {
        document.getElementById('app-scroll-container')?.scrollTo(0, y);
      }, Math.round(distance * 0.98));
      await page.waitForTimeout(350);
      await expect(page.getByText('Building ideas into digital reality.')).toBeVisible();

      // 6. Transition into About section
      await page.locator('#about').scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      await expect(page.locator('#about')).toContainText('Creare Mind');
      await expect(page.locator('#about')).toContainText('Cybersecurity');
      await expect(page.locator('#services')).toContainText('Website Development');
      await expect(page.locator('#stack')).toContainText('23 TECHNOLOGIES');
      await expect(page.locator('#process')).toContainText('Maintenance');
      await expect(page.locator('#creare-mind')).toContainText('Digital ideas. Real solutions.');

      // 7. Verify contact links & absence of GitHub / 5 YEARS
      const bodyText = await page.locator('body').innerText();
      expect(bodyText).not.toContain('5 YEARS');
      expect(bodyText).not.toContain('YASIR');
      await expect(page.locator('a[href="mailto:gowthaman@crearemind.in"]').first()).toBeVisible();
      await expect(page.locator('a[href="https://www.linkedin.com/in/gowthaman-pr"]')).toBeVisible();
      await expect(page.locator('a[href="https://www.instagram.com/gowtham_.tgx"]')).toBeVisible();
      await expect(page.locator('a[href="https://www.crearemind.in"]').first()).toBeVisible();
      await expect(page.locator('a[href*="github.com"]')).toHaveCount(0);

      expect(errors).toEqual([]);
    });
  }

  test('verifies replay button and captures mobile scenes at 360x800', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(350);

    const distance = 800 * 8;
    const checkpoints = [
      { name: 'm-scene04-identity', ratio: 0.2 },
      { name: 'm-scene05-profession', ratio: 0.265 },
      { name: 'm-scene09-workflow', ratio: 0.74 },
      { name: 'm-scene11-final', ratio: 0.98 },
    ];

    for (const cp of checkpoints) {
      await page.evaluate((y) => {
        document.getElementById('app-scroll-container')?.scrollTo(0, y);
      }, Math.round(distance * cp.ratio));
      await page.waitForTimeout(300);
      await page.screenshot({ path: `tests/screenshots/${cp.name}.png` });
    }

    await page.getByRole('button', { name: 'Replay introduction' }).click();
    await expect
      .poll(
        async () =>
          page.evaluate(() => document.getElementById('app-scroll-container')?.scrollTop ?? 999),
        { timeout: 4000 }
      )
      .toBeLessThan(100);
  });
});
