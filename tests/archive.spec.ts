import { test, expect } from '@playwright/test';

test.describe('Archive', () => {
  test('filters between hackathons and meetings', async ({ page }) => {
    await page.goto('/archive');
    const hackathons = page.getByRole('region', { name: 'Hackathons' });
    const meetings = page.getByRole('region', { name: 'Meetings' });
    await expect(hackathons).toBeVisible();
    await expect(meetings).toBeVisible();

    await page.getByRole('button', { name: 'Meetings', exact: true }).click();
    await expect(hackathons).toHaveCount(0);
    await expect(meetings).toBeVisible();
    await expect(page).toHaveURL(/\/archive\?show=meetings$/);
  });

  test('opens on the view named in the link', async ({ page }) => {
    await page.goto('/archive?show=hackathons');
    await expect(page.getByRole('button', { name: 'Hackathons', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('region', { name: 'Meetings' })).toHaveCount(0);
  });

  for (const id of ['hackathon-spring-2026', 'hackathon-fall-2025']) {
    test(`archive card for ${id} opens its page`, async ({ page }) => {
      await page.goto(`/archive#${id}`);
      await expect(page.locator(`#${id}`)).toBeInViewport();
      await page.locator(`#${id}`).click();
      await expect(page).toHaveURL(new RegExp(`/archive/${id}$`));
    });
  }

  test('home page meetings button opens the meetings view', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'See more', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Meetings', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('region', { name: 'Hackathons' })).toHaveCount(0);
  });

  const MOVED = [
    ['/hackathon1', '/archive/hackathon-fall-2025'],
    ['/hackathon2', '/archive/hackathon-spring-2026'],
    ['/hackathon1/signup', '/hackathon'],
    ['/hackathon2/signup', '/hackathon'],
  ];

  for (const [oldAddress, newAddress] of MOVED) {
    test(`${oldAddress} leads to ${newAddress}`, async ({ page }) => {
      const response = await page.goto(oldAddress);
      expect(response?.status()).toBe(200);
      expect(new URL(page.url()).pathname).toBe(newAddress);
    });
  }
});

test('Hackathon page sends people to Discord and Instagram', async ({ page }) => {
  await page.goto('/hackathon');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/coming soon/);
  const main = page.getByRole('main');
  await expect(main.getByRole('link', { name: /discord/i })).toHaveAttribute('href', 'https://discord.gg/PRh8F2XebB');
  await expect(main.getByRole('link', { name: /@cbc\.asu/ })).toHaveAttribute('href', 'https://www.instagram.com/cbc.asu/');
});

test('Officer portal is not linked and shows no tools to visitors', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('a[href*="portal"]')).toHaveCount(0);
  await page.keyboard.press(process.platform === 'darwin' ? 'Meta+k' : 'Control+k');
  await expect(page.locator('[cmdk-item]').first()).toBeVisible();
  await expect(page.locator('[cmdk-item]', { hasText: /portal|sign in/i })).toHaveCount(0);

  await page.goto('/portal');
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
  await expect(page.getByText('Plan the next hackathon')).toHaveCount(0);
});
