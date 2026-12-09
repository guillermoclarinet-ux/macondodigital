export interface HitoCentenario {
  anio: string;
  titulo: string;
  texto: string;
  lugar?: string;
}

export interface PuntoRuta {
  slug: string;
  nombre: string;
  lat: number;
  lng: number;
  descripcion: string;
  etiqueta: string;
}

export interface CronicSonora {
  id: string;
  titulo: string;
  descripcion: string;
  audio: string;
  duracion: string;
  transcripcion: string;
}

export interface FichaPatrimonio {
  id: string;
  titulo: string;
  categoria: string;
  descripcion: string;
  icono: string;
  color: string;
}

export const HITOS: HitoCentenario[] = [
  {
    anio: "1927",
    titulo: "Nace en Aracataca",
    lugar: "Aracataca, Magdalena",
    texto:
      "Gabriel García Márquez nace el 6 de marzo de 1927. Su infancia transcurre en la casa de sus abuelos, entre relatos familiares, un pueblo de calles de tierra y el paisaje bananero que más tarde marcaría su imaginación.",
  },
  {
    anio: "1928",
    titulo: "La memoria de las bananeras",
    lugar: "Ciénaga, Magdalena",
    texto:
      "La masacre de las bananeras, ocurrida en 1928 en el territorio de la zona bananera, queda en la memoria colectiva del Caribe colombiano. Décadas después, ese hecho histórico reaparece en la literatura del Nobel.",
  },
  {
    anio: "1940s",
    titulo: "El oficio de contar",
    lugar: "Barranquilla y la Costa Caribe",
    texto:
      "En su juventud se forma como periodista y trabaja en medios de la Costa Caribe y Bogotá. La crónica, la entrevista y la observación de la vida cotidiana se convierten en herramientas centrales de su escritura.",
  },
  {
    anio: "1955",
    titulo: "Relato de un náufrago",
    lugar: "Bogotá",
    texto:
      "El diario El Espectador publica, por entregas, el relato construido a partir del testimonio de Luis Alejandro Velasco, un marinero que sobrevivió diez días a la deriva. El episodio deja una huella profunda en su relación con el periodismo.",
  },
  {
    anio: "1967",
    titulo: "Cien años de soledad",
    lugar: "Buenos Aires",
    texto:
      "La novela aparece publicada por Sudamericana. Macondo, la familia Buendía y el Caribe imaginado se convierten en una de las obras más leídas de la literatura en español y en una puerta de entrada al realismo mágico.",
  },
  {
    anio: "1982",
    titulo: "Premio Nobel de Literatura",
    lugar: "Estocolmo",
    texto:
      "La Academia Sueca reconoce su obra. El Nobel amplía la circulación internacional de la literatura latinoamericana y convierte a Macondo en un imaginario compartido por lectores de todo el mundo.",
  },
  {
    anio: "2014",
    titulo: "Muere en Ciudad de México",
    lugar: "Ciudad de México",
    texto:
      "Gabriel García Márquez fallece el 17 de abril de 2014. Su obra sigue viva en lectores, bibliotecas, aulas, adaptaciones y proyectos culturales que encuentran en Macondo una forma de nombrar el Caribe.",
  },
  {
    anio: "2027",
    titulo: "Un centenario para leer el territorio",
    lugar: "Magdalena, Colombia",
    texto:
      "A cien años de su nacimiento, Macondo Digital propone una ruta cultural interpretativa por el Magdalena: no una biografía oficial, sino una invitación a leer el territorio a través de sus oficios, sus voces y sus paisajes.",
  },
];

export const RUTA_CENTENARIO: PuntoRuta[] = [
  {
    slug: "aracataca",
    nombre: "Aracataca",
    lat: 10.5917,
    lng: -74.1875,
    etiqueta: "Punto de partida",
    descripcion:
      "Casa natal, estación del tren y calles que alimentaron el imaginario de Macondo. Aquí comienza la ruta interpretativa.",
  },
  {
    slug: "cienaga",
    nombre: "Ciénaga",
    lat: 11.0069,
    lng: -74.2478,
    etiqueta: "Memoria bananera",
    descripcion:
      "La ciénaga grande y la memoria del movimiento bananero de 1928. Un territorio de agua, tambores y memoria social.",
  },
  {
    slug: "fundacion",
    nombre: "Fundación",
    lat: 10.5167,
    lng: -74.1833,
    etiqueta: "Paisaje bananero",
    descripcion:
      "Municipio de la zona bananera, atravesado por la historia del ferrocarril, las fincas y las migraciones del Caribe.",
  },
  {
    slug: "santa-marta",
    nombre: "Santa Marta",
    lat: 11.2404,
    lng: -74.199,
    etiqueta: "Puerto y ciudad",
    descripcion:
      "Ciudad caribeña de puerto, comercio y vida cultural. Punto de conexión entre el mar, la Sierra y la zona bananera.",
  },
  {
    slug: "el-banco",
    nombre: "El Banco",
    lat: 9.0,
    lng: -73.975,
    etiqueta: "Ribera del Magdalena",
    descripcion:
      "La ribera del río Magdalena como archivo de oralidad, música y oficios. Cierre de la ruta por el sur del departamento.",
  },
];

