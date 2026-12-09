"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

interface Props {
  src: string;
  titulo: string;
  descripcion?: string;
  transcripcion?: string;
  etiqueta?: string;
  className?: string;
}

function formatearTiempo(segundos: number) {
  if (!Number.isFinite(segundos)) return "0:00";
  const min = Math.floor(segundos / 60);
  const seg = Math.floor(segundos % 60);
  return `${min}:${seg.toString().padStart(2, "0")}`;
}

export function AudioPlayer({
  src,
  titulo,
  descripcion,
  transcripcion,
  etiqueta = "Paisaje sonoro de demostración",
  className = "",
}: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [tiempo, setTiempo] = useState(0);
  const [duracion, setDuracion] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setTiempo(audio.currentTime);
    const onLoaded = () => setDuracion(audio.duration || 0);
    const onEnded = () => setReproduciendo(false);
    const onPause = () => setReproduciendo(false);
    const onPlay = () => setReproduciendo(true);
    const onError = () => setError(true);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("error", onError);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("error", onError);
    };
  }, []);

  async function alternar() {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (audio.paused) await audio.play();
      else audio.pause();
    } catch {
      setError(true);
    }
  }

  function cambiarPosicion(valor: number) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = valor;
    setTiempo(valor);
  }

  return (
    <div className={`rounded-3xl border border-cream/15 bg-cream/5 p-5 ${className}`}>
      <div className="flex items-start gap-4">
        <button
          type="button"
          onClick={alternar}
          className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-sun text-ink shadow-card transition hover:scale-105 hover:bg-mango disabled:opacity-50"
          aria-label={reproduciendo ? `Pausar ${titulo}` : `Reproducir ${titulo}`}
          disabled={error}
        >
          <Icon name={reproduciendo ? "pause" : "play"} size={24} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-sun">
            {etiqueta}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold leading-tight text-cream">
            {titulo}
          </h3>
          {descripcion && (
            <p className="mt-1 text-sm leading-relaxed text-cream/65">{descripcion}</p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <audio ref={audioRef} src={src} preload="metadata" />
        <label htmlFor={`audio-${titulo.replace(/\s+/g, "-")}`} className="sr-only">
          Posición de reproducción de {titulo}
        </label>
        <input
          id={`audio-${titulo.replace(/\s+/g, "-")}`}
          type="range"
          min={0}
          max={duracion || 0}
          step={0.1}
          value={tiempo}
          onChange={(event) => cambiarPosicion(Number(event.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-cream/20 accent-sun"
          aria-valuetext={`${formatearTiempo(tiempo)} de ${formatearTiempo(duracion)}`}
        />
        <div className="mt-1.5 flex items-center justify-between text-[11px] font-medium tabular-nums text-cream/55">
          <span>{formatearTiempo(tiempo)}</span>
          <span>{error ? "Audio no disponible" : formatearTiempo(duracion)}</span>
        </div>
      </div>

      {transcripcion && (
        <details className="group mt-3 rounded-2xl border border-cream/10 bg-jungle/40 p-3">
          <summary className="cursor-pointer list-none text-xs font-bold uppercase tracking-wider text-cream/80 marker:content-none">
            <span className="inline-flex items-center gap-2">
              <Icon name="book" size={14} className="text-sun" />
              Leer transcripción
              <Icon name="chevron-down" size={14} className="transition group-open:rotate-180" />
            </span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-cream/75">{transcripcion}</p>
        </details>
      )}
    </div>
  );
}
