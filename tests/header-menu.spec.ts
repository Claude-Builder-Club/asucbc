import { test, expect } from '@playwright/test';

test.describe('Header menus on desktop', () => {
  test.skip(({ isMobile }) => !!isMobile, 'Phones use the menu button');

  test.beforeEach(async ({ page }) => {
    await page.goto('/faq');
  });

  test('Events opens on hover, stays open on click and closes when the mouse leaves', async ({ page }) => {
    const events = page.getByRole('button', { name: 'Events', exact: true });
    const archive = page.locator('#nav-events').getByRole('link', { name: /^Archive/ });
    await events.hover();
    await expect(archive).toBeVisible();
    await events.click();
    await expect(archive).toBeVisible();
    await page.mouse.move(200, 500);
    await expect(archive).toHaveCount(0);
  });

  test('Club works with the keyboard', async ({ page }) => {
    const club = page.getByRole('button', { name: 'Club', exact: true });
    await club.focus();
    await page.keyboard.press('Enter');
    await expect(club).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    await expect(page.locator('#nav-club').getByRole('link', { name: /^About/ })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(club).toHaveAttribute('aria-expanded', 'false');
    await expect(club).toBeFocused();
  });

  test('choosing a page opens it and closes the menu', async ({ page }) => {
    await page.getByRole('button', { name: 'Club', exact: true }).hover();
    await page.locator('#nav-club').getByRole('link', { name: /^Team/ }).click();
    await expect(page).toHaveURL(/\/team$/);
    await expect(page.locator('#nav-club')).toHaveCount(0);
  });
});

test('Phone menu lists every page under its group', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto('/faq');
  await page.getByRole('button', { name: 'Toggle mobile menu' }).click();
  const header = page.locator('header');
  for (const name of ['About', 'Team', 'Apply']) {
    await expect(header.getByRole('region', { name: 'Club' }).getByRole('link', { name })).toBeVisible();
  }
  for (const name of ['Hackathon', 'Archive']) {
    await expect(header.getByRole('region', { name: 'Events' }).getByRole('link', { name })).toBeVisible();
  }
});
