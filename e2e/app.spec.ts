import { expect, test } from '@playwright/test';

test('exibe o hero e as seções principais', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#hero-title')).toContainText('Solução que conecta processos');
  for (const id of ['quem-somos', 'solucao', 'filas', 'aso', 'agendamento', 'clientes', 'contato']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});
