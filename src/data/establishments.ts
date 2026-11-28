export interface Establishment {
  name: string;
  slug: string;
  description: string;
  image: string;
  category: string;
  locality: string;
  address: string;
  phone?: string;
  website?: string;
  instagram?: string;
  whatsapp?: string;
  source: string;
  directory: string;
}
const restaurantSource = "https://lacosta.tur.ar/restaurantes/";
const hotelSource = "https://lacosta.tur.ar/a-hoteles/";
export const establishments: Establishment[] = [
  {
    name: "El Águila",
    slug: "el-aguila",
    description: "Restaurante y bar incluido en el directorio oficial de Turismo La Costa.",
    image: "",
    category: "Restaurantes",
    locality: "San Clemente del Tuyú",
    address: "Costanera N° 1729",
    phone: "2252 520858",
    instagram: "https://www.instagram.com/hotelaguiladeltuyu/",
    source: restaurantSource,
    directory: "gastronomia",
  },
  {
    name: "La Cafetería",
    slug: "la-cafeteria",
    description: "Propuesta gastronómica publicada en el listado oficial de San Clemente del Tuyú.",
    image: "",
    category: "Cafeterías",
    locality: "San Clemente del Tuyú",
    address: "Av. Naval N° 4196",
    phone: "2252 418447",
    instagram: "https://www.instagram.com/lacafeteriadesancle/",
    source: restaurantSource,
    directory: "gastronomia",
  },
  {
    name: "Center Pizza",
    slug: "center-pizza",
    description: "Establecimiento gastronómico del directorio oficial de Turismo La Costa.",
    image: "",
    category: "Restaurantes",
    locality: "San Clemente del Tuyú",
    address: "Calle 63 N° 112",
    phone: "2252 518621",
    instagram: "https://www.instagram.com/centerpizza1992",
    source: restaurantSource,
    directory: "gastronomia",
  },
  {
    name: "Pascual",
    slug: "pascual",
    description: "Propuesta gastronómica de Las Toninas publicada en el directorio oficial.",
    image: "",
    category: "Restaurantes",
    locality: "Las Toninas",
    address: "Calle 26 N° 531",
    phone: "2246 503039",
    instagram: "https://www.instagram.com/pizzeria_pascual26",
    source: restaurantSource,
    directory: "gastronomia",
  },
  {
    name: "Verace",
    slug: "verace",
    description: "Establecimiento gastronómico de Santa Teresita incluido en el listado oficial.",
    image: "",
    category: "Restaurantes",
    locality: "Santa Teresita",
    address: "Av. 32 N° 627",
    phone: "2246 537438",
    instagram: "https://www.instagram.com/verace_pizza/",
    source: restaurantSource,
    directory: "gastronomia",
  },
  {
    name: "Duke",
    slug: "duke",
    description: "Establecimiento de Santa Teresita publicado por Turismo La Costa.",
    image: "",
    category: "Restaurantes",
    locality: "Santa Teresita",
    address: "Calle 2 N° 540",
    phone: "2246 557192",
    instagram: "https://www.instagram.com/duke_santateresita/",
    source: restaurantSource,
    directory: "gastronomia",
  },
  {
    name: "Costanera Mar",
    slug: "costanera-mar",
    description:
      "Hotel incluido en el registro oficial de alojamientos de San Clemente del Tuyú. Consultá servicios, tarifas y disponibilidad directamente.",
    image: "",
    category: "Hoteles",
    locality: "San Clemente del Tuyú",
    address: "Av. Costanera Nº 2429",
    phone: "02252 521110",
    whatsapp: "5492252475147",
    website: "http://www.hotelcostaneramar.com.ar/",
    source: hotelSource,
    directory: "alojamientos",
  },
  {
    name: "Fontainebleau",
    slug: "fontainebleau",
    description:
      "Alojamiento publicado en la guía oficial de La Costa. Confirmá servicios y disponibilidad con el establecimiento.",
    image: "",
    category: "Hoteles",
    locality: "San Clemente del Tuyú",
    address: "Calle 3 Nº 2290",
    phone: "02252 421187",
    whatsapp: "5492252511950",
    website: "http://www.granhotelfontainebleau.com/",
    source: hotelSource,
    directory: "alojamientos",
  },
  {
    name: "Minerva Apart Hotel",
    slug: "minerva-apart-hotel",
    description:
      "Apart hotel incluido en el listado oficial de San Clemente del Tuyú. Contactá al prestador para organizar tu estadía.",
    image: "",
    category: "Apart hoteles",
    locality: "San Clemente del Tuyú",
    address: "Calle 3 Nº 2173",
    phone: "02252 527227",
    whatsapp: "5491153373711",
    website: "http://www.apart-hotelminerva.com/",
    source: hotelSource,
    directory: "alojamientos",
  },
];
export const tourismOffices = [
  {
    locality: "San Clemente del Tuyú",
    address: "Av. Costanera entre calles 2 y 63 sur",
    phone: "02252 423249",
  },
  { locality: "Las Toninas", address: "Av. 26 y calle 23", phone: "02246 431504" },
  {
    locality: "Santa Teresita",
    address: "Av. Costanera entre calles 39 y 40",
    phone: "02246 421383",
  },
  {
    locality: "Costa del Este",
    address: "Los Pensamientos entre Av. 3 y Av. 4",
    phone: "02257 433096",
  },
  {
    locality: "San Bernardo del Tuyú",
    address: "Av. San Bernardo y calle 19",
    phone: "02257 463027",
  },
  {
    locality: "Mar de Ajó",
    address: "Av. Costanera y Av. Libertador San Martín",
    phone: "02257 420139",
  },
];
export const directionsUrl = (address: string, locality: string) =>
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(address + ", " + locality + ", Buenos Aires, Argentina");
