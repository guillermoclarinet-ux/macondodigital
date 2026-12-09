"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { MapMarker } from "./map-types";

interface Props {
  markers: MapMarker[];
  center?: [number, number];
  zoom?: number;
  className?: string;
  selectedId?: string;
  ariaLabel?: string;
}

function escaparHtml(texto: string) {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function popupHtml(marker: MapMarker) {
  const tipo = marker.tipo === "centenario" ? "centenario" : "perfil";
  const etiqueta = marker.etiqueta
    ? `<span style="display:inline-block;margin-bottom:6px;border-radius:999px;background:#F4B41A;color:#18251F;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:3px 8px;">${escaparHtml(marker.etiqueta)}</span>`
    : "";
  const lugar = [marker.disciplina, marker.municipio].filter(Boolean).join(" · ");
  const descripcion = marker.descripcion
    ? `<p style="margin:6px 0 0;font-size:12px;color:#3d4a43;line-height:1.45;">${escaparHtml(marker.descripcion)}</p>`
    : "";
  const enlace = marker.href
    ? `<a href="${escaparHtml(marker.href)}" style="display:inline-flex;margin-top:10px;align-items:center;gap:4px;font-size:12px;font-weight:700;color:#0E3B2C;text-decoration:underline;text-decoration-color:#F4B41A;text-underline-offset:3px;">Ver ficha completa →</a>`
    : "";

  return `
    <div style="min-width:210px;max-width:250px;">
      ${etiqueta}
      <strong style="display:block;font-family:Georgia,serif;font-size:17px;line-height:1.2;color:#0E3B2C;">${escaparHtml(marker.nombre)}</strong>
      ${lugar ? `<p style="margin:3px 0 0;font-size:11px;font-weight:600;color:#287E8A;">${escaparHtml(lugar)}</p>` : ""}
      ${descripcion}
      ${enlace}
      ${tipo === "perfil" ? '<p style="margin:8px 0 0;font-size:10px;color:#7a857f;">Perfil del directorio cultural</p>' : ""}
    </div>
  `;
}

export function LeafletMap({
  markers,
  center = [10.25, -74.35],
  zoom = 8,
  className = "h-[520px] w-full",
  selectedId,
  ariaLabel = "Mapa cultural interactivo del Magdalena",
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center,
      zoom,
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
    }).addTo(map);

    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, [center, zoom]);

  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    const validos = markers.filter(
      (m) => Number.isFinite(m.lat) && Number.isFinite(m.lng),
    );

    const bounds: L.LatLngExpression[] = [];

    validos.forEach((marker) => {
      const esCentenario = marker.tipo === "centenario";
      const icon = L.divIcon({
        className: "",
        html: `<div class="map-pin ${esCentenario ? "map-pin--centenario" : ""}"><span>${esCentenario ? "★" : "•"}</span></div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 30],
        popupAnchor: [0, -28],
      });

      const mapMarker = L.marker([marker.lat, marker.lng], {
        icon,
        title: marker.nombre,
        alt: marker.nombre,
        keyboard: true,
      })
        .bindPopup(popupHtml(marker), { maxWidth: 280, closeButton: true })
        .addTo(layer);

      if (marker.id === selectedId) {
        mapMarker.openPopup();
        map.setView([marker.lat, marker.lng], Math.max(map.getZoom(), 10));
      }

      bounds.push([marker.lat, marker.lng]);
    });

    if (validos.length > 0 && !selectedId) {
      if (validos.length === 1) {
        map.setView([validos[0].lat, validos[0].lng], 11);
      } else {
        map.fitBounds(L.latLngBounds(bounds), { padding: [40, 40], maxZoom: 10 });
      }
    }
  }, [markers, selectedId]);

  return (
    <div
      ref={containerRef}
      className={className}
      role="application"
      aria-label={ariaLabel}
    />
  );
}
