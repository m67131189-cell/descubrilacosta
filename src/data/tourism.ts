import asset0 from "@/assets/ajo-muelle.webp.asset.json";
import asset1 from "@/assets/carabela.webp.asset.json";
import asset2 from "@/assets/woods.webp.asset.json";
import asset3 from "@/assets/lucila.webp.asset.json";
import asset4 from "@/assets/faro.webp.asset.json";
import asset5 from "@/assets/east.webp.asset.json";
import asset6 from "@/assets/brochure.webp.asset.json";
import asset7 from "@/assets/camino.webp.asset.json";
import asset8 from "@/assets/coast.webp.asset.json";
import asset9 from "@/assets/food.webp.asset.json";
import asset10 from "@/assets/clemente-muelle.webp.asset.json";
import asset11 from "@/assets/santa-muelle.webp.asset.json";
import asset12 from "@/assets/sabores.webp.asset.json";
import asset13 from "@/assets/map.webp.asset.json";
import asset14 from "@/assets/cafe.webp.asset.json";
import { establishments } from "./establishments";

export interface TourismItem {
  name: string;
  slug: string;
  description: string;
  image: string;
  category: string;
  locality?: string;
  url?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  source?: string;
}
export const images = {
  "ajo-muelle": asset0.url,
  carabela: asset1.url,
  woods: asset2.url,
  lucila: asset3.url,
  faro: asset4.url,
  east: asset5.url,
  brochure: asset6.url,
  camino: asset7.url,
  coast: asset8.url,
  food: asset9.url,
  "clemente-muelle": asset10.url,
  "santa-muelle": asset11.url,
  sabores: asset12.url,
  map: asset13.url,
  cafe: asset14.url,
};
export const localities: TourismItem[] = [
  {
    name: "San Clemente del Tuyú",
    description:
      "La primera playa del distrito. Biodiversidad, Punta Rasa, puerto artesanal y propuestas para disfrutar en familia.",
    slug: "san-clemente",
    image: images["coast"],
    category: "Localidades",
    locality: "San Clemente del Tuyú",
  },
  {
    name: "Las Toninas",
    description:
      "Playas, médanos y un ambiente tranquilo. Artesanos y el Parque Temático y Religioso Laberinto Las Toninas.",
    slug: "las-toninas",
    image: images["camino"],
    category: "Localidades",
    locality: "Las Toninas",
  },
  {
    name: "Costa Chica",
    description:
      "Espacios naturales para caminatas, paseos en bicicleta y descanso, muy cerca de las localidades vecinas.",
    slug: "costa-chica",
    image: images["coast"],
    category: "Localidades",
    locality: "Costa Chica",
  },
  {
    name: "Santa Teresita",
    description:
      "La Carabela Santa María, el muelle de pesca, el Camino del Jagüel y una amplia propuesta comercial.",
    slug: "santa-teresita",
    image: images["carabela"],
    category: "Localidades",
    locality: "Santa Teresita",
  },
  {
    name: "Mar del Tuyú",
    description:
      "Cabecera del Partido de La Costa, con urbanización apacible, edificios emblemáticos y muelle de pesca.",
    slug: "mar-del-tuyu",
    image: images["santa-muelle"],
    category: "Localidades",
    locality: "Mar del Tuyú",
  },
  {
    name: "Costa del Este",
    description:
      "La playa del millón de pinos: calles tranquilas, bosque, reserva y paseos comerciales con gastronomía.",
    slug: "costa-del-este",
    image: images["east"],
    category: "Localidades",
    locality: "Costa del Este",
  },
  {
    name: "Aguas Verdes",
    description:
      "Un espacio agreste e íntimo, con playas amplias, caminatas y propuestas para disfrutar de la tranquilidad.",
    slug: "aguas-verdes",
    image: images["woods"],
    category: "Localidades",
    locality: "Aguas Verdes",
  },
  {
    name: "La Lucila del Mar",
    description:
      "Pinares, construcciones pintorescas y tranquilidad junto al mar. Paseos y descanso en contacto con lo natural.",
    slug: "lucila-del-mar",
    image: images["lucila"],
    category: "Localidades",
    locality: "La Lucila del Mar",
  },
  {
    name: "Costa Azul",
    description:
      "Un balneario apacible entre Lucila del Mar y San Bernardo, con su propia identidad comercial y costera.",
    slug: "costa-azul",
    image: images["coast"],
    category: "Localidades",
    locality: "Costa Azul",
  },
  {
    name: "San Bernardo del Tuyú",
    description:
      "Gastronomía, espectáculos, vida nocturna y la Fiesta Nacional del Sol y la Familia.",
    slug: "san-bernardo",
    image: images["coast"],
    category: "Localidades",
    locality: "San Bernardo del Tuyú",
  },
  {
    name: "Mar de Ajó",
    description:
      "Playas amplias, historias de naufragios, un extenso centro comercial y su emblemático muelle.",
    slug: "mar-de-ajo",
    image: images["ajo-muelle"],
    category: "Localidades",
    locality: "Mar de Ajó",
  },
  {
    name: "Nueva Atlantis",
    description:
      "Pinares, amplias playas y propuestas para amantes del camping, los deportes y la vida al aire libre.",
    slug: "nueva-atlantis",
    image: images["woods"],
    category: "Localidades",
    locality: "Nueva Atlántis",
  },
  {
    name: "Punta Médanos",
    description:
      "Altos médanos, bosque y la postal de su faro. Paisajes abiertos para descubrir el sur del distrito.",
    slug: "punta-medanos",
    image: images["faro"],
    category: "Localidades",
    locality: "Punta Médanos",
  },
  {
    name: "Costa Esmeralda",
    description:
      "Entorno natural, barrio residencial y Golf Club de 18 hoyos, en el extremo sur de La Costa.",
    slug: "costa-esmeralda",
    image: images["camino"],
    category: "Localidades",
    locality: "Costa Esmeralda",
  },
];
export const official = "https://lacosta.tur.ar";
export const experiences: TourismItem[] = [
  {
    name: "Playas y naturaleza",
    slug: "playas-y-naturaleza",
    description: "El mar abierto, playas amplias y bosques para volver a conectar con lo natural.",
    image: images.coast,
    category: "Experiencias",
  },
  {
    name: "Deportes y aventura",
    slug: "deportes-y-aventura",
    description: "Descubrí las propuestas deportivas y al aire libre de nuestras localidades.",
    image: images["ajo-muelle"],
    category: "Experiencias",
  },
  {
    name: "Actividades familiares",
    slug: "actividades-familiares",
    description: "Paseos, naturaleza y momentos para compartir en familia.",
    image: images.lucila,
    category: "Experiencias",
  },
  {
    name: "Turismo cultural",
    slug: "turismo-cultural",
    description: "Historias, patrimonio y espacios que cuentan la identidad de La Costa.",
    image: images.carabela,
    category: "Experiencias",
  },
  {
    name: "Paseos y recorridos",
    slug: "paseos-y-recorridos",
    description: "Muelles, paisajes y caminos para descubrir a tu propio ritmo.",
    image: images["santa-muelle"],
    category: "Experiencias",
  },
  {
    name: "Pesca deportiva",
    slug: "pesca-deportiva",
    description: "La tradición de la pesca, junto al mar y en los muelles costeros.",
    image: images["clemente-muelle"],
    category: "Experiencias",
  },
  {
    name: "Actividades al aire libre",
    slug: "aire-libre",
    description: "Pinares, senderos y paseos en contacto con la naturaleza.",
    image: images.woods,
    category: "Experiencias",
  },
  {
    name: "Turismo gastronómico",
    slug: "experiencias-gastronomicas",
    description: "Sabores del Tuyú, cocina local y encuentros alrededor de la mesa.",
    image: images.food,
    category: "Experiencias",
    url: official + "/saboresdeltuyu/",
  },
  {
    name: "Bienestar y descanso",
    slug: "bienestar-y-descanso",
    description: "La tranquilidad del bosque y el sonido del mar para hacer una pausa.",
    image: images.east,
    category: "Experiencias",
  },
  {
    name: "Turismo accesible",
    slug: "turismo-accesible",
    description:
      "Consultá información oficial sobre accesibilidad turística y propuestas disponibles.",
    image: images["clemente-muelle"],
    category: "Experiencias",
    url: official + "/accesibilidad-turistica/",
  },
  {
    name: "Visitas guiadas",
    slug: "visitas-guiadas",
    description: "Consultá los recorridos y propuestas vigentes de Turismo La Costa.",
    image: images.camino,
    category: "Experiencias",
    url: official + "/",
  },
];
export const attractions: TourismItem[] = [
  {
    name: "Muelle de Santa Teresita",
    slug: "muelle-santa-teresita",
    description: "Un balcón al mar y una de las postales emblemáticas de Santa Teresita.",
    image: images["santa-muelle"],
    category: "Atractivos turísticos",
    locality: "Santa Teresita",
  },
  {
    name: "Carabela Santa María",
    slug: "carabela-santa-maria",
    description:
      "La réplica de la Carabela Santa María es parte del patrimonio y la identidad de Santa Teresita.",
    image: images.carabela,
    category: "Cultura y museos",
    locality: "Santa Teresita",
  },
  {
    name: "Muelle de Mar de Ajó",
    slug: "muelle-mar-de-ajo",
    description:
      "El emblemático muelle de Mar de Ajó, un encuentro con el mar y la tradición pesquera.",
    image: images["ajo-muelle"],
    category: "Atractivos turísticos",
    locality: "Mar de Ajó",
  },
  {
    name: "Bosques de Costa del Este",
    slug: "bosques-costa-del-este",
    description:
      "La playa del millón de pinos. Calles tranquilas, bosque y paseos en contacto con lo natural.",
    image: images.east,
    category: "Playas y balnearios",
    locality: "Costa del Este",
  },
  {
    name: "Punta Rasa",
    slug: "punta-rasa",
    description: "Biodiversidad y paisajes abiertos en el extremo norte del Partido de La Costa.",
    image: images.coast,
    category: "Atractivos turísticos",
    locality: "San Clemente del Tuyú",
  },
  {
    name: "Faro San Antonio",
    slug: "faro-san-antonio",
    description:
      "Consultá la información oficial y las condiciones de visita antes de organizar tu recorrido.",
    image: images.coast,
    category: "Atractivos turísticos",
    locality: "San Clemente del Tuyú",
  },
  {
    name: "Punta Médanos",
    slug: "punta-medanos",
    description: "Altos médanos, bosque y la postal de su faro en el sur del distrito.",
    image: images.faro,
    category: "Atractivos turísticos",
    locality: "Punta Médanos",
  },
];
export const mapCategories = [
  "Localidades",
  "Playas y balnearios",
  "Restaurantes y gastronomía",
  "Alojamientos",
  "Actividades y excursiones",
  "Atractivos turísticos",
  "Cultura y museos",
  "Comercios y servicios",
  "Oficinas de turismo",
  "Servicios de emergencia",
];
export const directoryCategories: Record<string, string[]> = {
  balnearios: ["Balnearios"],
  agencias: ["Agencias de viajes"],
  gastronomia: [
    "Restaurantes",
    "Cafeterías",
    "Bares",
    "Heladerías",
    "Parrillas",
    "Cervecerías",
    "Gastronomía regional",
  ],
  alojamientos: [
    "Hoteles",
    "Cabañas",
    "Apart hoteles",
    "Hostels",
    "Campings",
    "Alquileres temporarios",
    "Complejos turísticos",
    "Inmobiliarias",
  ],
  "comercios-y-servicios": [
    "Comercios",
    "Emprendimientos",
    "Servicios profesionales",
    "Alquileres y excursiones",
    "Actividades recreativas",
    "Servicios para turistas",
  ],
};
export const directoryLinks: Record<string, string> = {
  Restaurantes: official + "/restaurantes/",
  Cafeterías: official + "/cafeterias/",
  "Gastronomía regional": official + "/saboresdeltuyu/",
  Hoteles: official + "/a-hoteles/",
  Cabañas: official + "/hoteleria/",
  "Apart hoteles": official + "/hoteleria/",
  Campings: official + "/a-campings/",
  Balnearios: official + "/a-balnearios/",
  "Agencias de viajes": official + "/a-agencias/",
  Inmobiliarias: official + "/a-inmobiliarias/",
  "Alquileres temporarios": official + "/a-inmobiliarias/",
  "Servicios para turistas": official + "/servicios/",
  "Alquileres y excursiones": official + "/a-agencias/",
};
export const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export const searchItems = (query: string, category = "Todas") =>
  [...localities, ...experiences, ...attractions, ...establishments].filter(
    (item) =>
      (category === "Todas" || item.category === category) &&
      normalize(item.name + " " + item.description + " " + (item.locality ?? "")).includes(
        normalize(query),
      ),
  );
