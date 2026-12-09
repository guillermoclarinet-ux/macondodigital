# Macondo Digital

**Vitrina e itinerario cultural del Magdalena** — directorio, mapa, catálogo y módulo especial rumbo al centenario de Gabriel García Márquez (1927–2027).

Proyecto beneficiado por el programa de estímulos **Macondo Cultural 2026 – Gobernación del Magdalena**.

---

## 1. Qué incluye el sitio

| Ruta | Descripción |
| --- | --- |
| `/` | Página de inicio con destacados, cifras, módulos y llamado al registro. |
| `/directorio` | Búsqueda por texto, filtros por municipio, disciplina y zona, paginación y fichas individuales. |
| `/directorio/[slug]` | Perfil público con biografía, galería, servicios, WhatsApp, correo y redes. |
| `/mapa` | Mapa cultural con Leaflet + OpenStreetMap, marcadores y tarjetas resumen. |
| `/catalogo` | Catálogo filtrable de bienes y servicios culturales. |
| `/centenario` | Ruta interpretativa del realismo mágico, línea de tiempo, crónicas sonoras y patrimonio inmaterial. |
| `/registro` | Formulario público de registro con validación, carga de imágenes y aceptación de la política de datos. |
| `/acerca` | Objetivos, alcance, modo demostración y créditos. |
| `/contacto` | Canales de atención, preguntas frecuentes y enlaces. |
| `/privacidad` | Política de tratamiento de datos personales (Ley 1581 de 2012). |
| `/admin` | Panel protegido: resumen, moderación de perfiles, edición, categorías, municipios y exportación CSV. |

**Stack:** Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS 3 · Supabase (PostgreSQL, Auth y Storage) · Leaflet + OpenStreetMap (sin llave de API).

**Características:** diseño *mobile-first*, componentes accesibles (WCAG AA en formularios, foco, etiquetas y contraste), tipografías autoalojadas, metadatos, sitemap, `robots.txt`, Open Graph e imagen social.

---

## 2. Modo demostración

Si el sitio no encuentra las variables de Supabase, funciona en **modo demostración**:

- Muestra **30 perfiles de ejemplo** claramente marcados con la etiqueta **“Datos de ejemplo”**.
- El formulario de registro valida los campos, pero **no guarda** información.
- El panel `/admin` se abre con el botón **“Entrar al panel de demostración”** y las acciones de escritura están desactivadas.
- Los audios del módulo Centenario son composiciones instrumentales sintetizadas, no grabaciones de campo.
- Las fotos de paisajes son imágenes de referencia de Wikimedia Commons con su respectiva atribución (ver `/acerca#creditos`).

> **Importante:** los 30 perfiles son ficticios. No representan personas, colectivos ni trayectorias reales. Sus correos usan el dominio reservado `.example` y no tienen teléfonos.

Para publicar contenido real, sigue los pasos de las secciones 4 y 5.

---

## 3. Requisitos y ejecución local

