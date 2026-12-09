"use client";

import dynamic from "next/dynamic";
import type { MapMarker } from "./map-types";

const LeafletMap = dynamic(
  () => import("./LeafletMap").then((mod) => mod.LeafletMap),
  {
    ssr: false,
    loading: () => (
      <div className="grid h-full min-h-[420px] w-full place-items-center rounded-3xl bg-sand/60">
        <div className="flex flex-col items-center gap-3 text-jungle">
          <span className="h-8 w-8 animate-spin rounded-full border-4 border-jungle/20 border-t-jungle" />
          <p className="text-sm font-semibold">Cargando mapa cultural…</p>
        </div>
      </div>
    ),
  },
);

interface Props {
  markers: MapMarker[];
  className?: string;
  selectedId?: string;
  center?: [number, number];
  zoom?: number;
  ariaLabel?: string;
}

export function MapaCultural({
  markers,
  className,
  selectedId,
  center,
  zoom,
  ariaLabel,
}: Props) {
  return (
    <LeafletMap
      markers={markers}
      className={className}
      selectedId={selectedId}
      center={center}
      zoom={zoom}
      ariaLabel={ariaLabel}
    />
  );
}
