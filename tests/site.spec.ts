import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const paginas = ['/', '/projetos/ete-conectada', '/projetos/estantegil', '/projetos/intergil', '/404'];
const politica: string = JSON.parse(readFileSync('vercel.json', 'utf8'))
  .headers[0].headers.find((h: { key: string }) => h.key === 'Content-Security-Policy').value;

// Aplica nas páginas locais a mesma política de segurança que a Vercel envia.
test.beforeEach(async ({ page }) => {
  await page.route('**/*', async (rota) => {
    const resposta = await rota.fetch();
    await rota.fulfill({
      response: resposta,
      headers: { ...resposta.headers(), 'content-security-policy': politica },
    });
  });
});

for (const endereco of paginas) {
  test(`${endereco} abre sem erro, sem sobra lateral e acessível`, async ({ page }) => {
    const erros: string[] = [];
    page.on('console', (m) => m.type() === 'error' && !endereco.includes('404') && erros.push(m.text()));
    page.on('pageerror', (e) => erros.push(e.message));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(endereco);

    await expect(page.locator('h1')).toHaveCount(1);
    const sobra = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(sobra).toBe(0);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
    expect(erros).toEqual([]);
  });
}

test('os links do próprio site levam a algum lugar', async ({ page, request }) => {
  const vistos = new Set<string>();
  for (const endereco of paginas) {
    await page.goto(endereco);
    const links = await page.locator('a[href]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
    for (const link of links.filter((l) => l.startsWith('http://localhost'))) vistos.add(link);
  }
  for (const link of vistos) {
    const { pathname, hash } = new URL(link);
    const resposta = await request.get(pathname);
    expect(resposta.status(), link).toBe(200);
    if (hash) expect(await resposta.text(), link).toContain(`id="${hash.slice(1)}"`);
  }
});

test('o gráfico destaca o ramo escolhido pelo teclado', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Tudo').focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(page.getByLabel('Projetos', { exact: true })).toBeChecked();
  const cor = (ramo: string) =>
    page
      .locator(`.trajetoria li[data-ramo="${ramo}"] .ponto`)
      .last()
      .evaluate((el) => getComputedStyle(el).borderTopColor);
  await expect.poll(() => cor('projetos')).toBe('rgb(217, 224, 124)');
  await expect.poll(() => cor('bolsas')).toBe('rgb(52, 80, 74)');
});

test('a demonstração troca de tela pelo teclado no computador', async ({ page }, info) => {
  await page.goto('/projetos/estantegil');
  const telas = page.locator('.passo img');
  await expect(telas).toHaveCount(5);
  if (info.project.name === 'celular') {
    for (const tela of await telas.all()) await expect(tela).toBeVisible();
    return;
  }
  await expect(telas.nth(0)).toBeVisible();
  await expect(telas.nth(1)).toBeHidden();
  await page.locator('#passo-0').focus();
  await page.keyboard.press('ArrowDown');
  await expect(telas.nth(1)).toBeVisible();
  await expect(telas.nth(0)).toBeHidden();
});
