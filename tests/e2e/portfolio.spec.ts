import { test as base, expect, type Page } from '@playwright/test';

const test = base.extend<{ portfolio: Page }>({
  portfolio: async ({ page, baseURL }, runTest) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
    });
    await page.route('**/*', (route) => {
      const url = new URL(route.request().url());
      return url.origin === baseURL ? route.continue() : route.abort();
    });
    await runTest(page);
    expect(errors).toEqual([]);
  },
});

async function checkWidth(page: Page) {
  const overflow = await page.evaluate(() => {
    const root = document.documentElement;
    const issues = Array.from(
      document.querySelectorAll<HTMLElement>(
        'header, main > section, footer, #proyectos .glass-card, details[open] dd, dialog[open], [role="dialog"] > div',
      ),
    )
      .filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.left < -1 || rect.right > innerWidth + 1 || el.scrollWidth > el.clientWidth + 1;
      })
      .map((el) => el.id || el.tagName);
    if (root.scrollWidth > root.clientWidth) issues.push('document');
    return issues;
  });
  expect(overflow).toEqual([]);
}

test('navegación principal y menú responsive', async ({ portfolio: page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Matías Torres' })).toBeVisible();
  await checkWidth(page);
  const compact = page.viewportSize()!.width < 1280;
  const toggle = page.getByRole('button', { name: 'Abrir menú' });
  if (compact) {
    await toggle.click();
    await page.keyboard.press('Escape');
    await expect(toggle).toBeFocused();
  }
  for (const id of [
    'inicio',
    'sobre-mi',
    'experiencia',
    'formacion-tecnica',
    'proyectos',
    'tecnologias',
    'cv',
    'contacto',
  ]) {
    if (compact) await toggle.click();
    const menu = page.locator(compact ? '#menu-mobile' : 'header nav');
    await menu
      .locator('a[href="#' + id + '"]')
      .last()
      .click();
    await expect(page).toHaveURL(new RegExp('#' + id + '$'));
    await expect(page.locator('#' + id)).toBeInViewport();
    await expect(page.locator('#menu-mobile')).toHaveCount(0);
    await checkWidth(page);
  }
});

test('cinco proyectos y detalles técnicos accesibles por teclado', async ({ portfolio: page }) => {
  await page.goto('/#proyectos');
  const cards = page.locator('#proyectos .glass-card');
  await expect(cards.locator('h3')).toHaveText([
    /EnergyACS \/ IMPOFUSION/,
    'CitaJusta',
    'BYV.STOREEE',
    'MiCloset',
    'Caprichos de Luna',
  ]);
  await expect(cards.locator('details[open]')).toHaveCount(0);
  for (const card of await cards.all()) {
    const summary = card.locator('summary');
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(card.locator('dl')).toBeVisible();
    await expect(summary).toBeFocused();
    await checkWidth(page);
    await page.keyboard.press('Space');
    await expect(card.locator('dl')).toBeHidden();
  }
});

test('galería por categoría y lightboxes de los cuatro carruseles', async ({ portfolio: page }) => {
  await page.goto('/#proyectos');
  const dialog = page.getByRole('dialog');
  const opener = page.getByRole('button', { name: /Explorar soluciones de/ });
  await opener.click();
  for (const name of ['IMPUS FUSION', 'Portal de Créditos', 'CRM Comercial', 'E-IMPUS y privacidad']) {
    const category = dialog.getByRole('button', { name, exact: true });
    await category.click();
    await expect(category).toHaveAttribute('aria-pressed', 'true');
    await expect
      .poll(() => dialog.locator('figure img').evaluate((img) => (img as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
    await checkWidth(page);
  }
  await page.keyboard.press('Escape');
  await expect(opener).toBeFocused();
  const carousels = page.getByRole('region', { name: /Carrusel de capturas/ });
  await expect(carousels).toHaveCount(4);
  for (const carousel of await carousels.all()) {
    const next = carousel.getByRole('button', { name: /Ver captura siguiente/ });
    await next.click();
    const preview = carousel.getByRole('button', { name: /Haz clic para ampliar\. Ver captura 2 de/ });
    await expect
      .poll(() => preview.locator('img').evaluate((img) => (img as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
    const original = await preview.locator('img').getAttribute('src');
    const thirdPreview = carousel.getByRole('button', {
      name: /Haz clic para ampliar\. Ver captura 3 de/,
      includeHidden: true,
    });
    const following = await thirdPreview.locator('img').getAttribute('src');
    expect(original).toBeTruthy();
    expect(following).toBeTruthy();
    await preview.click();
    await expect(dialog).toBeVisible();
    const enlarged = dialog.getByRole('img');
    await expect(enlarged).toHaveAttribute('src', original!);
    await expect(dialog.getByRole('button', { name: 'Cerrar imagen ampliada' })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(enlarged).not.toHaveAttribute('src', original!);
    await expect(enlarged).toHaveAttribute('src', following!);
    await page.keyboard.press('ArrowLeft');
    await expect(enlarged).toHaveAttribute('src', original!);
    await checkWidth(page);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(preview).toBeFocused();
  }
});

test('CitaJusta carga el MP4 solo al reproducir y lo libera al cerrar', async ({ portfolio: page }) => {
  const media: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).pathname.endsWith('.mp4')) media.push(request.url());
  });
  await page.goto('/');
  const player = page.locator('video');
  await expect(player).toHaveCount(0);
  const opener = page.getByRole('button', { name: 'Ver presentación de CitaJusta' });
  await opener.click();
  const close = page.getByRole('button', { name: 'Cerrar presentación' });
  await expect(close).toBeFocused();
  await expect(player).toHaveAttribute('preload', 'none');
  await expect(player).toHaveAttribute('poster', '/videos/citajusta-portada.webp');
  await checkWidth(page);
  const video = await player.evaluateHandle((el) => el as HTMLVideoElement);
  expect(await video.evaluate((el) => el.paused && el.controls && !el.autoplay && !el.loop)).toBe(true);
  expect(media).toEqual([]);
  await video.evaluate((el) => el.play());
  await expect.poll(() => video.evaluate((el) => el.currentTime)).toBeGreaterThan(0);
  expect(media.length).toBeGreaterThan(0);
  await page.keyboard.press('Escape');
  await expect(player).toHaveCount(0);
  await expect(opener).toBeFocused();
  expect(await video.evaluate((el) => el.paused && !el.isConnected && !el.hasAttribute('src'))).toBe(
    true,
  );
  await opener.click();
  await close.click();
  await expect(opener).toBeFocused();
});

test('descarga del CV desde la compilación local', async ({ portfolio: page }) => {
  await page.goto('/#cv');
  const link = page.locator('#cv a[download]');
  const response = await page.request.get(await link.evaluate((a) => (a as HTMLAnchorElement).href));
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toContain('application/pdf');
  const download = page.waitForEvent('download');
  await link.click();
  const pdf = await download;
  expect(pdf.suggestedFilename()).toBe('Matias_Torres_CV.pdf');
  expect(await pdf.failure()).toBeNull();
});
