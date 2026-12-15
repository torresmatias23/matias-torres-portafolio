import { readFileSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import Header from '../../src/components/layout/Header';
import CVSection from '../../src/components/sections/CVSection';
import Hero from '../../src/components/sections/Hero';

test('ambas descargas apuntan al mismo PDF local', () => {
  render(
    <>
      <Hero />
      <CVSection />
    </>,
  );
  const links = screen.getAllByRole('link', { name: /Descargar CV/ });
  expect(links).toHaveLength(2);
  const path = '/cv/Matias_Torres_CV.pdf';
  for (const link of links) {
    expect(new URL((link as HTMLAnchorElement).href).pathname).toBe(path);
    expect(link.getAttribute('download')).toBe('Matias_Torres_CV.pdf');
  }
  expect(links[0].getAttribute('href')).toBe(links[1].getAttribute('href'));
  expect(
    readFileSync('public' + path)
      .subarray(0, 5)
      .toString(),
  ).toBe('%PDF-');
});

test('Escape cierra el menú compacto desde un enlace y restaura el foco', async () => {
  const user = userEvent.setup();
  render(<Header />);
  const toggle = screen.getByRole('button', { name: 'Abrir menú' });
  await user.click(toggle);
  expect(toggle.getAttribute('aria-expanded')).toBe('true');
  await user.tab();
  expect(document.activeElement?.getAttribute('href')).toBe('#inicio');
  await user.keyboard('{Escape}');
  expect(document.activeElement).toBe(toggle);
  expect(toggle.getAttribute('aria-expanded')).toBe('false');
});
