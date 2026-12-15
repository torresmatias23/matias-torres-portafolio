import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { ProjectVideo } from '../../data/projects';

type ProjectVideoModalProps = {
  projectName: string;
  video: ProjectVideo;
  onClose: () => void;
};

export default function ProjectVideoModal({ projectName, video, onClose }: ProjectVideoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const playerRef = useRef<HTMLVideoElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const [failed, setFailed] = useState(false);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const player = playerRef.current;
    if (!dialog || !player) return;

    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    player.src = video.src;

    return () => {
      player.pause();
      player.removeAttribute('src');
      player.load();
      dialog.close();
      document.body.style.overflow = overflow;
    };
  }, [video.src]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="glass-border m-auto max-h-[94dvh] w-[95vw] max-w-[min(64rem,calc(170dvh-10rem))] overscroll-contain rounded-2xl bg-slate-950/95 p-0 text-white shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-md"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="p-3 sm:p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h2 id={titleId} className="text-lg font-semibold sm:text-xl">{projectName}</h2>
              <span className="text-sm tabular-nums text-cyan-100">{video.duration}</span>
            </div>
            <p id={descriptionId} className="mt-1 text-sm text-slate-300">{video.subtitle}</p>
          </div>
          <button
            type="button"
            aria-label="Cerrar presentación"
            className="min-h-11 shrink-0 rounded-lg border border-white/20 px-3 py-2 text-sm font-semibold transition-colors hover:bg-white/10"
            onClick={onClose}
          >
            Cerrar
          </button>
        </div>
        <video
          ref={playerRef}
          aria-label={`Presentación de ${projectName}`}
          controls
          playsInline
          preload="none"
          poster={video.poster}
          className="aspect-video w-full rounded-xl bg-black object-contain"
          onError={() => setFailed(true)}
        />
        {failed && (
          <p role="alert" className="mt-3 text-sm text-slate-300">
            No se pudo reproducir el video. <a className="text-cyan-100 underline" href={video.src}>Abrir el MP4</a>
          </p>
        )}
      </div>
    </dialog>
  );
}
