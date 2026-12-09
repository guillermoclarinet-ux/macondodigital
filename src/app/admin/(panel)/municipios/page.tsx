import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { getMunicipios } from "@/lib/data";
import {
  actualizarMunicipio,
  crearMunicipio,
  eliminarMunicipio,
} from "@/app/admin/actions";
import { AdminNotice } from "@/components/admin/AdminNotice";
import { BotonConfirmar } from "@/components/admin/BotonConfirmar";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Municipios · Panel administrativo",
  robots: { index: false, follow: false },
};

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function valor(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

export default async function AdminMunicipiosPage({ searchParams }: Props) {
  const { demo } = await requireAdmin();
  const params = await searchParams;
  const municipios = await getMunicipios();

  return (
    <div>
      <div>
        <p className="eyebrow">Territorio</p>
        <h1 className="title-section mt-2">Municipios y coordenadas</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink/60">
          Los municipios alimentan los filtros del directorio y los marcadores del mapa.
          Revisa que las coordenadas estén en grados decimales (latitud, longitud).
        </p>
      </div>

      <div className="mt-5">
        <AdminNotice ok={valor(params.ok)} error={valor(params.error)} />
        {demo && (
          <div className="mb-5 flex items-start gap-2 rounded-2xl border border-sun/60 bg-sun/20 p-4 text-sm text-ink/75">
            <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-coral" />
            <span>
              Modo demostración: el listado corresponde a los 30 municipios del
              Magdalena. La edición se habilita al configurar Supabase.
            </span>
          </div>
        )}
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
        <section aria-labelledby="nuevo-municipio" className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
          <p className="eyebrow">Nuevo registro</p>
          <h2 id="nuevo-municipio" className="mt-1 font-display text-2xl font-black text-jungle">
            Agregar municipio
          </h2>

          <form action={crearMunicipio} className="mt-5 space-y-4">
            <fieldset disabled={demo} className="space-y-4">
              <div>
                <label htmlFor="mun-nombre" className="label">Nombre</label>
                <input
                  id="mun-nombre"
                  name="nombre"
                  required
                  minLength={3}
                  className="field"
                  placeholder="Ej.: Nuevo municipio"
                />
              </div>
              <div>
                <label htmlFor="mun-slug" className="label">Slug (opcional)</label>
                <input
                  id="mun-slug"
                  name="slug"
                  className="field"
                  placeholder="nuevo-municipio"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="mun-lat" className="label">Latitud</label>
                  <input
                    id="mun-lat"
                    name="lat"
                    type="number"
                    step="0.0001"
                    min={-90}
                    max={90}
                    required
                    className="field"
                    placeholder="10.5000"
                  />
                </div>
                <div>
                  <label htmlFor="mun-lng" className="label">Longitud</label>
                  <input
                    id="mun-lng"
                    name="lng"
                    type="number"
                    step="0.0001"
                    min={-180}
                    max={180}
                    required
                    className="field"
                    placeholder="-74.3000"
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary w-full" disabled={demo}>
                <Icon name="plus" size={17} />
                Crear municipio
              </button>
            </fieldset>
          </form>

          <p className="mt-4 rounded-xl bg-sand/60 p-3 text-xs leading-relaxed text-ink/60">
            Puedes consultar coordenadas en OpenStreetMap. Usa el centro de la cabecera
            municipal para que el marcador del mapa quede bien ubicado.
          </p>
        </section>

        <section aria-labelledby="lista-municipios" className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow">Actuales</p>
              <h2 id="lista-municipios" className="mt-1 font-display text-2xl font-black text-jungle">
                {municipios.length} municipios
              </h2>
            </div>
            <span className="chip">Magdalena, Colombia</span>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="admin-table w-full min-w-[620px]">
              <thead>
                <tr>
                  <th scope="col">Municipio</th>
                  <th scope="col">Latitud</th>
                  <th scope="col">Longitud</th>
                  <th scope="col" className="text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {municipios.map((municipio) => (
                  <tr key={municipio.id}>
                    <td>
                      <form action={actualizarMunicipio} id={`form-mun-${municipio.id}`}>
                        <input type="hidden" name="id" value={municipio.id} />
                        <fieldset disabled={demo} className="contents">
                          <input
                            name="nombre"
                            defaultValue={municipio.nombre}
                            className="field !min-h-9 !py-1.5 text-sm"
                            aria-label={`Nombre de ${municipio.nombre}`}
                            required
                          />
                          <input type="hidden" name="slug" value={municipio.slug} />
                        </fieldset>
                      </form>
                    </td>
                    <td>
                      <input
                        form={`form-mun-${municipio.id}`}
                        name="lat"
                        type="number"
                        step="0.0001"
                        defaultValue={municipio.lat}
                        className="field !min-h-9 !w-28 !py-1.5 text-sm"
                        aria-label={`Latitud de ${municipio.nombre}`}
                        disabled={demo}
                        required
                      />
                    </td>
                    <td>
                      <input
                        form={`form-mun-${municipio.id}`}
                        name="lng"
                        type="number"
                        step="0.0001"
                        defaultValue={municipio.lng}
                        className="field !min-h-9 !w-28 !py-1.5 text-sm"
                        aria-label={`Longitud de ${municipio.nombre}`}
                        disabled={demo}
                        required
                      />
                    </td>
                    <td>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="submit"
                          form={`form-mun-${municipio.id}`}
                          className="btn-outline btn-sm !min-h-8 !px-2.5 !py-1 !text-[11px]"
                          disabled={demo}
                        >
                          <Icon name="check" size={13} />
                          Guardar
                        </button>
                        <form action={eliminarMunicipio}>
                          <input type="hidden" name="id" value={municipio.id} />
                          <BotonConfirmar
                            mensaje={`¿Eliminar "${municipio.nombre}"? Solo es posible si no tiene perfiles asociados.`}
                            className="btn btn-sm !min-h-8 bg-jungle/5 !px-2.5 !py-1 !text-[11px] text-ink/60 hover:bg-coral hover:text-cream disabled:opacity-40"
                            ariaLabel={`Eliminar ${municipio.nombre}`}
                          >
                            <Icon name="trash" size={13} />
                          </BotonConfirmar>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
