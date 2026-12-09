import type { Metadata } from "next";
import Link from "next/link";
import { CONTACTO_EMAIL, CREDITO_OFICIAL } from "@/lib/constants";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Política de tratamiento de datos personales",
  description:
    "Política de tratamiento de datos personales de Macondo Digital conforme a la Ley 1581 de 2012 de Colombia: finalidades, derechos de los titulares, seguridad y canales de atención.",
  alternates: { canonical: "/privacidad" },
  robots: { index: true, follow: true },
};

export default function PrivacidadPage() {
  return (
    <div className="container-page py-10 sm:py-14">
      <nav aria-label="Migas de pan" className="mb-5 text-sm text-ink/60">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-coral">Inicio</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-jungle">Privacidad</li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <p className="eyebrow">
          <Icon name="heart" size={15} />
          Ley 1581 de 2012 · Colombia
        </p>
        <h1 className="title-section mt-2">Política de tratamiento de datos personales</h1>
        <p className="mt-4 text-ink/65">
          Última actualización: enero de 2026. Este documento describe cómo Macondo
          Digital recolecta, usa, almacena y protege los datos personales de las personas
          que interactúan con el sitio.
        </p>
      </header>

      <div className="mt-8 rounded-2xl border border-sun/60 bg-sun/20 p-5 text-sm leading-relaxed text-ink/75">
        <p className="flex items-start gap-2">
          <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-coral" />
          <span>
            <strong>Nota de revisión:</strong> este texto es una base técnica y editorial.
            Antes del lanzamiento debe ser revisado y aprobado por la oficina jurídica o
            de protección de datos del proyecto y de la Gobernación del Magdalena, y
            complementado con los datos exactos del responsable y del encargado.
          </span>
        </p>
      </div>

      <article className="prose-macondo mt-10 max-w-4xl">
        <h2>1. Responsable del tratamiento</h2>
        <p>
          El responsable del tratamiento es el equipo del proyecto <strong>Macondo
          Digital</strong>, en el marco del programa de estímulos{" "}
          <strong>Macondo Cultural 2026 – Gobernación del Magdalena</strong>. Para
          cualquier asunto relacionado con datos personales, el canal habilitado es{" "}
          <a href={`mailto:${CONTACTO_EMAIL}`}>{CONTACTO_EMAIL}</a>.
        </p>
        <p>
          {CREDITO_OFICIAL}. La Gobernación del Magdalena actúa como entidad promotora
          del programa de estímulos; las condiciones específicas de tratamiento deberán
          precisarse en el convenio o acto administrativo correspondiente.
        </p>

        <h2>2. Marco normativo</h2>
        <p>
          Esta política se rige por la Constitución Política de Colombia, la Ley 1581 de
          2012, el Decreto 1377 de 2013 y las demás normas que regulen la protección de
          datos personales. Se aplican los principios de legalidad, finalidad, libertad,
          veracidad, transparencia, acceso y circulación restringida, seguridad y
          confidencialidad.
        </p>

        <h2>3. Datos que recolectamos</h2>
        <p>
          A través del formulario de registro de gestores y de los canales de contacto
          podemos recolectar:
        </p>
        <ul>
          <li>Datos de identificación: nombre del gestor o colectivo, documento de identidad (opcional y de uso interno).</li>
          <li>Datos de contacto: correo electrónico, teléfono, WhatsApp, redes sociales y sitio web.</li>
          <li>Información del perfil cultural: disciplina, municipio, zona urbana o rural, descripción, trayectoria, bienes y servicios.</li>
          <li>Imágenes: fotografía principal y fotografías de galería.</li>
          <li>Datos técnicos: dirección IP, tipo de navegador y registros de acceso, cuando el proveedor de hosting los genere.</li>
          <li>Constancia de autorización y fecha de aceptación de esta política.</li>
        </ul>
        <p>
          No solicitamos datos sensibles (origen étnico, salud, orientación sexual,
          convicciones religiosas, datos biométricos) ni datos de niñas, niños y
          adolescentes. Si un perfil incluye imágenes de menores de edad, se exigirá la
          autorización de sus representantes legales.
        </p>

        <h2>4. Finalidades del tratamiento</h2>
        <ul>
          <li>Recibir, verificar, aprobar, publicar y administrar los perfiles del directorio cultural.</li>
          <li>Permitir que el público consulte la información y contacte a los gestores culturales.</li>
          <li>Publicar bienes y servicios en el catálogo, con precios de referencia.</li>
          <li>Gestionar solicitudes de corrección, actualización o retiro de información.</li>
          <li>Elaborar informes agregados y nominales para la rendición de cuentas del programa de estímulos.</li>
          <li>Enviar comunicaciones relacionadas con el proyecto, cuando exista autorización.</li>
          <li>Prevenir fraude, abuso, spam y usos indebidos de la plataforma.</li>
        </ul>

        <h2>5. Autorización</h2>
        <p>
          Al marcar la casilla de aceptación en el formulario de registro, la persona
          titular autoriza de manera previa, expresa e informada el tratamiento de sus
          datos para las finalidades descritas. La autorización se conserva junto con la
          fecha y hora del envío. El suministro de datos es voluntario; sin embargo, sin
          la información mínima requerida no es posible publicar el perfil.
        </p>

        <h2>6. Derechos del titular</h2>
        <p>De acuerdo con la Ley 1581 de 2012, la persona titular tiene derecho a:</p>
        <ul>
          <li>Conocer, actualizar y rectificar sus datos personales.</li>
          <li>Solicitar prueba de la autorización otorgada.</li>
          <li>Ser informada sobre el uso que se ha dado a sus datos.</li>
          <li>Presentar quejas ante la Superintendencia de Industria y Comercio por infracciones a la ley.</li>
          <li>Revocar la autorización y/o solicitar la supresión de los datos, cuando no exista un deber legal o contractual de conservarlos.</li>
          <li>Acceder de forma gratuita a sus datos personales.</li>
          <li>No ser objeto de decisiones basadas únicamente en el tratamiento automatizado que produzcan efectos jurídicos o afecten de manera significativa sus intereses.</li>
        </ul>

        <h2>7. Procedimiento para ejercer los derechos</h2>
        <p>
          Las solicitudes deben enviarse a <a href={`mailto:${CONTACTO_EMAIL}`}>{CONTACTO_EMAIL}</a>{" "}
          indicando: nombre completo, correo o medio de contacto, documento de identidad
          si aplica, descripción clara de la solicitud y los hechos que la sustentan. Si
          la solicitud se presenta por un tercero, deberá acreditarse la representación.
        </p>
        <p>
          Las consultas serán atendidas en un plazo máximo de diez (10) días hábiles y
          los reclamos en un plazo máximo de quince (15) días hábiles, prorrogables
          conforme a la ley. Si la información resulta incompleta, se solicitará su
          subsanación.
        </p>

        <h2>8. Publicación de perfiles y datos visibles</h2>
        <p>
          La información del perfil (nombre, disciplina, municipio, descripción,
          trayectoria, imágenes, correo, teléfono, WhatsApp y redes) se publica en un
          sitio de acceso público con la finalidad de visibilizar el trabajo cultural y
          facilitar el contacto. El documento de identidad no se publica. La persona
          titular puede solicitar en cualquier momento el retiro o la actualización de
          su perfil.
        </p>

        <h2>9. Conservación</h2>
        <p>
          Los datos se conservarán mientras el perfil permanezca activo y durante el
          tiempo necesario para cumplir obligaciones legales, contractuales o de
          rendición de cuentas. Los perfiles rechazados o retirados podrán conservarse
          en un archivo histórico restringido para soportar la trazabilidad del proceso,
          salvo solicitud de supresión.
        </p>

        <h2>10. Seguridad</h2>
        <p>
          Aplicamos medidas técnicas y organizativas razonables: acceso restringido al
          panel administrativo mediante autenticación, uso de variables de entorno para
          llaves privadas, políticas de seguridad a nivel de fila (RLS) en la base de
          datos, almacenamiento de imágenes en un bucket con reglas de acceso y
          separación de entornos. Ningún sistema es completamente infalible; si se
          presenta un incidente, se activará el protocolo de respuesta y se informará a
          las autoridades y personas afectadas cuando corresponda.
        </p>

        <h2>11. Encargados y transferencia internacional</h2>
        <p>
          El sitio puede apoyarse en proveedores de infraestructura y servicios, como
          Supabase (base de datos, autenticación y almacenamiento), Vercel (hosting) y
          OpenStreetMap (mapas). Estos proveedores pueden almacenar información en
          servidores ubicados fuera de Colombia. El uso de la plataforma implica la
          autorización para esta transferencia, que se realiza con estándares razonables
          de seguridad y contractuales. Los mapas no envían datos personales de los
          perfiles a OpenStreetMap; solo cargan teselas del mapa.
        </p>

        <h2>12. Cookies y medición</h2>
        <p>
          El sitio usa cookies técnicas necesarias para la sesión del panel
          administrativo. No se implementan cookies publicitarias ni se comparte
          información con anunciantes. Si en el futuro se incorporan herramientas de
          analítica o píxeles, se actualizará esta política y se solicitará el
          consentimiento correspondiente.
        </p>

        <h2>13. Datos de ejemplo</h2>
        <p>
          Mientras el sitio opere en modo demostración, los perfiles mostrados son
          ficticios y están marcados como “Datos de ejemplo”. No corresponden a personas
          reales y no deben usarse para contactar, identificar o atribuir afirmaciones a
          personas u organizaciones existentes.
        </p>

        <h2>14. Cambios a esta política</h2>
        <p>
          Podemos actualizar esta política para reflejar cambios normativos, técnicos u
          operativos. La versión vigente estará publicada en esta página con su fecha de
          actualización. Los cambios sustanciales se comunicarán a través del sitio o
          del correo registrado.
        </p>

        <h2>15. Vigencia y contacto</h2>
        <p>
          Esta política rige a partir de su publicación. Para consultas, reclamos o
          solicitudes de supresión, escribe a{" "}
          <a href={`mailto:${CONTACTO_EMAIL}`}>{CONTACTO_EMAIL}</a> o utiliza la página de{" "}
          <Link href="/contacto">contacto</Link>. También puedes presentar una queja
          ante la Superintendencia de Industria y Comercio de Colombia.
        </p>
      </article>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/registro" className="btn-primary">
          Volver al registro
          <Icon name="arrow-right" size={17} />
        </Link>
        <Link href="/contacto" className="btn-outline">
          Ir a contacto
        </Link>
      </div>
    </div>
  );
}
