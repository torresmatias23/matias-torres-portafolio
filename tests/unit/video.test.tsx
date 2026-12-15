import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import ProjectVideoModal from '../../src/components/ui/ProjectVideoModal';
import { projects } from '../../src/data/projects';

test('si falla la reproducción de CitaJusta, ofrece abrir el archivo original', () => {
  const project = projects.find(({ name }) => name === 'CitaJusta');
  if (!project?.video) throw new Error('Falta la presentación de CitaJusta');
  // jsdom no reproduce video. Playwright comprueba los controles y el diálogo reales.
  Object.assign(HTMLDialogElement.prototype, {
    showModal(this: HTMLDialogElement) {
      this.open = true;
    },
    close(this: HTMLDialogElement) {
      this.open = false;
    },
  });
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
  vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => {});
  const { unmount } = render(
    <ProjectVideoModal projectName={project.name} video={project.video} onClose={vi.fn()} />,
  );
  const player = screen.getByLabelText('Presentación de CitaJusta');
  expect(screen.queryByRole('alert')).toBeNull();
  fireEvent.error(player);
  expect(screen.getByRole('alert').textContent).toContain('No se pudo reproducir');
  expect(screen.getByRole('link', { name: 'Abrir el MP4' }).getAttribute('href')).toBe(
    project.video.src,
  );
  unmount();
});