export const CRONICAS: CronicSonora[] = [
  {
    id: "rio",
    titulo: "El río que guarda nombres",
    descripcion:
      "Paisaje sonoro de agua y cuerdas para acompañar una crónica sobre la memoria ribereña del Magdalena.",
    audio: "/audio/rio-magdalena.wav",
    duracion: "0:30",
    transcripcion:
      "El río no solo transporta agua: también carga nombres. Nombres de pueblos que se saludan desde la otra orilla, de oficios que aprendieron a leer el nivel del agua, de canciones que se cantan mientras se rema. Esta pieza es una invitación a escuchar ese archivo vivo y a preguntarnos qué historias seguirán navegando cuando bajemos la guardia.",
  },
  {
    id: "tambores",
    titulo: "Tambores al atardecer",
    descripcion:
      "Pulso de tambora y llamados para imaginar una tarde de encuentro comunitario en el Caribe.",
    audio: "/audio/tambores-cienaga.wav",
    duracion: "0:28",
    transcripcion:
      "Cuando cae la tarde, la calle se convierte en salón. Un tambor marca la entrada, otro responde, y la gente se reúne sin necesidad de invitación. La música no es un adorno de la vida social: es una forma de organizar el tiempo, recordar a los mayores y abrir espacio para que bailen quienes vienen llegando.",
  },
  {
    id: "mariposas",
    titulo: "Mariposas sobre el banano",
    descripcion:
      "Melodía luminosa de marimba para evocar el paisaje bananero y su imaginario literario.",
    audio: "/audio/mariposas-aracataca.wav",
    duracion: "0:32",
    transcripcion:
      "Hay paisajes que se vuelven palabra. La sombra larga de las hojas de banano, el calor del mediodía, un pueblo que escucha el tren desde lejos. Esta pieza propone un recorrido imaginario por esos lugares donde la realidad cotidiana y el asombro conviven sin pedir permiso.",
  },
];

export const PATRIMONIO: FichaPatrimonio[] = [
  {
    id: "cumbia",
    titulo: "Cumbia y tambores del Caribe",
    categoria: "Música y danza",
    descripcion:
      "Ritmos de tambor, llamados y coreografías que articulan fiestas, procesos de formación y memoria comunitaria en el Caribe colombiano.",
    icono: "drum",
    color: "coral",
  },
  {
    id: "vallenato",
    titulo: "Vallenato tradicional",
    categoria: "Música",
    descripcion:
      "Expresión musical inscrita por la UNESCO en la Lista Representativa del Patrimonio Cultural Inmaterial de la Humanidad en 2015. En el Magdalena vive en parrandas, escuelas y festivales.",
    icono: "wave",
    color: "sun",
  },
  {
    id: "oralidad",
    titulo: "Oralidad campesina y ribereña",
    categoria: "Palabra y memoria",
    descripcion:
      "Décimas, relatos, consejos y formas de contar que se transmiten entre generaciones y guardan la memoria de la vida rural y de los ríos.",
    icono: "quote",
    color: "sky",
  },
  {
    id: "cocina",
    titulo: "Cocina del banano, el río y el mar",
    categoria: "Saberes gastronómicos",
    descripcion:
      "Preparaciones que combinan productos del mar, el río y la zona bananera: pescados, plátano, coco, tubérculos y frutas de temporada.",
    icono: "food",
    color: "leaf",
  },
  {
    id: "oficios",
    titulo: "Oficios del totumo, la madera y la fibra",
    categoria: "Artesanías y oficios",
    descripcion:
      "Técnicas de talla, tejido y modelado que transforman materiales locales en objetos de uso cotidiano, piezas rituales y productos con identidad territorial.",
    icono: "pot",
    color: "clay",
  },
  {
    id: "fiestas",
    titulo: "Fiestas patronales y carnavales",
    categoria: "Vida ceremonial",
    descripcion:
      "Celebraciones comunitarias que reúnen música, danza, gastronomía y organización barrial, y que son espacios clave para la transmisión de saberes.",
    icono: "mask",
    color: "mango",
  },
];

export const NOTA_CENTENARIO =
  "Este módulo es una interpretación cultural y educativa elaborada para Macondo Digital. No es una ruta oficial, no sustituye los inventarios de patrimonio y no representa la voluntad de la familia o herederos de Gabriel García Márquez. Las fichas de patrimonio son introductorias y deben contrastarse con fuentes especializadas.";
