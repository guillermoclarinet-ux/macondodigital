import { DISCIPLINAS, MUNICIPIOS } from "@/lib/constants";
import type { Estado, Perfil, Servicio, Zona } from "@/lib/types";

interface SemillaPerfil {
  slug: string;
  nombre: string;
  disciplina: string;
  municipio: string;
  zona: Zona;
  descripcion: string;
  biografia: string;
  destacado?: boolean;
  estado?: Estado;
  servicios: Array<[string, string, number | null]>;
}

const semillas: SemillaPerfil[] = [
  {
    slug: "taller-la-ceiba",
    nombre: "Taller La Ceiba",
    disciplina: "artesanias-y-oficios",
    municipio: "aracataca",
    zona: "rural",
    destacado: true,
    descripcion:
      "DATOS DE EJEMPLO — Colectivo dedicado a la alfarería y a los objetos de barro inspirados en las formas del río y del banano.",
    biografia:
      "Perfil de demostración creado para probar el directorio. El Taller La Ceiba es un colectivo ficticio que reúne oficios de alfarería, modelado y cocción artesanal. En un perfil real, este espacio narraría su historia, sus procesos de trabajo, los saberes heredados y sus líneas de productos. Ninguna de las afirmaciones de este texto corresponde a personas o talleres existentes.",
    servicios: [
      ["Vajilla de barro cocido", "Juego de cuatro piezas modeladas y esmaltadas a mano. Diseño inspirado en hojas y frutos del Caribe.", 180000],
      ["Taller de modelado para familias", "Encuentro de dos horas para aprender técnicas básicas de modelado en arcilla. Materiales incluidos.", 65000],
    ],
  },
  {
    slug: "son-de-arena",
    nombre: "Son de Arena",
    disciplina: "musica",
    municipio: "cienaga",
    zona: "urbana",
    destacado: true,
    descripcion:
      "DATOS DE EJEMPLO — Agrupación de música tradicional que mezcla tambores, voces y sonoridades del Caribe colombiano.",
    biografia:
      "Perfil de demostración. Son de Arena es una agrupación ficticia de música de tambores. Su ficha sirve para ilustrar cómo se presentan una trayectoria artística, un repertorio y una oferta de servicios culturales. Todo el contenido es de ejemplo y no describe a una agrupación real.",
    servicios: [
      ["Concierto de música tradicional", "Presentación de 60 minutos con repertorio de cumbia, tambora y cantos de vaquería.", null],
      ["Laboratorio de percusión", "Taller vivencial de ritmos del Caribe para instituciones educativas y eventos comunitarios.", 950000],
    ],
  },
  {
    slug: "tejidos-del-rio",
    nombre: "Tejidos del Río",
    disciplina: "artesanias-y-oficios",
    municipio: "el-banco",
    zona: "rural",
    descripcion:
      "DATOS DE EJEMPLO — Taller de tejidos en palma y fibras naturales del sur del Magdalena.",
    biografia:
      "Perfil de demostración. Este taller ficticio representa el trabajo de tejedoras y tejedores que transforman fibras naturales en piezas utilitarias. La ficha permite conocer procesos, productos y formas de contacto en un escenario real.",
    servicios: [
      ["Canasto tejido en palma", "Pieza utilitaria elaborada a mano, con variaciones de tamaño y color.", 120000],
      ["Tejido de esterilla", "Esterilla tradicional tejida en fibra natural para uso doméstico.", 85000],
    ],
  },
  {
    slug: "mesa-de-la-bahia",
    nombre: "Mesa de la Bahía",
    disciplina: "gastronomia",
    municipio: "santa-marta",
    zona: "urbana",
    destacado: true,
    descripcion:
      "DATOS DE EJEMPLO — Cocina de autor con sabores del mar Caribe, el plátano y la cocina de casa.",
    biografia:
      "Perfil de demostración. Mesa de la Bahía es un emprendimiento gastronómico ficticio. Su ejemplo muestra cómo un proyecto de cocina puede visibilizar productos locales, ofrecer experiencias y articularse con el turismo cultural.",
    servicios: [
      ["Cena maridaje caribeño", "Menú de tres tiempos con productos de temporada y relato de cada preparación.", 145000],
      ["Taller de cocina de casa", "Preparación de recetas tradicionales del Magdalena en una sesión de tres horas.", 110000],
    ],
  },
  {
    slug: "casa-de-las-mariposas",
    nombre: "Casa de las Mariposas",
    disciplina: "literatura-y-oralidad",
    municipio: "aracataca",
    zona: "urbana",
    destacado: true,
    descripcion:
      "DATOS DE EJEMPLO — Biblioteca comunitaria y club de lectura dedicado a la palabra, la memoria y la oralidad.",
    biografia:
      "Perfil de demostración. Casa de las Mariposas es un espacio literario ficticio. En un perfil real aquí se contarían los talleres, publicaciones, lecturas y procesos de mediación que sostiene el proyecto, así como su vínculo con la comunidad.",
    servicios: [
      ["Club de lectura itinerante", "Sesiones de lectura en voz alta y conversación para niños, niñas y jóvenes.", null],
      ["Edición de fanzine comunitario", "Acompañamiento editorial y diseño para publicar relatos breves de la comunidad.", 450000],
    ],
  },
  {
    slug: "semilla-de-agua",
    nombre: "Semilla de Agua",
    disciplina: "gestion-cultural",
    municipio: "santa-marta",
    zona: "urbana",
    descripcion:
      "DATOS DE EJEMPLO — Plataforma de gestión que articula artistas, territorios y comunidades del Caribe.",
    biografia:
      "Perfil de demostración. Semilla de Agua es una iniciativa ficticia de gestión cultural. Ilustra cómo se ofrece acompañamiento a procesos comunitarios, producción de eventos y formulación de proyectos.",
    servicios: [
      ["Acompañamiento en formulación de proyectos", "Asesoría para presentar iniciativas a convocatorias públicas y privadas.", 380000],
      ["Producción de eventos culturales", "Planeación, logística y coordinación de encuentros artísticos y comunitarios.", null],
    ],
  },
  {
    slug: "murales-del-tropico",
    nombre: "Murales del Trópico",
    disciplina: "artes-visuales",
    municipio: "fundacion",
    zona: "urbana",
    descripcion:
      "DATOS DE EJEMPLO — Colectivo de muralismo que pinta memoria, naturaleza y vida cotidiana en espacios públicos.",
    biografia:
      "Perfil de demostración. Murales del Trópico es un colectivo ficticio de artes visuales. La ficha ejemplifica la presentación de portafolio, técnicas y servicios de creación de murales comunitarios.",
    servicios: [
      ["Mural comunitario", "Diseño y pintura de un mural participativo de hasta 20 metros cuadrados.", 2200000],
      ["Taller de muralismo", "Introducción al color, la composición y la pintura en muro para grupos.", 320000],
    ],
  },
  {
    slug: "paso-de-cumbia",
    nombre: "Paso de Cumbia",
    disciplina: "danza",
    municipio: "cienaga",
    zona: "urbana",
    descripcion:
      "DATOS DE EJEMPLO — Compañía de danza que investiga y crea a partir de la cumbia y los bailes del Caribe.",
    biografia:
      "Perfil de demostración. Paso de Cumbia es una compañía ficticia. Su ficha muestra la manera de presentar un repertorio, una escuela de formación y una propuesta escénica para eventos.",
    servicios: [
      ["Presentación escénica", "Puesta en escena de 40 minutos con música en vivo opcional.", null],
      ["Clases de cumbia tradicional", "Formación semanal para niños, jóvenes y adultos.", 140000],
    ],
  },
  {
    slug: "letras-del-banano",
    nombre: "Letras del Banano",
    disciplina: "literatura-y-oralidad",
    municipio: "zona-bananera",
    zona: "rural",
    descripcion:
      "DATOS DE EJEMPLO — Colectivo de escritura y memoria oral en la zona bananera del Magdalena.",
    biografia:
      "Perfil de demostración. Letras del Banano es un colectivo ficticio que reúne ejercicios de escritura, entrevistas y publicaciones independientes. Ninguna de las historias mencionadas corresponde a hechos o personas reales.",
    servicios: [
      ["Taller de crónica territorial", "Cuatro sesiones para escribir crónicas a partir de historias comunitarias.", 260000],
      ["Lectura pública de relatos", "Encuentro de lectura y conversación con autores y autoras del territorio.", null],
    ],
  },
  {
    slug: "tambores-de-la-cienaga",
    nombre: "Tambores de la Ciénaga",
    disciplina: "musica",
    municipio: "cienaga",
    zona: "urbana",
    destacado: true,
    descripcion:
      "DATOS DE EJEMPLO — Escuela de tambores y cantos tradicionales para nuevas generaciones.",
    biografia:
      "Perfil de demostración. Tambores de la Ciénaga es una escuela ficticia. La ficha presenta procesos de formación, agrupaciones juveniles y servicios de música para eventos culturales.",
    servicios: [
      ["Escuela de tambores", "Ciclo de ocho encuentros para aprender ritmos, llamados y cantos.", 180000],
      ["Comparsa para fiestas patronales", "Grupo de percusión y baile para acompañar celebraciones comunitarias.", 1200000],
    ],
  },
  {
    slug: "oficio-del-totumo",
    nombre: "Oficio del Totumo",
    disciplina: "artesanias-y-oficios",
    municipio: "plato",
    zona: "rural",
    descripcion:
      "DATOS DE EJEMPLO — Taller de objetos utilitarios y decorativos tallados en totumo y madera.",
    biografia:
      "Perfil de demostración. Oficio del Totumo es un taller ficticio que ejemplifica la cadena de valor de la artesanía: recolección, secado, talla, acabados y comercialización justa.",
    servicios: [
      ["Mates y vasijas de totumo", "Piezas talladas y decoradas a mano, con terminaciones naturales.", 70000],
      ["Demostración de talla", "Muestra en vivo del proceso de talla para ferias y colegios.", 400000],
    ],
  },
  {
    slug: "escuela-del-rio",
    nombre: "Escuela del Río",
    disciplina: "gestion-cultural",
    municipio: "el-banco",
    zona: "rural",
    descripcion:
      "DATOS DE EJEMPLO — Proceso comunitario de educación artística y cuidado del río Magdalena.",
    biografia:
      "Perfil de demostración. Escuela del Río es una iniciativa ficticia de gestión cultural y educación. Su ejemplo permite ver cómo se comunican programas, alianzas y resultados de un proceso social.",
    servicios: [
      ["Programa de arte y territorio", "Ciclo de talleres para instituciones educativas rurales.", null],
      ["Jornada de memoria ribereña", "Encuentro de relatos, cantos y saberes alrededor del río.", 300000],
    ],
  },
  {
    slug: "cine-itinerante-rio",
    nombre: "Cine Itinerante Río",
    disciplina: "audiovisual",
    municipio: "santa-marta",
    zona: "urbana",
    descripcion:
      "DATOS DE EJEMPLO — Exhibición de cine colombiano y talleres de realización en territorios del Magdalena.",
    biografia:
      "Perfil de demostración. Cine Itinerante Río es un proyecto ficticio que ejemplifica la circulación de obras audiovisuales y la formación de públicos en municipios y corregimientos.",
    servicios: [
      ["Función de cine itinerante", "Proyección al aire libre con sonido y pantalla para 100 personas.", 900000],
      ["Taller de video comunitario", "Introducción a la realización de piezas audiovisuales con celular.", 220000],
    ],
  },
  {
    slug: "fotografia-palmar",
    nombre: "Fotografía Palmar",
    disciplina: "audiovisual",
    municipio: "pivijay",
    zona: "rural",
    descripcion:
      "DATOS DE EJEMPLO — Archivo fotográfico y retrato documental de la vida rural del Magdalena.",
    biografia:
      "Perfil de demostración. Fotografía Palmar es un estudio ficticio de fotografía documental. La ficha muestra cómo se presenta un portafolio y una oferta de servicios de registro y memoria.",
    servicios: [
      ["Retrato documental", "Sesión de retrato en locación con entrega digital editada.", 250000],
      ["Registro de eventos comunitarios", "Cobertura fotográfica de encuentros, ferias y celebraciones.", 600000],
    ],
  },
  {
    slug: "diseno-del-caribe",
    nombre: "Diseño del Caribe",
    disciplina: "diseno-y-moda",
    municipio: "santa-marta",
    zona: "urbana",
    descripcion:
      "DATOS DE EJEMPLO — Marca de diseño que trabaja con textiles, tintes naturales y saberes locales.",
    biografia:
      "Perfil de demostración. Diseño del Caribe es una marca ficticia de indumentaria y objetos. Su ficha ilustra la comunicación de una propuesta de diseño sostenible y producción colaborativa.",
    servicios: [
      ["Camisa de lino con bordado", "Prenda de edición limitada con bordado hecho a mano.", 210000],
      ["Consultoría de identidad visual", "Acompañamiento para emprendimientos culturales y creativos.", 750000],
    ],
  },
  {
    slug: "ceramica-de-los-vientos",
    nombre: "Cerámica de los Vientos",
    disciplina: "artesanias-y-oficios",
    municipio: "sitionuevo",
    zona: "rural",
    descripcion:
      "DATOS DE EJEMPLO — Alfarería de baja temperatura y piezas rituales inspiradas en la ciénaga.",
    biografia:
      "Perfil de demostración. Cerámica de los Vientos es un taller ficticio. La ficha sirve para ejemplificar la descripción de técnicas, materiales y tiempos de producción de una artesanía.",
    servicios: [
      ["Juego de tazas de autor", "Cuatro tazas de gres con esmalte en tonos cálidos.", 160000],
      ["Experiencia de torno", "Clase introductoria de torno alfarero para dos personas.", 190000],
    ],
  },
  {
    slug: "danza-del-sol",
    nombre: "Danza del Sol",
    disciplina: "danza",
    municipio: "fundacion",
    zona: "urbana",
    descripcion:
      "DATOS DE EJEMPLO — Grupo de danza contemporánea con raíces en los bailes del Caribe colombiano.",
    biografia:
      "Perfil de demostración. Danza del Sol es una agrupación ficticia. Ilustra cómo se presenta una propuesta de formación, creación y circulación escénica en el departamento.",
    servicios: [
      ["Obra de danza contemporánea", "Pieza de 35 minutos para teatros, colegios y espacios alternativos.", 1500000],
      ["Taller de movimiento consciente", "Sesión para grupos de hasta 25 personas.", 280000],
    ],
  },
  {
    slug: "cocina-de-la-ribera",
    nombre: "Cocina de la Ribera",
    disciplina: "gastronomia",
    municipio: "el-banco",
    zona: "rural",
    descripcion:
      "DATOS DE EJEMPLO — Cocina tradicional del río Magdalena con pescado de escama, plátano y coco.",
    biografia:
      "Perfil de demostración. Cocina de la Ribera es un emprendimiento ficticio de gastronomía. La ficha muestra la puesta en valor de recetas familiares y el abastecimiento de productos locales.",
    servicios: [
      ["Almuerzo ribereño", "Menú de pescado, patacón, arroz de coco y bebida tradicional.", 55000],
      ["Ruta gastronómica del río", "Recorrido por mercados y cocinas de la ribera con degustaciones.", 180000],
    ],
  },
  {
    slug: "editorial-rio-de-palabras",
    nombre: "Editorial Río de Palabras",
    disciplina: "literatura-y-oralidad",
    municipio: "santa-marta",
    zona: "urbana",
    descripcion:
      "DATOS DE EJEMPLO — Editorial independiente de poesía, crónica y literatura infantil del Caribe.",
    biografia:
      "Perfil de demostración. Editorial Río de Palabras es un sello ficticio. Ejemplifica cómo un proyecto editorial puede presentar su catálogo, sus procesos de edición y sus servicios de formación.",
    servicios: [
      ["Libro de crónicas del Magdalena", "Antología ilustrada de crónicas breves, edición de ejemplo.", 65000],
      ["Taller de edición independiente", "Sesiones sobre corrección, diseño y producción de libros.", 350000],
    ],
  },
  {
    slug: "aracataca-viva",
    nombre: "Aracataca Viva",
    disciplina: "patrimonio-y-memoria",
    municipio: "aracataca",
    zona: "urbana",
    destacado: true,
    descripcion:
      "DATOS DE EJEMPLO — Colectivo de memoria que documenta oficios, relatos y paisajes culturales de Aracataca.",
    biografia:
      "Perfil de demostración. Aracataca Viva es un colectivo ficticio de patrimonio y memoria. En un perfil real se detallarían sus investigaciones, archivos comunitarios y acciones de divulgación.",
    servicios: [
      ["Ruta de memoria barrial", "Recorrido guiado por oficios y relatos de un barrio de ejemplo.", 40000],
      ["Taller de historia oral", "Herramientas para entrevistar y archivar memorias comunitarias.", 250000],
    ],
  },
  {
    slug: "madera-y-mangle",
    nombre: "Madera y Mangle",
    disciplina: "artesanias-y-oficios",
    municipio: "pueblo-viejo",
    zona: "rural",
    descripcion:
      "DATOS DE EJEMPLO — Carpintería artesanal y objetos de madera recuperada en la Ciénaga Grande.",
    biografia:
      "Perfil de demostración. Madera y Mangle es un taller ficticio. Su ficha muestra el vínculo entre oficio, paisaje y aprovechamiento responsable de materiales.",
    servicios: [
      ["Tabla de madera recuperada", "Pieza única terminada con aceite natural.", 140000],
      ["Taller de carpintería básica", "Construcción de un objeto pequeño en una jornada.", 210000],
    ],
  },
  {
    slug: "voz-de-la-cienaga",
    nombre: "Voz de la Ciénaga",
    disciplina: "audiovisual",
    municipio: "cienaga",
    zona: "urbana",
    descripcion:
      "DATOS DE EJEMPLO — Podcast y productora sonora que cuenta historias de la ciénaga y sus gentes.",
    biografia:
      "Perfil de demostración. Voz de la Ciénaga es un proyecto ficticio de audio. Ejemplifica la producción de podcast, la grabación de campo y la capacitación de comunidades en narrativa sonora.",
    servicios: [
      ["Producción de podcast", "Diseño sonoro, grabación y edición de una serie de cuatro capítulos.", 1800000],
      ["Taller de narrativa sonora", "Formación básica en guion, grabación y edición de audio.", 300000],
    ],
  },
  {
    slug: "golpe-de-calle",
    nombre: "Golpe de Calle",
    disciplina: "danza",
    municipio: "santa-marta",
    zona: "urbana",
    descripcion:
      "DATOS DE EJEMPLO — Colectivo de danza urbana y cultura hip hop con procesos de base comunitaria.",
    biografia:
      "Perfil de demostración. Golpe de Calle es un colectivo ficticio. Su ficha sirve para presentar batallas, exhibiciones y procesos pedagógicos de danza urbana.",
    servicios: [
      ["Exhibición de danza urbana", "Muestra de 30 minutos con música y participación del público.", 850000],
      ["Taller de breaking para jóvenes", "Ciclo de cuatro sesiones introductorias.", 160000],
    ],
  },
  {
    slug: "tejido-de-palma",
    nombre: "Tejido de Palma",
    disciplina: "artesanias-y-oficios",
    municipio: "remolino",
    zona: "rural",
    descripcion:
      "DATOS DE EJEMPLO — Cooperativa de tejedoras de palma que produce sombreros, bolsos y piezas utilitarias.",
    biografia:
      "Perfil de demostración. Tejido de Palma es una cooperativa ficticia. La ficha ejemplifica una organización de base que comercializa artesanía y ofrece experiencias de aprendizaje.",
    servicios: [
      ["Sombrero tejido a mano", "Sombrero de palma con cinta y acabados artesanales.", 95000],
      ["Visita a taller de tejido", "Recorrido demostrativo y práctica inicial de tejido.", 50000],
    ],
  },
  {
    slug: "paisaje-en-la-mesa",
    nombre: "Paisaje en la Mesa",
    disciplina: "gastronomia",
    municipio: "aracataca",
    zona: "rural",
    descripcion:
      "DATOS DE EJEMPLO — Proyecto de cocina de temporada que interpreta el paisaje bananero.",
    biografia:
      "Perfil de demostración. Paisaje en la Mesa es un proyecto ficticio de gastronomía. Su ejemplo conecta la cocina con la producción agrícola y el relato del territorio.",
    servicios: [
      ["Experiencia de mesa larga", "Almuerzo de temporada para grupos, con relato de productores.", 160000],
      ["Cata de frutas del trópico", "Recorrido de sabores y preparaciones con frutas locales.", 70000],
    ],
  },
  {
    slug: "titeres-del-camino",
    nombre: "Títeres del Camino",
    disciplina: "teatro-y-circo",
    municipio: "algarrobo",
    zona: "rural",
    descripcion:
      "DATOS DE EJEMPLO — Teatro de títeres itinerante para niños, niñas y familias del Magdalena.",
    biografia:
      "Perfil de demostración. Títeres del Camino es una compañía ficticia de teatro. La ficha muestra cómo se comunica una obra, sus requerimientos técnicos y sus servicios de formación.",
    servicios: [
      ["Obra de títeres familiar", "Función de 45 minutos para espacios abiertos o cerrados.", 700000],
      ["Taller de construcción de títeres", "Creación de títeres con materiales reutilizados.", 200000],
    ],
  },
  {
    slug: "museo-vivo-del-banano",
    nombre: "Museo Vivo del Banano",
    disciplina: "patrimonio-y-memoria",
    municipio: "zona-bananera",
    zona: "rural",
    descripcion:
      "DATOS DE EJEMPLO — Museo comunitario sobre la memoria agrícola y social de la zona bananera.",
    biografia:
      "Perfil de demostración. Museo Vivo del Banano es un museo ficticio. Su ficha ilustra la divulgación de colecciones, recorridos y programas educativos de un espacio de memoria.",
    servicios: [
      ["Recorrido museográfico", "Visita guiada de 60 minutos por una exposición de ejemplo.", 30000],
      ["Taller para instituciones educativas", "Actividad pedagógica sobre memoria y paisaje bananero.", 180000],
    ],
  },
  {
    slug: "compania-rio-de-sombras",
    nombre: "Compañía Río de Sombras",
    disciplina: "teatro-y-circo",
    municipio: "el-banco",
    zona: "urbana",
    descripcion:
      "DATOS DE EJEMPLO — Teatro de sala y calle que adapta relatos del río Magdalena.",
    biografia:
      "Perfil de demostración. Compañía Río de Sombras es una agrupación ficticia de teatro. La ficha muestra la presentación de una obra, la ficha técnica y los servicios de mediación.",
    servicios: [
      ["Obra de teatro río", "Puesta en escena de 50 minutos para público general.", 1300000],
      ["Taller de actuación", "Laboratorio de creación escénica para jóvenes.", 260000],
    ],
  },
  {
    slug: "gestion-creativa-del-norte",
    nombre: "Gestión Creativa del Norte",
    disciplina: "gestion-cultural",
    municipio: "santa-marta",
    zona: "urbana",
    descripcion:
      "DATOS DE EJEMPLO — Oficina de proyectos que conecta economía creativa, turismo y comunidades.",
    biografia:
      "Perfil de demostración. Gestión Creativa del Norte es una oficina ficticia. Ilustra servicios de consultoría, circulación de artistas y articulación de redes culturales.",
    servicios: [
      ["Consultoría en economía creativa", "Diagnóstico y hoja de ruta para emprendimientos culturales.", 900000],
      ["Circulación de artistas", "Gestión de gira y presentaciones en municipios del Magdalena.", null],
    ],
  },
  {
    slug: "casa-del-tejido-ancestral",
    nombre: "Casa del Tejido Ancestral",
    disciplina: "artesanias-y-oficios",
    municipio: "sabanas-de-san-angel",
    zona: "rural",
    descripcion:
      "DATOS DE EJEMPLO — Escuela-taller de tejido en fibras naturales y memoria de los Montes de María.",
    biografia:
      "Perfil de demostración. Casa del Tejido Ancestral es una escuela ficticia. La ficha ejemplifica la transmisión de saberes, la producción artesanal y la venta directa sin intermediarios.",
    servicios: [
      ["Bolso tejido en caña", "Pieza de uso diario tejida a mano en fibras naturales.", 130000],
      ["Taller de tejido para principiantes", "Jornada de tres horas con materiales incluidos.", 90000],
    ],
  },
];

