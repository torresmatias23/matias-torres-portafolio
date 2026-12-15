import { existsSync } from 'node:fs';
import { expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Projects from '../../src/components/sections/Projects';
import { projects } from '../../src/data/projects';

test('las fichas solo referencian recursos existentes sin duplicar capturas', () => {
  for (const project of projects) {
    const { screenshots, screenshotLabels, video, solutionGallery } = project;
    expect(screenshots.length).toBeGreaterThan(0);
    expect(new Set(screenshots).size).toBe(screenshots.length);
    if (screenshotLabels) expect(screenshotLabels).toHaveLength(screenshots.length);
    if (solutionGallery) expect(solutionGallery.map(({ src }) => src)).toEqual(screenshots);
    for (const path of [...screenshots, ...(video ? [video.src, video.poster] : [])]) {
      expect(existsSync('public' + path), path).toBe(true);
    }
  }
});

test('las tarjetas muestran solo acciones disponibles y evidencia bajo demanda', async () => {
  vi.stubGlobal('matchMedia', () => ({
    matches: true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  const user = userEvent.setup();
  render(<Projects />);
  expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(
    projects.map((p) => p.name),
  );
  expect(screen.queryByText(/demo próximamente|repositorio privado/i)).toBeNull();
  expect(screen.getAllByRole('button', { name: /Ver presentación/ })).toHaveLength(1);
  expect(screen.getByRole('link', { name: /Ver demo de BYV/ }).getAttribute('href')).toBe(
    'https://byv-storeee.vercel.app',
  );
  expect(screen.getByRole('link', { name: /Ver repositorio de CitaJusta/ }).getAttribute('href')).toBe(
    'https://github.com/torresmatias23/CitaJusta',
  );
  const disclosure = screen.getByText('de CitaJusta', { selector: 'summary span' });
  const panel = disclosure.closest('details');
  expect(panel?.open).toBe(false);
  await user.click(disclosure);
  expect(panel?.open).toBe(true);
  const evidence = screen.getByRole('link', { name: /Ver prueba de concurrencia/ });
  expect(evidence.getAttribute('href')).toMatch(/appointments\.e2e\.test\.mjs#L219$/);
  expect(evidence.getAttribute('rel')).toContain('noopener');
  await user.click(disclosure);
  expect(panel?.open).toBe(false);
});
