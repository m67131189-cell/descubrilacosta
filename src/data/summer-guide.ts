import opening from "@/assets/agenda-verano-inicio.pdf.asset.json";
import eventsSource from "@/assets/agenda-verano-eventos.pdf.asset.json";
import experiencesSource from "@/assets/agenda-verano-experiencias.pdf.asset.json";
import sportsSource from "@/assets/agenda-verano-deportes.pdf.asset.json";

export const guideSources = [
  { id: "opening", title: "Presentación y eventos de diciembre", url: opening.url, filename: "AGENDA-VERANO-2027-1-1-6-1-3.pdf" },
  { id: "events", title: "Eventos de febrero y marzo, actividades y teatros", url: eventsSource.url, filename: "AGENDA-VERANO-2027-1-1-6-4-6.pdf" },
  { id: "experiences", title: "Entretenimientos, cultura, experiencias y paseos", url: experiencesSource.url, filename: "AGENDA-VERANO-2027-1-7-13.pdf" },
  { id: "sports", title: "Ferias, deportes, servicios y atención al turista", url: sportsSource.url, filename: "AGENDA-VERANO-2027-1-13-19.pdf" },
];
export type GuideKind = "event" | "activity" | "reference";
export interface GuideItem {
  name: string;
  slug: string;
  description: string;
  category: string;
  agendaCategory: string;
  kind: GuideKind;
  image: string;
  locality?: string;
  address?: string;
  dateLabel?: string;
  month?: number;
  days?: number[];
  year?: number;
  hours?: string;
  price?: string;
  free?: boolean;
  organizer?: string;
  contact?: string;
  website?: string;
  latitude?: number;
  longitude?: number;
  coordinateSource?: string;
  source: string;
  sourceTitle: string;
  sourcePage: number;
  sourceSection: string;
  guideEntry: true;
}
const slugify = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const span = (first: number, last: number) => Array.from({ length: last - first + 1 }, (_, i) => first + i);
const entries: GuideItem[] = [];
function add(name: string, locality: string, section: string, sourceId: string, page: number, kind: GuideKind, extra: Partial<GuideItem> = {}) {
  const source = guideSources.find((s) => s.id === sourceId);
  if (!source) throw new Error("Unknown guide source");
  const base = slugify(name + (locality ? "-" + locality : ""));
  const slug = entries.some((x) => x.slug === base) ? base + "-" + slugify(extra.address ?? section) : base;
  entries.push({
    name, slug, description: section + ". " + (extra.description ?? "Propuesta incluida en la Guía de Verano 2027 del Partido de La Costa."),
    category: kind === "event" ? "Eventos" : "Actividades y excursiones",
    agendaCategory: section, kind, image: "", ...(locality ? { locality } : {}),
    source: source.url + "#page=" + page, sourceTitle: source.filename, sourcePage: page,
    sourceSection: section, guideEntry: true, ...extra,
  });
}
function dated(name: string, locality: string, label: string, month: number, days: number[], source: string, page: number) {
  add(name, locality, "Eventos y Fiestas Populares", source, page, "event", { dateLabel: label, month, days, year: month === 12 ? 2026 : 2027 });
}
// The owner confirmed December 2026 and February/March 2027; PDFs print only day/month.
dated("Argentina Salsa Congress", "San Clemente del Tuyú", "4 al 8 de Diciembre", 12, span(4, 8), "opening", 3);
dated("Magico Diciembre", "San Clemente del Tuyú", "5, 6 y 19 de Diciembre", 12, [5, 6, 19], "opening", 3);
dated("Fiesta Aniversario Nueva Atlantis", "Nueva Atlantis", "5 y 6 de Diciembre", 12, [5, 6], "opening", 3);
dated("Festival La Costa Vuela", "Santa Teresita", "12 y 13 de Diciembre", 12, [12, 13], "opening", 3);
dated("Navidad en Mi Barrio", "Santa Teresita", "13 de Diciembre", 12, [13], "opening", 3);
dated("Santa Teresita CUP", "Santa Teresita", "14 al 20 de Diciembre", 12, span(14, 20), "opening", 3);
dated("Fiesta Nacional del Sol y la Familia", "San Bernardo del Tuyú", "18 al 20 de Diciembre", 12, span(18, 20), "opening", 3);
dated("Recorrido de Papa Noel", "", "22 y 23 de Diciembre", 12, [22, 23], "opening", 3);
dated("Carnavales - El ritmo y el color se apoderan de las calles", "", "8 y 9 de Febrero", 2, [8, 9], "events", 1);
dated("Eclipse Solar", "", "5 y 6 de Febrero", 2, [5, 6], "events", 1);
dated("Fiesta Aniversario Las Toninas", "Las Toninas", "20 a 22 de Febrero", 2, span(20, 22), "events", 1);
dated("Encuentro Santosvegano de Payadores", "", "26 de Febrero", 2, [26], "events", 1);
dated("San Patricio", "Santa Teresita", "20 al 22 de Marzo", 3, span(20, 22), "events", 1);
dated("Fiesta Nacional Aniversario Santa Teresita", "Santa Teresita", "26 al 28 de Marzo", 3, span(26, 28), "events", 1);
dated("Vía Crucis Viviente", "Las Toninas", "26 de Marzo", 3, [26], "events", 1);
for (const name of ["Maratones", "Ciclo Turismo", "Concurso de castillo de arena", "Guiadas historicas", "Shows circenses en centros culturales", "Recreacion y juegos en paradores"]) {
  add(name, "", "Actividades de temporada", "events", 2, "activity");
}
// Pipe-separated source transcriptions: name | locality | address | contact | price | description.
function rows(section: string, source: string, page: number, text: string, kind: GuideKind = "activity") {
  for (const line of text.trim().split("\n")) {
    const [name, locality = "", address = "", contact = "", price = "", description = ""] = line.split("|").map((s) => s.trim());
    if (!name) continue;
    add(name, locality, section, source, page, kind, {
      ...(address ? { address } : {}), ...(contact ? { contact } : {}),
      ...(price ? { price, free: price === "Entrada libre y gratuita" } : {}),
      ...(description ? { description } : {}),
    });
  }
}
rows("Cines y teatros", "events", 3, `
TEATRO CLUB DE PESCA|San Clemente del Tuyú|Calle 1 entre 4 y 13
TEATRO CENTRO|San Clemente del Tuyú|Calle 3 casi esq. 1
CINE LAS TONINAS|Las Toninas|Calle 7 N° 1654|Facebook: Cine Las Toninas
CINE YANEL|Santa Teresita|Av. 32 N° 343|Facebook: Yanel Cine
AMARCORD|Santa Teresita|Calle 2 N°1049
CINE ARENAS|San Bernardo del Tuyú|Chiozza 1774|Facebook: Cine Teatro arenas
TEATRO AUDITORIUM|San Bernardo Del Tuyu|La Rioja N° 2746
TEATRO LUZ Y FUERZA|San Bernardo Del Tuyu|Chiozza N° 2455
COMEDIA MUNICIPAL DE TEATRO|San Bernardo Del Tuyu|San Juan N° 2834
CINE CALIFORNIA|Mar de Ajó|Yrigoyen 18|Facebook: Cine California (MDA)
TEATRO OCEAN|Mar de Ajó|H. Yrigoyen N° 30`);
rows("Bingos", "experiences", 1, `
BINGO DE LA RÍA|San Clemente del Tuyú|Calle 1 e/ 18 y 19 N° 2555
BINGO SANTA TERESITA|Santa Teresita|Av. 32 y esq. 6
BINGO CHIOZZA|San Bernardo del Tuyú|Chiozza N° 2456
BINGO MAR DE AJÓ|Mar de Ajó|H. Irigoyen N° 246`);
rows("Bowling", "experiences", 1, `
JALA|San Clemente del Tuyú|Calle 1 N°2184
TONY CENTER|Las Toninas|Calle 1 N° 1648 e/ 36 y 38
BAMBOCHA|Santa Teresita|Calle 2 e/ 34 y 35 n°763
BOCHICA|Mar del Tuyú|Calle 2 N°7574
SANBER|San Bernardo del Tuyú|Chiozza N° 2963
YOLIRIS|Mar de Ajó|Lebensohn N° 239 y Azopardo`);
rows("Museos y patrimonio", "experiences", 2, `
MUSEO DE LA ARMADA ARGENTINA|San Clemente del Tuyú|Predio Termas Marinas Park
ESPACIO EXPOSITIVO EL GALPONCITO DE AYER|Santa Teresita|Calle 43 N°51 e/ Costanera y 1
MUSEO ISLAS MALVINAS|Santa Teresita|Terminal de Ómnibus 1° Piso - Calle 16 N° 749
ESPACIO EXPOSITIVO FERROVIARIO|Mar del Tuyú|Calle 86 540
MUSEO Y ARCHIVO HISTÓRICO|Mar de Ajó|Lebensohn N° 566
MURAL “MARGARETHA”|Mar de Ajó|Av. Costanera Norte N°24`);
rows("Naufragios", "experiences", 2, `
HER ROYAL HIGHNESS|Las Toninas / Costa Chica
BRASUR|Las Toninas / Costa Chica
MAR DEL SUR|Costa Azul
MARGARETHA|Mar de Ajó
EL VENCEDOR|Punta Médanos
ANNA DE HAMBURGO|Punta Médanos
EL TRIUNFO|Punta Médanos
KARNAK|Punta Médanos`);
rows("Faros", "experiences", 2, `
SAN ANTONIO|San Clemente del Tuyú|Predio Termas Marinas Park
PUNTA MEDANOS|Punta Médanos|Ruta 11 KM 365`);
rows("Espacios culturales", "experiences", 3, `
Espacio cultural San Clemente del Tuyú|San Clemente del Tuyú|Av. Naval y Av. San Martin
Espacio cultural Las Toninas|Las Toninas|Av. 7 entre 36 y 38
Espacio cultural Mar del Tuyú|Mar del Tuyú|Calle 4 y esq. 69
Espacio cultural San Bernardo del Tuyú|San Bernardo del Tuyú|San Juan N°2834
Espacio cultural Mar de Ajó|Mar de Ajó|H. Yrigoyen y Sacconi
ESPACIO EXPOSITIVO CARABELA|Santa Teresita|Av. Costanera entre calles 39 y 40|@arteenlacarabela|Entrada libre y gratuita
CASA TALLER|Costa del Este|Las Gardenias N° 673|@charlasdecafe.costadeleste
LO DE JUAN Y EMI|Santa Teresita|Calle 31 N°737|@lodejuanyemi||Casa de artistas, para artistas`);
rows("Parques temáticos y experiencias", "experiences", 4, `
PARQUE EDUCATIVO MUNDO MARINO|San Clemente del Tuyú|Av. Décima N°157|www.mundomarino.com.ar
TERMAS MARINAS PARK|San Clemente del Tuyú|Camino Punta Rasa|www.termasmarinas.com.ar
COSTA SALVAJE|Frente a Las Toninas|Ruta 11 Km 314|www.costasalvaje.com.ar
TIPICUS|Frente a Las Toninas|Ruta 11 Km 318|www.costasalvaje.com.ar
BOSQUE AVENTURA|Frente a Costa Chica|Ruta 11 Km 322|@bosqueaventurast
TEMÁTICO, CULTURAL Y RELIGIOSO LABERINTO LAS TONINAS|Las Toninas|Av. 7 entre 14 y 16|www.laberintolastoninas.com.ar
COSTA ACUATICA|Santa Teresita|Av. 41 esq. calle 1|@costa.acuatica
POSEIDON|Frente a Santa Teresita|Ruta 11 KM 324|www.parqueposeidon.com.ar
LIMOSA KAYAK EXPEDICIONES|San Clemente del Tuyú|Puerto - Av. X y calle 10|WhatsApp (2257) 660669 / @limosakayak||Descubrí la región del Tuyú.`);
rows("Experiencias", "experiences", 5, `
VIVERO COSME ARGERICH|San Clemente del Tuyú|Av. XV y Calle 18
TAPERA DE LÓPEZ|San Clemente del Tuyú|Camino a las termas, bifurcación a la izquierda
ALDEA DANNY BOY|Lucila del Mar|Salta N°1980 (entrada Lucila)|@aldeadannyboy
EXCURSIONES AÉREAS AEROCLUB ESCUELA DE VUELO|Santa Teresita|Ruta 11 y Calle 37|||Vuelos bautismos. Veni a conocer La Costa desde el aire
CASA ENCANTADA, CASA DEL LOBIZON Y ESPEJOS LOCOS|Santa Teresita|Calle 2 e/ 37 y 38`);
rows("Paseos y golf", "experiences", 6, `
PASEO DE LOS ENAMORADOS|Lucila del Mar|Av. Costanera y Rebagliati
GOLF CLUB SANTA TERESITA|Santa Teresita|Entre Ríos al fondo`);
rows("Muelles de pesca", "experiences", 6, `
Muelle de pesca|San Clemente del Tuyú|Av. Costanera y Diag. 63
Muelle de pesca|Santa Teresita|Av. Costanera y Calle 38
Muelle de pesca|Mar Del Tuyú|Av. Costanera y Calle 77
Muelle de pesca|Lucila del Mar|Av. Costanera y Rebagliatti
Muelle de pesca|Mar de Ajó|Av. Costanera Norte e/ Moreno y Rivadavia`);
rows("Pesca embarcada", "experiences", 6, `
PESCA EMBARCADA EL FLACO|Las Toninas|Calle 36 y playa
CRISTIAN|Santa Teresita|Calle 8 N°1043 e 37 y 38
EL AUDAZ|Santa Teresita|Calle 50 y playa
EL PESCADOR|Mar del Tuyú|Calle 2 esq. 88
MARAJA|Mar de Ajó|Av. Costanera Sur y Bco. Encalada`);
// Page 13 is repeated in both fragments; transcribe it only once.
rows("Paseos costaneros", "experiences", 7, `
Paseo costanero|Santa Teresita|Av. Costanera e/ calle 31 y calle 34
Paseo costanero|Santa Teresita|Av. Costanera e/ calles 48 /50
Paseo costanero|Santa Teresita|Av. Costanera y calle 23
Paseo costanero|Mar del Tuyú|Av. Costanera e/ 70 y 79
Paseo costanero|Costa del Este|Av. Costanera e/ Av. 1 a Av. 6
Paseo costanero|Lucila del Mar|Av. Costanera e/ Santa Fe y Jujuy
Paseo costanero|San Bernardo del Tuyú|Av. Costanera y Av. San Bernardo
Paseo costanero|San Bernardo del Tuyú|Av. Costanera e/ las calles Rivadavia y Moreno`);
rows("Zonas comerciales", "experiences", 7, `
Zona comercial|San Clemente del Tuyú|Calle 1 desde calle 2 Norte hasta calle 19
Zona comercial|Las Toninas|Calle 1, desde calle 32 hasta calle 42
Zona comercial|Santa Teresita|Av. 32 desde calle 3 hasta calle 2 y desde Calle 2 y Av. 32 hasta calle 40
Zona comercial|Mar del Tuyú|Calle 2, desde 68 hasta 76
Zona comercial|Costa del Este|Av. 2 y Las Camelias
Zona comercial|San Bernardo del Tuyú|Calle Chiozza desde Hernandarias hasta Mensajerías
Zona comercial|Mar de Ajó|Calle H. Yrigoyen, entre la Avellaneda y Azopardo`, "reference");
rows("Ferias productivas y artesanales", "sports", 2, `
Pulpo|San Clemente del Tuyú|Dr. Manuel Arturo Magadan y Calle 22
Artemar|San Clemente del Tuyú|Av. San Martín y Calle 1
Puerto|San Clemente del Tuyú|Av. Naval y Blvr. Maritimo
Cactus de la Costa|San Clemente del Tuyú|Av. San Martín y Calle 1
Artesanos del Vivero|San Clemente del Tuyú|Vivero Municipal Cosme Argerich
Comunidad de Productores Las Toninas|Las Toninas|Calle 1 y 32
Las Toninas|Las Toninas|Av. 7 y 38
Pulpo|Santa Teresita|Costanera y Calle 40
Amaicha|Santa Teresita|Av. Costanera entre 36 y 37
Colectivo de Artesanos|Santa Teresita|Av. Costanera y 38
Comunidad de Productores Mar del Tuyú|Mar del Tuyú|Calle 4 entre 75 y 76
Mar del Tuyú|Mar del Tuyú|Calle 56 y 3
Pulpo|Aguas Verdes|Av. Independencia y Sarmiento
La Lucila del Mar|Lucila del Mar|Calle La Rioja y Rebagliatti
Costa Azul|Costa Azul|Calle Tucumán e/ Irigoyen y Dardo Rocha
Pulpo|San Bernardo del Tuyú|Av. San Bernardo y Sgo. del Estero
San Bernardo|San Bernardo del Tuyú|Calle Sgo. del Estero y Plaza San Bernardo
Pulpo|Mar de Ajó|Av. Libertador e/ Quinteros y Libres del Sur
Mar de Ajó|Mar de Ajó|Calle Jorge Newbery y Avellaneda
Hacedores y Artesanos|Mar de Ajó|Av. Libertador e/ Rico y Libres del Sur
Artesanos del Silvio|Mar de Ajó|Carreras e/ Brown y Torino
Pulpo|Nueva Atlantis|Av. Roldán N°900
Hacedores y Artesanos|Nueva Atlantis|Av. Roldán y Olmos`);
rows("Escuelas de surf", "sports", 3, `
PLEAMAR|Las Toninas|Playa y Calle 34
MENTAWAI|Las Toninas|Playa e/ calle 40 y 42
LOA|Santa Teresita|Calle 27 y Playa
SURFERS|Santa Teresita|Playa e/ calle 23 y 24
SURF POIT|Santa Teresita|Calle 37 y playa
77 Y PLAYA|Mar del Tuyú|Calle 77 y playa
BODYBOARD|Mar del Tuyú|Calle 59 y playa
KANALOA|Costa del Este|Playa y Av. 2
KULA|Costa del Este|Playa y Av. 2
AGUAS VERDES|Aguas Verdes|Diaguita y playa
LOBITOS SURF|Lucila del Mar|Rio Negro y playa
SAN BERNARDO|San Bernardo del Tuyú|Av. Costanera y Hernandarias
BOTTOM|San Bernardo del Tuyú|Av Costanera y Esquiu
BUENAS OLAS|Mar de Ajó|Av Costanera y San Luis
LA ALDEA|Mar de Ajó|Av. Costanera y Santa Fe`);
rows("Skate park", "sports", 4, `
Skate park|San Clemente del Tuyú|Plaza Gauchos del Sur. Calle 8 y Av. San Martin
Skate park|Las Toninas|Av. 26 y Calle 23 (Plaza)
Skate park|Santa Teresita|Av. Costanera esq. 37
Skate park|Mar del Tuyú|Plaza Eva Peron. Calle 75 y 4
Skate park|Lucila del Mar|Catamarca e/ Entre Ríos y Rebagliatti
Skate park|San Bernardo del Tuyú|Plaza Don Bosco. Mitre y De la Reducción`);
rows("Recreación y deportes", "sports", 4, `
AULA DE MAR- ESCUELA DE SANDBOARD|San Clemente del Tuyú|Av. Costanera N°1280
BICISENDA SANTA TERESITA - LAS TONINAS|Santa Teresita / Las Toninas|Avenida 7|||corredor deportivo que conecta Santa Teresita y Las Toninas a través de la Avenida 7.
BICISENDA SAN BERNARDO- MAR DE AJO|San Bernardo del Tuyú / Mar de Ajó|Desde la calle Obligado (San Bernardo del Tuyú) Hacia el Sur hasta la Calle Blanco Encalada (Mar de Ajó)
RESERVA VERDE - BICISENDA|Costa del Este|Av. Interbalnearia y Av. 6 / Las Camelias y Av. 5`);
rows("Alquiler de bicis y carrozas", "sports", 5, `
BICILANDIA|San Clemente del Tuyú|Av. San Martín N° 174 e/2 y 3
BICICLETERIA “DIEZ”|Las Toninas|Calle 38 N°394 esq. Av. 7
EL TITAN|Santa Teresita|Calle 3 N°1481 e/ 42 y 41
BICLETAS LEOTTA|Mar del Tuyú|Calle 2 N°6577
MB RACING|Costa del Este|Las Camelias N° 415
ERGOBIKE|Costa del Este|Av. Interbalnearia N° 349
LA BICICLETERÍA DEL BOSQUE MAR|Costa del Este|Las Lilas N°455
JONY|La Lucila del Mar|San Juan N°4700
RODADOS JOY|Lucila del Mar|Entre Ríos esq. Mendoza
LA CARROZA|San Bernardo del Tuyú|Santiago del Estero N° 2831
MICKEY|San Bernardo del Tuyú|Santa María de Oro N°325
SOBRE RUEDAS|Mar de Ajó|Av. Libertador N°451`);
rows("Centros de atención al turista", "sports", 6, `
Centro de atención al turista|San Clemente del Tuyú|Centro - Av. Costanera entre Calle 2 Sur y 63 Sur
Centro de atención al turista|Las Toninas|Acceso - Av. 26 y calle 23
Centro de atención al turista|Santa Teresita|Centro - Av. Costanera y calle 40
Centro de atención al turista|Costa del Este|Acceso - Los Pensamientos 376 e/ Av. 3 y Av. 4
Centro de atención al turista|San Bernardo del Tuyú|Acceso - Av. San Bernardo y Calle 19
Centro de atención al turista|Mar de Ajó|Centro - Av. Costanera y Av. Libertador`, "reference");
rows("Paradores municipales", "sports", 6, `
Parador municipal|Santa Teresita|Av. Costanera y calle 35
Parador municipal|San Bernardo del Tuyú|Av. Costanera y Zuviría`);
export const guideItems: readonly GuideItem[] = entries;
export const guideEvents = guideItems.filter((x) => x.kind === "event");
export const guideActivities = guideItems.filter((x) => x.kind === "activity");
export const guideContact = { website: "https://lacosta.tur.ar", social: "Turismolacosta", phone: "(02246) 43-3096/ 43-3035", source: sportsSource.url + "#page=7" };
export const guideCategories = [...new Set(guideItems.map((x) => x.agendaCategory))];
export const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
export function localityMatches(item: GuideItem, locality: string) {
  if (locality === "Todas") return true;
  const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/^frente a /, "").replace(/^la lucila/, "lucila").replace("san bernardo del tuyu", "san bernardo");
  return (item.locality ?? "").split(" / ").some((l) => normalize(l) === normalize(locality));
}
export function occursOn(item: GuideItem, month: number, day: number, year?: number) {
  return item.month === month && (item.days?.includes(day) ?? false) && (year === undefined || item.year === year);
}
export function eventStatus(item: GuideItem, today: string): "upcoming" | "past" | "pending" {
  const last = item.days?.at(-1);
  if (!item.year || !item.month || !last) return "pending";
  const end = `${item.year}-${String(item.month).padStart(2, "0")}-${String(last).padStart(2, "0")}`;
  return end < today ? "past" : "upcoming";
}
export function hasVerifiedLocation(item: GuideItem): boolean {
  return Number.isFinite(item.latitude) && Number.isFinite(item.longitude) && Boolean(item.coordinateSource);
}
export const guideMapItems = guideItems.filter(hasVerifiedLocation);
