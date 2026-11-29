import { test, expect } from '@playwright/test';

const VIEWPORTS = [
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1366x768', width: 1366, height: 768 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '390x844', width: 390, height: 844 },
];

test.describe('Gowthaman Cinematic Portfolio (Scroll Mode)', () => {
  for (const vp of VIEWPORTS) {
    test(`renders without overflow or console errors at ${vp.name}`, async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });
      page.on('pageerror', (err) => errors.push(err.message));

      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(400);

      // Ensure floating playback popup is removed
      await expect(page.getByRole('region', { name: 'Cinematic playback controls' })).toHaveCount(0);

      // Check no horizontal overflow
      const overflow = await page.evaluate(() => {
        const scroller = document.getElementById('scroll-container');
        return scroller
          ? scroller.scrollWidth > scroller.clientWidth
          : document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(overflow).toBe(false);

      // Scroll to end of cinematic stage (+=1400%) to verify FinalScene
      await page.evaluate(() => {
        const scroller = document.getElementById('scroll-container');
        scroller?.scrollTo(0, window.innerHeight * 14);
      });
      await page.waitForTimeout(1400);

      await expect(page.getByText('Building ideas into digital reality.')).toBeVisible();
      await expect(page.getByRole('button', { name: 'Explore portfolio' })).toBeVisible();

      if (vp.name === '1440x900' || vp.name === '390x844') {
        await page.screenshot({
          path: `tests/screenshots/final-${vp.name}.png`,
        });
      }

      // Verify all required portfolio sections and content
      await expect(page.locator('#about')).toContainText('Creare Mind');
      await expect(page.locator('#about')).toContainText('Cybersecurity');
      await expect(page.locator('#services')).toContainText('Website Development');
      await expect(page.locator('#services')).toContainText('AI Chatbot Development');
      await expect(page.locator('#stack')).toContainText('23 TECHNOLOGIES');
      await expect(page.locator('#process')).toContainText('Maintenance');
      await expect(page.locator('#creare-mind')).toContainText('Digital ideas. Real solutions.');

      // Verify contact links and absence of GitHub / 5 YEARS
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

  test('captures mobile identity portrait alignment at 390x844', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);

    // Scroll to Scene 04 (Identity)
    await page.evaluate(() => {
      const scroller = document.getElementById('scroll-container');
      scroller?.scrollTo(0, Math.round(window.innerHeight * 14 * 0.21));
    });
    await page.waitForTimeout(1400);

    await page.screenshot({ path: 'tests/screenshots/mobile-identity-390x844.png' });
  });
});

