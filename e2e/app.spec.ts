import { expect, test } from '@playwright/test';

test('exibe o hero e as seções principais', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#hero-title')).toContainText('Da senha ao último exame');
  for (const id of ['solucao', 'filas', 'resultados', 'aso', 'arquitetura', 'contato']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});
