import { test, expect } from '@playwright/test';

test('pagination changes the current page', async ({ page }) => {
  await page.goto('/characters');
  await expect(page.getByRole('heading', { name: 'Characters' })).toBeVisible();

  await page.getByRole('button', { name: /next/iu }).click();

  await expect(page).toHaveURL(/page=2/u);
  await expect(page.getByRole('list')).toBeVisible();
});

test('character details can be opened and closed', async ({ page }) => {
  await page.goto('/characters');

  await page.getByRole('link', { name: /rick sanchez/iu }).click();

  await expect(page).toHaveURL(/\/characters\/\d+/u);
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

  await page.getByRole('link', { name: /back to characters/iu }).click();

  await expect(page).toHaveURL(/\/characters/u);
  await expect(page.getByRole('heading', { name: 'Characters' })).toBeVisible();
});

test('search filters characters and resets pagination', async ({ page }) => {
  await page.goto('/characters?page=2');

  const searchInput = page.getByRole('searchbox', {
    name: /search characters/iu,
  });

  await searchInput.fill('Rick');

  await expect(page).toHaveURL(/search=Rick/u);
  await expect(page).toHaveURL(/page=1/u);
  await expect(page.getByText('Rick Sanchez')).toBeVisible();
});

test('unknown routes display the 404 page', async ({ page }) => {
  await page.goto('/unknown-route');

  await expect(page.getByRole('heading', { name: /404|not found/iu })).toBeVisible();

  await expect(page.getByRole('link', { name: /back|characters|home/iu })).toBeVisible();
});
