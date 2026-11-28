import { localities, attractions, images, type TourismItem } from "./tourism";
const coords: [number, number][] = [
  [-36.35, -56.716667],
  [-36.483333, -56.7],
  [-36.5069, -56.695],
  [-36.543611, -56.697222],
  [-36.580556, -56.691667],
  [-36.6, -56.7],
  [-36.6364, -56.6883],
  [-36.666667, -56.666667],
  [-36.6717, -56.6786],
  [-36.7, -56.683333],
  [-36.720278, -56.687778],
  [-36.774679, -56.687642],
  [-36.876111, -56.664444],
  [-37, -56.8],
];
const sources = [
  "San_Clemente_del_Tuyú",
  "Las_Toninas",
  "Costa_Chica_(Argentina)",
  "Santa_Teresita_(Buenos_Aires)",
  "Mar_del_Tuyú",
  "Costa_del_Este_(Argentina)",
  "Aguas_Verdes_(Buenos_Aires)",
  "Lucila_del_Mar",
  "Costa_Azul_(Argentina)",
  "San_Bernardo_del_Tuyú",
  "Mar_de_Ajó",
  "Nueva_Atlantis",
  "Punta_Médanos",
  "Costa_Esmeralda",
];
const verifiedAttractions: Record<
  string,
  { latitude: number; longitude: number; address: string; source: string }
> = {
  "carabela-santa-maria": {
    latitude: -36.5443423,
    longitude: -56.6886528,
    address: "Avenida 41, Santa Teresita",
    source: "https://lacosta.tur.ar/atractivos/carabela-santa-maria/",
  },
  "muelle-mar-de-ajo": {
    latitude: -36.7102123,
    longitude: -56.6737238,
    address: "Avenida Costanera, Mar de Ajó",
    source: "https://lacosta.tur.ar/atractivos/muelle-mar-de-ajo/",
  },
  "faro-san-antonio": {
    latitude: -36.3063765,
    longitude: -56.7731072,
    address: "Camino a Termas",
    source: "https://lacosta.tur.ar/atractivos/faro-san-antonio/",
  },
  "punta-rasa": {
    latitude: -36.2956386,
    longitude: -56.7758209,
    address: "Camino a Punta Rasa, San Clemente del Tuyú",
    source: "https://lacosta.tur.ar/atractivos/reserva-punta-rasa/",
  },
  "punta-medanos": {
    latitude: -36.8829785,
    longitude: -56.674941,
    address: "Faro Punta Médanos, Buenos Aires",
    source: "https://lacosta.tur.ar/atractivos/faro-punta-medanos/",
  },
};
export const verifiedMapPoints: TourismItem[] = [
  ...localities.flatMap((item, index) => {
    const point = coords[index];
    const source = sources[index];
    return point && source
      ? [
          {
            ...item,
            latitude: point[0],
            longitude: point[1],
            source: "https://es.wikipedia.org/wiki/" + source,
          },
        ]
      : [];
  }),
  ...attractions.flatMap((item) => {
    const data = verifiedAttractions[item.slug];
    return data ? [{ ...item, ...data }] : [];
  }),
  {
    name: "Vivero Cosme Argerich",
    slug: "vivero-cosme-argerich",
    description: "Reserva municipal y espacio recreativo en San Clemente del Tuyú.",
    category: "Playas y balnearios",
    locality: "San Clemente del Tuyú",
    image: images.woods,
    address: "Calle 75, San Clemente del Tuyú",
    latitude: -36.3771973,
    longitude: -56.718841,
    source: "https://lacosta.tur.ar/atractivos/reserva-municipal-vivero-cosme-argerich/",
  },
];
export const attractionLocation = (slug: string) => verifiedAttractions[slug];
