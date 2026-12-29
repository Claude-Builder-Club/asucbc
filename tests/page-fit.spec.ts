import { test, expect, type Page } from '@playwright/test';

// Pages whose content should fit on the first screen of a laptop, above the footer
const ONE_SCREEN_PAGES = ['/about', '/industry', '/contact', '/apply', '/faq', '/hackathon'];

const ALL_PAGES = ['/', ...ONE_SCREEN_PAGES, '/team', '/sponsor', '/qr', '/redeem', '/archive', '/archive/hackathon-spring-2026', '/archive/hackathon-fall-2025'];

// Visible page area once the browser's own bars are taken off
const LAPTOP_SIZES = [
  { name: 'Windows laptop at 125% scaling', width: 1536, height: 730 },
  { name: 'MacBook Air', width: 1440, height: 789 },
  { name: 'desktop monitor', width: 1920, height: 945 },
  { name: 'small laptop window', width: 1024, height: 700 },
  { name: 'short laptop window', width: 1280, height: 700 },
];

// Links and contacts that no longer work
const RETIRED = [
  '1FAIpQLScP9LuFwiHEx806tv9zczjCIEzqO1Zjb-FjB4XWoa6BS1NNKQ',
  'forms.gle/5BfZiPir9qYSxXMD6',
  'instagram.com/asu.cbc',
  'mailto:shivenshekar01@gmail.com',
  '1414342988259262516/1414342989383340044',
];

async function openPage(page: Page, route: string) {
  await page.goto(route);
  await expect(page.locator('footer')).toBeAttached();
  await page.evaluate(() => document.fonts.ready);
}

test.describe('One-screen pages', () => {
  test.skip(({ isMobile }) => !!isMobile, 'Phones scroll');

  for (const size of LAPTOP_SIZES) {
    for (const route of ONE_SCREEN_PAGES) {
      test(`${route} fits on a ${size.name}`, async ({ page }) => {
        await page.setViewportSize({ width: size.width, height: size.height });
        await openPage(page, route);
        await expect
          .poll(() => page.locator('main').evaluate((main) => main.getBoundingClientRect().bottom - window.innerHeight))
          .toBeLessThanOrEqual(1);
      });
    }

    test(`Home shows the join card, calendar and scroll arrow without scrolling on a ${size.name}`, async ({ page }) => {
      await page.setViewportSize({ width: size.width, height: size.height });
      await openPage(page, '/');
      await expect(page.getByRole('button', { name: 'Join us', exact: true })).toBeInViewport({ ratio: 1 });
      await expect(page.getByText('Next meeting:')).toBeInViewport({ ratio: 1 });
      const scrollCue = page.getByRole('link', { name: 'Scroll for more' });
      await expect(scrollCue).toBeInViewport({ ratio: 1 });

      // Photos stay fully off screen until people scroll
      const firstPhoto = page.locator('article img').first();
      await expect(firstPhoto).not.toBeInViewport();
      await scrollCue.click();
      await expect(firstPhoto).toBeInViewport({ ratio: 0.9 });
    });
  }
});

test('Footer links to our pages and social accounts', async ({ page }) => {
  await openPage(page, '/');
  const footer = page.locator('footer');
  for (const name of ['About', 'Team', 'Industry', 'Contact', 'Apply', 'Sponsor', 'FAQ', 'Join Us', 'Discord', 'Instagram', 'LinkedIn', 'GitHub']) {
    await expect(footer.getByRole('link', { name, exact: true })).toBeVisible();
  }
  await expect(footer.getByRole('link', { name: 'Devs' })).toHaveCount(0);
});

test('Home "See the event" buttons open each hackathon page', async ({ page }) => {
  for (const [title, route] of [['Hackathon Spring ’26', '/archive/hackathon-spring-2026'], ['Hackathon Fall ’25', '/archive/hackathon-fall-2025']]) {
    await openPage(page, '/');
    await page.locator('article', { hasText: title }).getByRole('button', { name: 'See the event' }).click();
    await expect(page).toHaveURL(new RegExp(`${route}$`));
    await expect(page.getByRole('heading', { name: 'Error 404' })).toHaveCount(0);
  }
});

test('Home event photos load', async ({ page }) => {
  await openPage(page, '/');
  const photos = page.locator('article img');
  await expect(photos).toHaveCount(3);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  }
});

test.describe('Every page', () => {
  for (const route of ALL_PAGES) {
    test(`${route} has no sideways scroll on a small phone`, async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 660 });
      await openPage(page, route);
      const extraWidth = await page.evaluate(() => document.body.scrollWidth - window.innerWidth);
      expect(extraWidth).toBeLessThanOrEqual(0);
    });

    test(`${route} has no retired links`, async ({ page }) => {
      await openPage(page, route);
      const links = await page.locator('a[href]').evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href));
      const retiredLinks = links.filter((href) => RETIRED.some((old) => href.includes(old)));
      expect(retiredLinks).toEqual([]);
    });
  }
});