- Node.js **20 o superior** (probado con Node 26).
- npm 10 o superior.
- Una cuenta gratuita de [Supabase](https://supabase.com) para el modo conectado.

```bash
npm install
cp .env.example .env.local   # en Windows: copy .env.example .env.local
npm run dev
```

Abre <http://localhost:3000>. Sin variables configuradas verás el modo demostración.

Comandos disponibles:

```bash
npm run dev        # servidor de desarrollo
npm run build      # compilación de producción
npm run start      # servidor de producción (después del build)
npm run typecheck  # verificación de TypeScript
npm run seed:demo  # regenera supabase/seed_demo.sql desde los datos de ejemplo
npm run importar   # importa un CSV real (ver sección 6)
npm run audio      # regenera los audios de demostración
```

---

## 4. Conectar Supabase paso a paso

### 4.1 Crear el proyecto

1. Entra a <https://supabase.com> y crea un proyecto.
2. Guarda la contraseña de la base de datos.
3. En **Project Settings → API** copia:
   - `Project URL`
   - `anon` / `publishable key`
   - `service_role key` (privada, solo para el servidor).

### 4.2 Crear las tablas

1. Abre **SQL Editor** en Supabase.
2. Copia todo el contenido de [`supabase/schema.sql`](supabase/schema.sql) y ejecútalo.
3. Esto crea:
   - `municipios`, `disciplinas`, `perfiles`, `servicios`, `perfil_media`, `admins`.
   - Índices, disparador de `updated_at`, políticas RLS y la función `es_admin()`.
   - El bucket público **`imagenes`** con límite de 5 MB y tipos de imagen permitidos.
   - Los **30 municipios del Magdalena** y las **11 disciplinas** iniciales.

El script es idempotente: puedes ejecutarlo de nuevo para aplicar ajustes.

### 4.3 Configurar variables de entorno

Edita `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key

NEXT_PUBLIC_SITE_URL=https://tudominio.com
NEXT_PUBLIC_CONTACTO_EMAIL=cultura@tudominio.com
```

- `SUPABASE_SERVICE_ROLE_KEY` **nunca** debe llevar el prefijo `NEXT_PUBLIC_` ni exponerse en el navegador.
- Reinicia el servidor después de cambiar variables.

### 4.4 Crear el usuario administrador

1. En Supabase ve a **Authentication → Users → Add user**.
2. Crea el correo y la contraseña del administrador y marca el correo como confirmado.
3. En **Authentication → Providers → Email** desactiva el registro público (*Allow new users to sign up*), para que nadie pueda crearse una cuenta por su cuenta.
4. Registra el usuario en la tabla de administradores. En el SQL Editor:

```sql
insert into public.admins (user_id, email, nombre)
select id, email, 'Nombre del administrador'
from auth.users
where email = 'admin@tudominio.com'
on conflict (user_id) do nothing;
```

> El panel usa Supabase Auth para el inicio de sesión. Las políticas RLS de escritura exigen pertenecer a `public.admins`; el servidor, además, usa la llave de servicio para las operaciones administrativas. Crea cuentas **solo** para personas autorizadas.

### 4.5 Cargar los datos de ejemplo (opcional)

```sql
-- Después de schema.sql, en el SQL Editor:
-- pega y ejecuta supabase/seed_demo.sql
```

Los perfiles quedan con `es_ejemplo = true`. Para eliminarlos:

```sql
delete from public.perfiles where es_ejemplo = true;
```

### 4.6 Probar el flujo completo

1. `npm run dev`.
2. Entra a `/registro`, diligencia el formulario y envía. Debe quedar en estado **pendiente**.
3. Entra a `/admin`, revisa el perfil y apruébalo.
4. Verifica que aparezca en `/directorio`, `/mapa` y, si tiene servicios, en `/catalogo`.
5. Prueba la edición, la carga de fotos y la exportación CSV.

---

## 5. Modelo de datos

```
municipios ──┐
             ├──< perfiles >──< servicios
disciplinas ─┘        │
                      └──< perfil_media
admins (user_id → auth.users)
```

- **perfiles.estado:** `pendiente` | `aprobado` | `rechazado`. El público solo ve aprobados.
- **perfiles.zona:** `urbana` | `rural`.
- **perfiles.es_ejemplo:** distingue los datos ficticios de demostración.
- **perfiles.acepta_datos / acepta_datos_en:** constancia de autorización (Ley 1581 de 2012).
- **perfiles.documento:** dato privado; se exporta en el CSV administrativo, pero **no** se muestra en el sitio público.
- **Imágenes:** bucket público `imagenes`, rutas `perfiles/<id>/...`.

### Seguridad

- RLS activo en todas las tablas.
- Lectura pública limitada a perfiles aprobados y sus servicios/galería.
- Escrituras administrativas protegidas por `public.es_admin()`.
- El formulario público y el panel escriben desde el servidor con `service_role`; esa llave nunca se envía al cliente.
- El middleware refresca la sesión de Supabase y protege `/admin/*`.
- El documento de identidad no se publica; el CSV debe tratarse como información confidencial.

---

## 6. Importar datos reales desde CSV

Incluimos una plantilla en [`supabase/plantilla_perfiles.csv`](supabase/plantilla_perfiles.csv) y un importador por línea de comandos.

```bash
# 1. Copia la plantilla y complétala en Excel / Google Sheets / LibreOffice.
# 2. Guarda como CSV UTF-8.
# 3. Valida sin escribir en la base de datos:
npm run importar -- ruta/perfiles.csv --dry-run

# 4. Importa como pendientes (recomendado, luego revisas en /admin):
npm run importar -- ruta/perfiles.csv

# 5. O importa y aprueba directamente:
npm run importar -- ruta/perfiles.csv --publicar
```

**Columnas obligatorias:** `nombre`, `disciplina`, `municipio`, `descripcion`, `email`.

**Columnas opcionales:** `slug`, `documento`, `zona`, `biografia`, `telefono`, `whatsapp`, `instagram`, `facebook`, `sitio_web`, `estado`, `destacado`, `foto_url`, `servicios`.

- `disciplina` y `municipio` aceptan el slug o el nombre exacto.
- `servicios` usa el formato `Título :: Descripción :: Precio | Título :: Descripción :: Precio`.
- Si el `slug` ya existe, se actualiza el perfil y se reemplazan sus servicios.
- El importador usa `SUPABASE_SERVICE_ROLE_KEY`; ejecútalo solo en un equipo de confianza.

Antes de importar datos reales, elimina los perfiles de ejemplo o filtra por `es_ejemplo` en tus revisiones.

---

## 7. Panel administrativo

- **Acceso:** `/admin/login`.
- **Resumen:** totales por estado, pendientes y gráficos por municipio y disciplina.
- **Perfiles:** búsqueda, filtro por estado, aprobar, rechazar, editar y eliminar (con confirmación).
- **Edición:** datos públicos y privados, cambio de estado, foto principal y galería.
- **Categorías:** crear, editar y eliminar disciplinas (no permite borrar si tienen perfiles).
- **Municipios:** crear, editar coordenadas y eliminar (con la misma protección).
- **Exportar CSV:** botón en el panel o `/admin/exportar`. Incluye documento y debe manejarse como confidencial.

Los cambios revalidan las páginas públicas afectadas.

---

## 8. Despliegue

### Opción A · Vercel (recomendada)

1. Sube el proyecto a GitHub, GitLab o Bitbucket.
2. En [Vercel](https://vercel.com) elige **New Project** e importa el repositorio.
3. Framework detectado: **Next.js**. No cambies el comando de build (`npm run build`).
4. En **Settings → Environment Variables** agrega:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_SITE_URL` (por ejemplo `https://macondodigital.com`)
   - `NEXT_PUBLIC_CONTACTO_EMAIL`
5. Despliega. Vercel asigna un dominio `*.vercel.app`.
6. En Supabase → **Authentication → URL Configuration**, agrega tu dominio en *Site URL* y *Redirect URLs*.

> **Límite de carga en Vercel:** las funciones de Vercel aceptan cuerpos de petición de hasta ~4.5 MB. El formulario admite hasta 5 imágenes de 5 MB, pero en Vercel conviene comprimir las fotos antes de subirlas o usar la opción de servidor propio para cargas pesadas. En un servidor Node el límite configurado es de 35 MB por envío.

### Opción B · Servidor propio (Node.js)

Requisitos: Node 20+, un dominio y acceso SSH.

```bash
# En el servidor
git clone <tu-repositorio> macondo-digital
cd macondo-digital
npm ci
npm run build

# Variables: crea .env.local con las llaves de Supabase
# Arranque con PM2
npm install -g pm2
pm2 start npm --name macondo-digital -- run start
pm2 save
pm2 startup
```

Configura un proxy inverso con Nginx:

```nginx
server {
    listen 80;
    server_name tudominio.com www.tudominio.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Dominio `.com` o `.co` y SSL

1. Compra el dominio en un registrador (Namecheap, GoDaddy, Cloudflare, etc.).
2. **En Vercel:** *Project → Settings → Domains → Add*, escribe `tudominio.com` y `www.tudominio.com`. Vercel indica los registros DNS:
   - `A` para el dominio raíz apuntando a la IP de Vercel, o los nameservers de Vercel.
   - `CNAME` para `www` apuntando a `cname.vercel-dns.com`.
3. **En servidor propio:** crea un registro `A` con la IP del servidor para `@` y `www` (o un `CNAME` para `www`).
4. Espera la propagación DNS (puede tardar de minutos a 48 horas).
5. **SSL:**
   - Vercel emite y renueva certificados automáticamente.
   - En Nginx usa Certbot:

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d tudominio.com -d www.tudominio.com
```

6. Actualiza `NEXT_PUBLIC_SITE_URL` con `https://` y vuelve a desplegar.
7. Verifica `https://tudominio.com/sitemap.xml`, `/robots.txt` y que el panel funcione en el dominio final.

---

## 9. Antes de publicar: lista de verificación

- [ ] Completar y revisar el correo institucional (`NEXT_PUBLIC_CONTACTO_EMAIL`).
- [ ] Reemplazar los textos de “equipo del proyecto” en `/acerca` por los créditos exigidos.
- [ ] Revisar la política de `/privacidad` con la oficina jurídica o de datos.
- [ ] Eliminar los perfiles de ejemplo o mantenerlos claramente marcados solo en un entorno de pruebas.
- [ ] Importar datos reales verificados y con autorización de cada persona.
- [ ] Reemplazar los audios sintetizados por piezas originales con créditos y consentimientos.
- [ ] Verificar las fichas de patrimonio inmaterial con fuentes especializadas.
- [ ] Revisar las fotos de referencia y conservar sus atribuciones CC BY-SA 4.0.
- [ ] Crear solo las cuentas de administración necesarias y desactivar el registro público en Supabase.
- [ ] Probar el flujo registro → aprobación → publicación → exportación en producción.
- [ ] Configurar copias de seguridad de la base de datos en Supabase.

---

## 10. Créditos y licencias

- **Contenido del proyecto:** equipo de Macondo Digital, en el marco de Macondo Cultural 2026.
- **Fotografías de referencia (Wikimedia Commons, CC BY-SA 4.0):**
  - Estación del tren de Aracataca — Daniel Méndez Morán.
  - Río Magdalena — Bernard Gagnon.
  - Calle del centro histórico de Santa Marta — Felipe Restrepo Acosta.
- **Cartografía:** © colaboradores de OpenStreetMap (ODbL).
- **Tipografías:** Fraunces, Outfit y Caveat (SIL Open Font License), autoalojadas en `public/fonts`.
- **Audios de demostración:** paisajes sonoros sintetizados para este prototipo; no son grabaciones de campo.
- **Ilustraciones de perfiles de ejemplo:** generadas por el propio sitio.

Las fichas del módulo Centenario son material divulgativo e interpretativo. **No** son una ruta oficial, no sustituyen los inventarios de patrimonio y no representan la voluntad de la familia o herederos de Gabriel García Márquez.

---

## 11. Estructura del proyecto

```
src/
  app/                 páginas y rutas (App Router)
    admin/             login, panel protegido, acciones y exportación
    directorio/        listado y ficha pública
    catalogo/          catálogo de bienes y servicios
    centenario/        módulo del centenario
    registro/          formulario y server action
  components/          UI reutilizable (mapa, tarjetas, filtros, audio, admin)
  data/                datos de ejemplo y contenido del centenario
  lib/                 constantes, tipos, utilidades, acceso a datos y Supabase
  middleware.ts        refresco de sesión y protección de /admin
supabase/
  schema.sql           tablas, RLS, storage y catálogos base
  seed_demo.sql        30 perfiles ficticios marcados como ejemplo
  plantilla_perfiles.csv
scripts/
  importar-csv.mjs     importador de datos reales
  generar-seed.mjs     regenera el seed desde src/data/demo.ts
  generar-audio.mjs    regenera los audios de demostración
public/
  audio/               piezas sonoras del módulo Centenario
  fonts/               tipografías autoalojadas
  images/              fotografías de referencia con atribución
```

---

## 12. Preguntas frecuentes

**¿Puedo usar el sitio sin Supabase?**
Sí, en modo demostración. Es útil para revisar el diseño, la navegación y el flujo del panel, pero no guarda registros.

**¿Dónde se guardan las fotos?**
En el bucket público `imagenes` de Supabase Storage, bajo `perfiles/<id>/`. El límite es 5 MB por archivo y se aceptan JPG, PNG, WEBP y AVIF.

**¿Cómo actualizo mi perfil?**
Escribe desde el correo registrado al canal de contacto. El equipo administrativo puede editar la ficha desde `/admin`.

**¿Cómo elimino los datos de ejemplo?**
Ejecuta `delete from public.perfiles where es_ejemplo = true;` en el SQL Editor. Los servicios y la galería se eliminan en cascada.

**¿El sitio es oficial de la Gobernación o de la familia de Gabo?**
No. Es un proyecto cultural beneficiado por el programa de estímulos Macondo Cultural 2026. Los textos del módulo Centenario son interpretativos y deben revisarse antes de su publicación definitiva.

---

**Contacto:** configura `NEXT_PUBLIC_CONTACTO_EMAIL` con el correo oficial del proyecto antes del lanzamiento.
