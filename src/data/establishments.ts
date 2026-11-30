export interface Establishment {
  name: string;
  slug: string;
  description: string;
  image: string;
  category: string;
  locality: string;
  address: string;
  phone?: string | undefined;
  website?: string | undefined;
  instagram?: string | undefined;
  facebook?: string | undefined;
  email?: string | undefined;
  subcategory?: string | undefined;
  notes?: string | undefined;
  whatsapp?: string | undefined;
  source: string;
  directory: string;
}
import { officialRows } from "./official-directory.generated";
export const officialBase = "https://lacosta.tur.ar/";
export const directoryOf = (file: string) =>
  file === "a-balnearios"
    ? "balnearios"
    : file === "a-agencias"
      ? "agencias"
      : file === "a-hoteles" || file === "a-campings"
        ? "alojamientos"
        : "gastronomia";
export const establishments: Establishment[] = officialRows.map((r) => ({
  name: r.n,
  slug: r.s,
  description: `${r.sub ? r.sub + " · " : ""}${r.c} de ${r.l} publicado en el directorio oficial de Turismo La Costa.`,
  image: "",
  category: r.c,
  subcategory: r.sub,
  locality: r.l,
  address: r.a,
  phone: r.p,
  email: r.e,
  website: r.w,
  instagram: r.ig,
  facebook: r.fb,
  whatsapp: r.wa,
  notes: r.x,
  source: officialBase + r.f + "/",
  directory: directoryOf(r.f),
}));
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