const fechaBase = new Date("2026-02-15T12:00:00.000Z").getTime();

export const PERFILES_DEMO: Perfil[] = semillas.map((semilla, index) => {
  const disciplina = DISCIPLINAS.find((d) => d.slug === semilla.disciplina) ?? DISCIPLINAS[0];
  const municipio = MUNICIPIOS.find((m) => m.slug === semilla.municipio) ?? MUNICIPIOS[0];
  const servicios: Servicio[] = semilla.servicios.map(([titulo, descripcion, precio], i) => ({
    id: `demo-servicio-${index + 1}-${i + 1}`,
    titulo,
    descripcion,
    precio,
    moneda: "COP",
  }));

  return {
    id: `demo-perfil-${String(index + 1).padStart(2, "0")}`,
    slug: semilla.slug,
    nombre: semilla.nombre,
    disciplina,
    municipio,
    zona: semilla.zona,
    descripcion: semilla.descripcion,
    biografia: semilla.biografia,
    foto: null,
    telefono: null,
    whatsapp: null,
    email: `contacto@${semilla.slug}.example`,
    instagram: null,
    facebook: null,
    web: "https://example.com/macondo-digital",
    estado: semilla.estado ?? "aprobado",
    destacado: Boolean(semilla.destacado),
    esEjemplo: true,
    aceptaDatos: true,
    servicios,
    galeria: [],
    createdAt: new Date(fechaBase - index * 86400000).toISOString(),
  };
});

export const PERFILES_DESTACADOS_DEMO = PERFILES_DEMO.filter((p) => p.destacado);

export function buscarPerfilDemo(slug: string) {
  return PERFILES_DEMO.find((p) => p.slug === slug);
}
