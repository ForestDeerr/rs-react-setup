import { expect, test, type Page } from '@playwright/test';

const characters = [
  {
    id: 1,
    name: 'Rick Sanchez',
    status: 'Alive',
    species: 'Human',
    gender: 'Male',
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  },
  {
    id: 2,
    name: 'Morty Smith',
    status: 'Alive',
    species: 'Human',
    gender: 'Male',
    image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  },
  {
    id: 3,
    name: 'Summer Smith',
    status: 'Alive',
    species: 'Human',
    gender: 'Female',
    image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
  },
  {
    id: 4,
    name: 'Beth Smith',
    status: 'Alive',
    species: 'Human',
    gender: 'Female',
    image: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
  },
];

async function mockCharactersApi(page: Page) {
  await page.route('**/api/character**', async (route) => {
    const url = new URL(route.request().url());
    const characterId = url.pathname.match(/\/character\/(\d+)$/u)?.[1];

    if (characterId) {
      const character = characters.find((item) => item.id === Number(characterId));

      await route.fulfill({
        status: character ? 200 : 404,
        contentType: 'application/json',
        body: JSON.stringify(character ?? { error: 'Character not found' }),
      });

      return;
    }

    const search = url.searchParams.get('name')?.toLowerCase() ?? '';
    const pageNumber = Number(url.searchParams.get('page') ?? 1);

    const filteredCharacters = characters.filter((character) =>
      character.name.toLowerCase().includes(search),
    );

    const results = search
      ? filteredCharacters
      : filteredCharacters.slice((pageNumber - 1) * 2, pageNumber * 2);

    const pages = search ? (results.length > 0 ? 1 : 0) : 2;

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        info: {
          count: filteredCharacters.length,
          pages,
          next: pageNumber < pages ? 'next' : null,
          prev: pageNumber > 1 ? 'previous' : null,
        },
        results,
      }),
    });
  });
}

test.beforeEach(async ({ page }) => {
  await mockCharactersApi(page);
});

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
  await page.getByRole('button', { name: 'Apply' }).click();

  await expect(page).toHaveURL(/search=Rick/u);
  await expect(page).toHaveURL(/page=1/u);
  await expect(page.getByRole('link', { name: /rick sanchez/iu })).toBeVisible();
});

test('unknown routes display the 404 page', async ({ page }) => {
  await page.goto('/unknown-route');

  await expect(page.getByRole('heading', { name: /404|not found/iu })).toBeVisible();
  await expect(page.getByRole('link', { name: /back to characters/iu })).toBeVisible();
});
