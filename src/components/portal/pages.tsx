import { useState, lazy, Suspense, useMemo } from "react";
import { Link, ClientOnly, getRouteApi } from "@tanstack/react-router";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Globe,
  Instagram,
  CalendarDays,
  LayoutGrid,
  ChevronLeft,
  ChevronRight,
  Utensils,
  BedDouble,
  ShoppingBag,
  Car,
  ShieldCheck,
  FileText,
  Mail,
  Umbrella,
  Plane,
  Tent,
  Coffee,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Cover, ResultCard, LocalitySelect, PhotoCard } from "./shared";
import {
  images,
  localities,
  experiences,
  attractions,
  official,
  directoryCategories,
  directoryLinks,
  normalize,
  type TourismItem,
} from "@/data/tourism";
import {
  establishments,
  tourismOffices,
  directionsUrl,
  type Establishment,
} from "@/data/establishments";
import { verifiedMapPoints, attractionLocation } from "@/data/map-points";
import { allMapPoints, availableMapCategories, filterMapPoints, activeGooglePlace, googleMapsPlaceUrl } from "@/data/map-directory";
import { googlePlaces } from "@/data/google-places.generated";
const mapRoute = getRouteApi("/mapa-turistico");
const TouristMap = lazy(() => import("./tourist-map"));
export function CollectionPage({ kind }: { kind: "localities" | "experiences" | "attractions" }) {
  const [query, setQuery] = useState("");
  const [locality, setLocality] = useState("Todas");
  const [category, setCategory] = useState("Todas");
  const items =
    kind === "localities" ? localities : kind === "experiences" ? experiences : attractions;
  const title =
    kind === "localities"
      ? "Descubrí las localidades"
      : kind === "experiences"
        ? "Encontrá tu manera de vivir La Costa"
        : "Lugares que no te podés perder";
  const description =
    kind === "localities"
      ? "14 localidades, un mismo mar. Cada una tiene su encanto, su ritmo y una nueva historia para compartir."
      : kind === "experiences"
        ? "Naturaleza, cultura, paseos y aventuras. El destino es La Costa; la manera de vivirlo la elegís vos."
        : "Muelles, bosques, patrimonio y paisajes que hacen de La Costa un lugar para volver.";
  const results = items.filter(
    (item) =>
      normalize(item.name + " " + item.description).includes(normalize(query)) &&
      (locality === "Todas" || item.locality === locality) &&
      (category === "Todas" || item.category === category),
  );
  return (
    <>
      <Cover
        title={title}
        description={description}
        image={kind === "experiences" ? images.east : images.coast}
      />
      <section className="container-wide section-space">
        <div className="filter-bar">
          <input
            className="filter-input flex-1"
            aria-label="Buscar lugares"
            placeholder="Buscá tu próximo lugar favorito…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {kind === "attractions" && (
            <>
              <LocalitySelect value={locality} onChange={setLocality} />
              <select
                className="filter-input"
                aria-label="Filtrar categoría"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {["Todas", "Atractivos turísticos", "Cultura y museos", "Playas y balnearios"].map(
                  (c) => (
                    <option key={c}>{c}</option>
                  ),
                )}
              </select>
            </>
          )}
        </div>
        <p className="text-xs text-muted-foreground mb-7">
          {results.length} {kind === "localities" ? "localidades" : "propuestas"} para descubrir
        </p>
        <div className="result-grid">
          {results.map((item) => (
            <ResultCard key={item.slug} item={item} />
          ))}
        </div>
        {!results.length && (
          <Empty
            title="No encontramos coincidencias"
            description="Probá con otro nombre o cambiá los filtros."
          />
        )}
      </section>
    </>
  );
}
function Empty({ title, description }: { title: string; description: string }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
export function DetailPage({ item }: { item: TourismItem }) {
  const isLocal = item.category === "Localidades";
  const isExperience = item.category === "Experiencias";
  const location = attractionLocation(item.slug);
  const related = isLocal
    ? attractions.filter((x) => x.locality === item.name)
    : isExperience
      ? attractions.slice(0, 3)
      : attractions.filter((x) => x.locality === item.locality && x.slug !== item.slug);
  return (
    <>
      <Cover
        title={item.name}
        description={item.description}
        image={item.image}
        eyebrow={
          isLocal
            ? "NUESTRAS LOCALIDADES"
            : isExperience
              ? "VIVÍ LA COSTA"
              : (item.locality ?? "LUGARES IMPERDIBLES")
        }
      />
      <section className="container-wide section-space">
        <div className="detail-content">
          <Button variant="link" asChild className="px-0">
            <Link to={isLocal ? "/localidades" : isExperience ? "/experiencias" : "/que-hacer"}>
              <ChevronLeft />
              Volver a{" "}
              {isLocal ? "localidades" : isExperience ? "experiencias" : "lugares imperdibles"}
            </Link>
          </Button>
          <h2 className="section-title">
            {isLocal
              ? "Tu lugar junto al mar"
              : isExperience
                ? "Una experiencia a tu manera"
                : "Un encuentro con La Costa"}
          </h2>
          <p>{item.description}</p>
          {location && (
            <p className="mt-5 flex gap-2 items-center">
              <MapPin size={17} />
              {location.address}
            </p>
          )}
          <div className="detail-links">
            <Button asChild>
              <Link to="/mapa-turistico">
                Ver el mapa turístico <MapPin />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <a
                href={
                  location
                    ? "https://www.google.com/maps/dir/?api=1&destination=" +
                      location.latitude +
                      "," +
                      location.longitude
                    : directionsUrl(item.name, item.locality ?? item.name)
                }
                target="_blank"
                rel="noreferrer"
              >
                Cómo llegar <ArrowUpRight />
              </a>
            </Button>
            <Button variant="link" asChild>
              <a
                href={location?.source ?? item.url ?? official + "/somos-la-costa/"}
                target="_blank"
                rel="noreferrer"
              >
                Información oficial <ArrowUpRight />
              </a>
            </Button>
          </div>
          <h2 className="section-title">Para disfrutar tu visita</h2>
          <p>
            Antes de salir, consultá las condiciones de acceso y la información vigente en Turismo
            La Costa. Los horarios, servicios y actividades pueden variar según la temporada.
          </p>
          {isLocal && (
            <div className="detail-links">
              <Button variant="outline" asChild>
                <Link to="/gastronomia">
                  Gastronomía <Utensils />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/alojamientos">
                  Alojamientos <BedDouble />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/comercios-y-servicios">
                  Comercios y servicios <ShoppingBag />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/experiencias">
                  Playas y actividades <ArrowUpRight />
                </Link>
              </Button>
            </div>
          )}
        </div>
        {isLocal && <LocalityDirectory locality={item.name} />}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="section-heading">
              <h2 className="section-title">
                {isLocal
                  ? "Qué visitar"
                  : isExperience
                    ? "Lugares para inspirarte"
                    : "Seguí descubriendo"}
              </h2>
            </div>
            <div className="result-grid">
              {related.map((x) => (
                <ResultCard key={x.slug} item={x} />
              ))}
            </div>
          </div>
        )}
        {isLocal && !related.length && (
          <div className="mt-12">
            <h2 className="section-title mb-5">Playas y naturaleza</h2>
            <p className="text-muted-foreground leading-8">
              Consultá los balnearios y las propuestas de tu localidad en el directorio oficial.
            </p>
            <Button variant="link" asChild className="px-0 mt-3">
              <a href={official + "/a-balnearios/"} target="_blank" rel="noreferrer">
                Conocer balnearios <ArrowUpRight />
              </a>
            </Button>
          </div>
        )}
      </section>
    </>
  );
}
export function DirectoryPage({ kind }: { kind: string }) {
  const [query, setQuery] = useState("");
  const [locality, setLocality] = useState("Todas");
  const [category, setCategory] = useState("Todas");
  const [limit, setLimit] = useState(24);
  const meta = directoryMeta[kind];
  const title = meta?.title ?? (
    kind === "gastronomia"
      ? "Sabores para disfrutar frente al mar"
      : kind === "alojamientos"
        ? "Tu lugar para descansar"
        : "Conocé los negocios de nuestra comunidad");
  const description = meta?.description ?? (
    kind === "gastronomia"
      ? "Cocina local, un café sin apuro y sabores que también son parte del viaje."
      : kind === "alojamientos"
        ? "Frente al mar, en el bosque o cerca de todo. Encontrá dónde disfrutar tu próxima estadía."
        : "Comercios, emprendimientos y servicios para disfrutar La Costa y acompañar a quienes la hacen única.");
  const results = establishments.filter(
    (x) =>
      x.directory === kind &&
      (locality === "Todas" || x.locality === locality) &&
      (category === "Todas" || x.category === category) &&
      normalize(x.name + " " + x.address).includes(normalize(query)),
  );
  const present = [...new Set(establishments.filter((x) => x.directory === kind).map((x) => x.category))];
  const categories = present.length ? present : (directoryCategories[kind] ?? []);
  return (
    <>
      <Cover
        title={title}
        description={description}
        image={
          meta?.image ?? (kind === "gastronomia"
            ? images.food
            : kind === "alojamientos"
              ? images.east
              : images.lucila)
        }
      />
      <section className="container-wide section-space">
        {kind === "comercios-y-servicios" && <ServicesHub />}
        <div className="filter-bar">
          <input
            className="filter-input flex-1"
            placeholder="Buscar por nombre…"
            aria-label="Buscar establecimientos"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <LocalitySelect value={locality} onChange={setLocality} />
          <select
            className="filter-input"
            aria-label="Tipo de establecimiento"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Todas">Todas las categorías</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <p className="text-xs text-muted-foreground mb-7">
          {results.length} establecimientos publicados · Información del directorio oficial
        </p>
        <div className="result-grid">
          {results.slice(0, limit).map((item) => (
            <article className="result-card" key={item.slug}>
              <div className="flex items-center gap-3 text-primary mb-6">
                <CategoryIcon category={item.category} />
                <span className="eyebrow">
                  {item.category}
                  {item.subcategory ? " · " + item.subcategory : ""}
                </span>
              </div>
              <Link to="/establecimientos/$slug" params={{ slug: item.slug }}>
                <h3>{item.name}</h3>
              </Link>
              <p>
                <MapPin className="inline mr-1" size={13} />
                {item.locality}
                <br />
                {item.address}
                {item.phone && (
                  <>
                    <br />
                    <Phone className="inline mr-1" size={13} />
                    {item.phone}
                  </>
                )}
              </p>
              <div className="flex flex-wrap gap-x-4">
                <Button variant="link" asChild className="px-0">
                  <Link to="/establecimientos/$slug" params={{ slug: item.slug }}>
                    Ver ficha <ArrowUpRight />
                  </Link>
                </Button>
                <Button variant="link" asChild className="px-0">
                  <a href={directionsUrl(item.address, item.locality)} target="_blank" rel="noreferrer">
                    Cómo llegar <MapPin />
                  </a>
                </Button>
                {activeGooglePlace(googlePlaces[item.slug]) ? (
                  <Button variant="link" asChild className="px-0">
                    <Link to="/mapa-turistico" search={{ seleccionado: item.slug, localidad: item.locality }}>
                      Ver en el mapa <MapPin />
                    </Link>
                  </Button>
                ) : <span className="text-xs text-muted-foreground self-center">Ubicación pendiente de verificar</span>}
              </div>
            </article>
          ))}
        </div>
        {results.length > limit && (
          <div className="mt-10 text-center">
            <Button variant="outline" onClick={() => setLimit(limit + 48)}>
              Mostrar más ({results.length - limit} restantes)
            </Button>
          </div>
        )}
        {!results.length && (
          <Empty
            title={
              kind === "comercios-y-servicios"
                ? "Nuestra comunidad, cerca tuyo"
                : "Sin establecimientos publicados para esta búsqueda"
            }
            description={
              kind === "comercios-y-servicios"
                ? "Consultá las propuestas y los prestadores en el directorio oficial de Turismo La Costa."
                : "Podés consultar más opciones en la guía oficial o cambiar los filtros."
            }
          />
        )}
        <div className="mt-14">
          <h2 className="section-title mb-6">Seguí explorando</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((c) => (
              <Button key={c} variant="outline" asChild>
                <a
                  href={
                    directoryLinks[c] ??
                    (kind === "gastronomia"
                      ? official + "/restaurantes/"
                      : kind === "alojamientos"
                        ? official + "/hoteleria/"
                        : official + "/servicios/")
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  {c} <ArrowUpRight />
                </a>
              </Button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-6 leading-6">
            Los horarios, tarifas, disponibilidad y servicios se confirman directamente con cada
            prestador. Las fotografías del destino no representan establecimientos específicos.
          </p>
        </div>
      </section>
    </>
  );
}
export function EstablishmentPage({ item }: { item: Establishment }) {
  const place = activeGooglePlace(googlePlaces[item.slug]);
  return (
    <>
      <Cover
        title={item.name}
        description={item.description}
        image={item.directory === "gastronomia" ? images.food : images.coast}
        eyebrow={item.category + " · " + item.locality}
      />
      <section className="container-wide section-space">
        <div className="detail-content">
          <Button variant="link" asChild className="px-0">
            <Link to={backPath[item.directory] ?? "/gastronomia"}>
              <ChevronLeft />
              Volver al directorio
            </Link>
          </Button>
          <h2 className="section-title">Información y contacto</h2>
          <p className="mt-6">
            <MapPin className="inline mr-2" size={18} />
            {item.address}, {item.locality}
          </p>
          {item.subcategory && <p className="mt-4">Categoría: {item.subcategory}</p>}
          {item.phone && (
            <p className="mt-4">
              <Phone className="inline mr-2" size={18} />
              {item.phone}
            </p>
          )}
          {item.email && (
            <p className="mt-4">
              <Mail className="inline mr-2" size={18} />
              {item.email.split(" / ").map((e, i) => (
                <span key={e}>
                  {i > 0 && " · "}
                  <a href={"mailto:" + e}>{e}</a>
                </span>
              ))}
            </p>
          )}
          {item.notes && <p className="mt-4 text-muted-foreground">{item.notes}</p>}
          <div className="detail-links">
            {place ? (
              <>
                <Button variant="outline" asChild>
                  <Link to="/mapa-turistico" search={{ seleccionado: item.slug, localidad: item.locality }}>Ver en el mapa <MapPin /></Link>
                </Button>
                <Button variant="outline" asChild>
                  <a href={googleMapsPlaceUrl(place.id)} target="_blank" rel="noreferrer">Google Maps <ArrowUpRight /></a>
                </Button>
              </>
            ) : <p className="text-sm">Ubicación pendiente de verificar.</p>}
            {item.whatsapp && (
              <Button asChild>
                <a href={"https://wa.me/" + item.whatsapp} target="_blank" rel="noreferrer">
                  Consultar por WhatsApp <ArrowUpRight />
                </a>
              </Button>
            )}
            {item.website && (
              <Button variant="outline" asChild>
                <a href={item.website} target="_blank" rel="noreferrer">
                  <Globe />
                  Sitio web
                </a>
              </Button>
            )}
            {item.instagram && (
              <Button variant="outline" asChild>
                <a href={item.instagram} target="_blank" rel="noreferrer">
                  <Instagram />
                  Instagram
                </a>
              </Button>
            )}
            {item.facebook && (
              <Button variant="outline" asChild>
                <a href={item.facebook} target="_blank" rel="noreferrer">
                  Facebook <ArrowUpRight />
                </a>
              </Button>
            )}
            <Button variant="outline" asChild>
              <a href={directionsUrl(item.address, item.locality)} target="_blank" rel="noreferrer">
                Cómo llegar <MapPin />
              </a>
            </Button>
          </div>
          <h2 className="section-title">Antes de tu visita</h2>
          <p>
            Confirmá directamente los horarios, servicios y condiciones de tu visita. Información
            publicada por Turismo La Costa. La fotografía de portada ilustra el destino, no el
            establecimiento.
          </p>
          <Button variant="link" asChild className="px-0 mt-4">
            <a href={item.source} target="_blank" rel="noreferrer">
              Consultar la fuente oficial <ArrowUpRight />
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
export function MapPage() {
  const search = mapRoute.useSearch();
  const navigate = mapRoute.useNavigate();
  const query = search.q ?? "";
  const locality = search.localidad ?? "Todas";
  const categories = search.categorias ? search.categorias.split("|") : availableMapCategories;
  const selected = search.seleccionado || null;
  const update = (next: Partial<typeof search>) => {
    void navigate({ search: (prev) => ({ ...prev, ...next }), replace: true });
  };
  const points = useMemo(
    () => filterMapPoints(allMapPoints, locality, categories, query),
    [search.categorias, locality, query],
  );
  return (
    <>
      <Cover
        title="Explorá el mapa turístico"
        description="Encontrá localidades, atractivos y rincones naturales. Tu recorrido por La Costa empieza acá."
        image={images["santa-muelle"]}
      />
      <section className="container-wide section-space">
        <div className="map-layout">
          <aside className="map-sidebar">
            <h2 className="font-display text-2xl mb-5">Encontrá tu lugar</h2>
            <input
              className="filter-input w-full min-w-0"
              aria-label="Buscar en el mapa"
              placeholder="Nombre o localidad…"
              value={query}
              onChange={(e) => update({ q: e.target.value, seleccionado: "" })}
            />
            <div className="mt-4">
              <LocalitySelect value={locality} onChange={(value) => update({ localidad: value, seleccionado: "" })} />
            </div>
            <div className="mt-4">
              {availableMapCategories.map((c) => (
                <label className="map-category" key={c}>
                  <input
                    type="checkbox"
                    checked={categories.includes(c)}
                    onChange={() =>
                      update({ categorias: (categories.includes(c) ? categories.filter((x) => x !== c) : [...categories, c]).join("|") || "ninguna", seleccionado: "" })
                    }
                  />
                  {c}
                  <span className="text-muted-foreground ml-auto">
                    {filterMapPoints(allMapPoints, locality, [c], query).length}
                  </span>
                </label>
              ))}
            </div>
            <p className="text-xs text-muted-foreground leading-6 mt-5">
              {points.length} puntos visibles. Solo se muestran ubicaciones verificadas. Las
              localidades son referencias geográficas.
            </p>
            <div className="map-list mt-5">
              {points.map((p) => (
                <Button
                  key={p.slug}
                  variant="ghost"
                  className="map-list-item h-auto justify-start whitespace-normal"
                  onClick={() => update({ seleccionado: p.slug })}
                >
                  <MapPin />
                  {p.name}
                </Button>
              ))}
            </div>
            {!points.length && (
              <p className="text-sm text-muted-foreground mt-5">
                No hay puntos publicados para estos filtros.
              </p>
            )}
          </aside>
          <ClientOnly
            fallback={
              <div className="map-canvas flex items-center justify-center">Cargando mapa…</div>
            }
          >
            <Suspense
              fallback={
                <div className="map-canvas flex items-center justify-center">Cargando mapa…</div>
              }
            >
              <TouristMap points={points} selected={selected} />
            </Suspense>
          </ClientOnly>
        </div>
      </section>
    </>
  );
}
export function AgendaPage() {
  const [view, setView] = useState("cards");
  const [month, setMonth] = useState(() => new Date(2026, 10, 1));
  const [locality, setLocality] = useState("Todas");
  const [category, setCategory] = useState("Todas");
  const [date, setDate] = useState("");
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const offset = (month.getDay() + 6) % 7;
  return (
    <>
      <Cover
        title="Siempre hay algo para disfrutar"
        description="Encuentros, cultura y actividades en nuestras localidades. Consultá la programación oficial vigente."
        image={images["santa-muelle"]}
        eyebrow="AGENDA DE LA COSTA"
      />
      <section className="container-wide section-space">
        <div className="filter-bar">
          <LocalitySelect value={locality} onChange={setLocality} />
          <select
            className="filter-input"
            aria-label="Categoría del evento"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {[
              "Todas",
              "Cultura",
              "Festivales",
              "Deportes",
              "Espectáculos",
              "Ferias",
              "Gastronomía",
              "Actividades municipales",
            ].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <input
            type="date"
            className="filter-input"
            aria-label="Fecha del evento"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              if (e.target.value) {
                const parsed = new Date(e.target.value + "T12:00:00");
                setMonth(new Date(parsed.getFullYear(), parsed.getMonth(), 1));
              }
            }}
          />
          <div className="flex gap-2">
            <Button
              variant={view === "cards" ? "default" : "outline"}
              size="icon"
              aria-label="Ver tarjetas"
              onClick={() => setView("cards")}
            >
              <LayoutGrid />
            </Button>
            <Button
              variant={view === "calendar" ? "default" : "outline"}
              size="icon"
              aria-label="Ver calendario"
              onClick={() => setView("calendar")}
            >
              <CalendarDays />
            </Button>
          </div>
        </div>
        {view === "calendar" ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="outline"
                size="icon"
                aria-label="Mes anterior"
                onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
              >
                <ChevronLeft />
              </Button>
              <h2 className="font-display text-2xl capitalize">
                {month.toLocaleDateString("es-AR", { month: "long", year: "numeric" })}
              </h2>
              <Button
                variant="outline"
                size="icon"
                aria-label="Mes siguiente"
                onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
              >
                <ChevronRight />
              </Button>
            </div>
            <div className="calendar-grid">
              {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((d) => (
                <div key={d} className="calendar-day calendar-head">
                  {d}
                </div>
              ))}
              {Array.from({ length: offset + days }, (_, i) => (
                <div className="calendar-day" key={i}>
                  {i >= offset ? i - offset + 1 : ""}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-5">
              No hay eventos con fechas verificadas publicados en este calendario. Consultá la
              agenda oficial.
            </p>
          </>
        ) : (
          <div className="split-grid">
            <article className="result-card">
              <img src={images.coast} alt="Playas del Partido de La Costa" />
              <span className="eyebrow">PROGRAMACIÓN VIGENTE</span>
              <h3>Agenda oficial de La Costa</h3>
              <p>
                Consultá eventos, fechas y localidades directamente en la programación de Turismo La
                Costa.
              </p>
              <Button asChild>
                <a href={official + "/EVENTOS/"} target="_blank" rel="noreferrer">
                  Consultar agenda <ArrowUpRight />
                </a>
              </Button>
            </article>
            <article className="result-card">
              <img src={images["santa-muelle"]} alt="Muelle de Santa Teresita" />
              <span className="eyebrow">PROGRAMACIÓN PUBLICADA · VERANO 2027</span>
              <h3>Un verano de experiencias</h3>
              <p>
                Conservamos el enlace al documento oficial de la programación de verano. Confirmá
                fechas y detalles en la fuente.
              </p>
              <Button variant="outline" asChild>
                <a
                  href={official + "/wp-content/uploads/2026/11/AGENDA-VERANO-2027-1.pdf"}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver programación <ArrowUpRight />
                </a>
              </Button>
            </article>
          </div>
        )}
        <p className="text-xs text-muted-foreground mt-8">
          Los filtros se aplicarán a los eventos con fechas verificadas. Los enlaces de programación
          general no corresponden a eventos individuales.
        </p>
      </section>
    </>
  );
}
export function DiscoverPage() {
  return (
    <>
      <Cover
        title="Un destino para disfrutar todo el año"
        description="96 kilómetros de costa, playas amplias, bosques y la calidez de nuestra gente. Cada localidad tiene su encanto; cada estación, algo nuevo para descubrir."
        image={images.carabela}
      />
      <section className="container-wide section-space">
        <div className="detail-content">
          <div className="eyebrow text-nature mb-4">BIENVENIDOS A NUESTRO LUGAR</div>
          <h2 className="section-title mb-6">Mar, naturaleza e historias para compartir</h2>
          <p>
            El Partido de La Costa se encuentra al sudeste de la provincia de Buenos Aires, a 320
            kilómetros de la Ciudad de Buenos Aires. Una franja de 96 kilómetros junto al Mar
            Argentino, entre la Bahía de Samborombón y el Partido de Pinamar. Mar del Tuyú es la
            ciudad cabecera del distrito.
          </p>
          <div className="detail-links">
            <Button asChild>
              <Link to="/localidades">
                Descubrir las 14 localidades <ArrowUpRight />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/planifica-tu-viaje">
                Cómo llegar <Car />
              </Link>
            </Button>
          </div>
        </div>
        <div className="experience-grid mt-16">
          {experiences.slice(0, 4).map((x) => (
            <PhotoCard item={x} key={x.slug} />
          ))}
        </div>
      </section>
    </>
  );
}
export function TravelPage() {
  return (
    <>
      <Cover
        title="Planificá tu viaje"
        description="Toda la información para organizar tu próxima escapada al mar."
        image={images.camino}
      />
      <section className="container-wide section-space">
        <div className="detail-content">
          <h2 className="section-title">Cómo llegar a La Costa</h2>
          <p>
            Desde Buenos Aires, por la Autovía 2 y la Ruta 63 en Dolores hasta la Ruta 11. También
            por la Ruta 36 hasta el empalme con la Ruta 11 en Esquina de Crotto. El distrito se
            encuentra a aproximadamente 320 kilómetros de la Ciudad de Buenos Aires; la distancia
            final depende de tu localidad de destino.
          </p>
          <div className="detail-links">
            <Button asChild>
              <a href={directionsUrl("", "Partido de La Costa")} target="_blank" rel="noreferrer">
                Planear el recorrido <Car />
              </a>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/mapa-turistico">
                Mapa turístico <MapPin />
              </Link>
            </Button>
          </div>
          <h2 className="section-title">Transporte y servicios</h2>
          <p>
            Consultá los prestadores y la información de transporte en el sitio oficial. Confirmá
            recorridos, horarios y pasajes antes de viajar.
          </p>
          <Button variant="link" asChild className="px-0 mt-3">
            <a href={official + "/servicios/"} target="_blank" rel="noreferrer">
              Información de servicios <ArrowUpRight />
            </a>
          </Button>
          <h2 className="section-title">Disfrutá la playa con tranquilidad</h2>
          <p>
            Respetá las indicaciones de los guardavidas y la señalización de cada playa. Evitá
            ingresar al mar fuera de las zonas habilitadas, cuidá los médanos y llevate tus
            residuos.
          </p>
          <h2 className="section-title">Turismo accesible</h2>
          <p>
            Consultá las propuestas y la información de accesibilidad turística antes de organizar
            tu visita.
          </p>
          <Button variant="link" asChild className="px-0 mt-3">
            <a href={official + "/accesibilidad-turistica/"} target="_blank" rel="noreferrer">
              Consultar información oficial <ArrowUpRight />
            </a>
          </Button>
          <h2 className="section-title">Salud y emergencias</h2>
          <p>
            Para información de centros de salud, contactos y servicios de emergencia, consultá los
            canales municipales actualizados.
          </p>
          <div className="detail-links">
            <Button variant="outline" asChild>
              <a href="https://www.lacosta.gob.ar/" target="_blank" rel="noreferrer">
                <ShieldCheck />
                Información municipal
              </a>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/contacto">
                Oficinas de turismo <Phone />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/folletos">
                Mapas y folletos <FileText />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
export function ContactPage() {
  return (
    <>
      <Cover
        title="Estamos para acompañarte"
        description="Consultá las oficinas de información turística de nuestras localidades."
        image={images.lucila}
        eyebrow="ATENCIÓN AL TURISTA"
      />
      <section className="container-wide section-space">
        <div className="result-grid">
          {tourismOffices.map((o) => (
            <article className="result-card" key={o.locality}>
              <span className="eyebrow">OFICINA DE INFORMACIÓN TURÍSTICA</span>
              <h3>{o.locality}</h3>
              <p>{o.address}</p>
              <a
                href={"tel:" + o.phone.replace(/\D/g, "")}
                className="text-sm flex items-center gap-2 mb-4"
              >
                <Phone size={14} />
                {o.phone}
              </a>
              <Button variant="outline" asChild>
                <a href={directionsUrl(o.address, o.locality)} target="_blank" rel="noreferrer">
                  Cómo llegar <ArrowUpRight />
                </a>
              </Button>
            </article>
          ))}
        </div>
        <Button variant="link" asChild className="px-0 mt-10">
          <a href={official + "/a-oficina-de-informes/"} target="_blank" rel="noreferrer">
            Consultar contactos oficiales <ArrowUpRight />
          </a>
        </Button>
      </section>
    </>
  );
}
export function BrochuresPage() {
  const rows = [
    {
      name: "Venite a La Costa",
      description: "Una guía para descubrir el destino, sus paisajes y sus propuestas.",
      image: images.brochure,
      url: official + "/wp-content/uploads/2024/10/Venite-a-La-Costa.pdf",
    },
    {
      name: "Mapas de nuestras localidades",
      description: "Planos y puntos de referencia para recorrer cada localidad.",
      image: images.map,
      url: official + "/mapas-y-planos/",
    },
    {
      name: "Guía turística de La Costa",
      description: "Información del Partido de La Costa para organizar tu próxima escapada.",
      image: images.carabela,
      url: official + "/wp-content/uploads/2026/05/FolletoLaCosta.pdf",
    },
  ];
  return (
    <>
      <Cover
        title="La Costa en tus manos"
        description="Mapas, guías y folletos para llevar el destino con vos."
        image={images.carabela}
        eyebrow="MAPAS Y FOLLETOS"
      />
      <section className="container-wide section-space">
        <div className="result-grid">
          {rows.map((x) => (
            <article className="result-card" key={x.name}>
              <img src={x.image} alt={x.name} loading="lazy" />
              <h3>{x.name}</h3>
              <p>{x.description}</p>
              <Button variant="outline" asChild>
                <a href={x.url} target="_blank" rel="noreferrer">
                  Consultar {x.url.endsWith(".pdf") ? "PDF" : "mapas"} <ArrowUpRight />
                </a>
              </Button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

const backPath: Record<string, "/gastronomia" | "/alojamientos" | "/balnearios" | "/agencias-de-viajes"> = {
  gastronomia: "/gastronomia",
  alojamientos: "/alojamientos",
  balnearios: "/balnearios",
  agencias: "/agencias-de-viajes",
};
const directoryMeta: Record<string, { title: string; description: string; image: string }> = {
  balnearios: {
    title: "Todos los servicios a la orilla del mar",
    description: "Balnearios y paradores publicados por Turismo La Costa en cada localidad.",
    image: images.coast,
  },
  agencias: {
    title: "Profesionales del turismo",
    description: "Agencias y empresas de viajes y turismo registradas en La Costa.",
    image: images.camino,
  },
};
function CategoryIcon({ category }: { category: string }) {
  const Icon =
    category === "Cafeterías"
      ? Coffee
      : category === "Balnearios"
        ? Umbrella
        : category === "Agencias de viajes"
          ? Plane
          : category === "Campings"
            ? Tent
            : category === "Restaurantes"
              ? Utensils
              : BedDouble;
  return <Icon size={27} />;
}
const hubCards = [
  { label: "Dónde comer", category: "Restaurantes", to: "/gastronomia", image: images.food, text: "Restaurantes, pizzerías y parrillas de cada localidad." },
  { label: "Cafeterías", category: "Cafeterías", to: "/gastronomia", image: images.cafe, text: "Un café, una merienda o un desayuno frente al mar." },
  { label: "Dónde alojarse", category: "Hoteles", to: "/alojamientos", image: images.east, text: "Hoteles, hosterías y apart hoteles registrados." },
  { label: "Campings", category: "Campings", to: "/alojamientos", image: images.woods, text: "Campings entre médanos y bosques." },
  { label: "Balnearios", category: "Balnearios", to: "/balnearios", image: images.coast, text: "Servicios de playa en toda la costa." },
  { label: "Agencias de viajes", category: "Agencias de viajes", to: "/agencias-de-viajes", image: images.camino, text: "Profesionales para organizar tu viaje." },
] as const;
function ServicesHub() {
  return (
    <div className="mb-16">
      <h2 className="section-title mb-6">Explorá los servicios de La Costa</h2>
      <div className="result-grid">
        {hubCards.map((c) => (
          <Link key={c.label} to={c.to} className="result-card">
            {c.image && <img src={c.image} alt={c.label} loading="lazy" />}
            <span className="eyebrow">
              {establishments.filter((x) => x.category === c.category || (c.category === "Hoteles" && x.category === "Apart hoteles")).length} establecimientos
            </span>
            <h3>{c.label}</h3>
            <p>{c.text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
function LocalityDirectory({ locality }: { locality: string }) {
  const list = establishments.filter((x) => x.locality === locality);
  const groups = [...new Set(list.map((x) => x.category))];
  return (
    <div className="mt-16">
      <h2 className="section-title mb-3">Directorio de {locality}</h2>
      <p className="text-muted-foreground mb-8">
        {list.length
          ? `${list.length} establecimientos publicados por Turismo La Costa para esta localidad.`
          : "Turismo La Costa todavía no publica establecimientos para esta localidad en sus directorios."}
      </p>
      {groups.map((g) => (
        <details key={g} className="mb-4 border-b pb-4" open={groups.length <= 2}>
          <summary className="cursor-pointer font-semibold text-lg flex items-center gap-3">
            <CategoryIcon category={g} /> {g} ({list.filter((x) => x.category === g).length})
          </summary>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {list
              .filter((x) => x.category === g)
              .map((x) => (
                <li key={x.slug} className="min-w-0">
                  <Link to="/establecimientos/$slug" params={{ slug: x.slug }} className="font-medium hover:text-primary">
                    {x.name}
                  </Link>
                  <span className="block text-sm text-muted-foreground truncate">{x.address}</span>
                </li>
              ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
