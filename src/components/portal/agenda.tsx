import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, LayoutGrid, MapPin, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Cover, LocalitySelect } from "./shared";
import { images, normalize, official } from "@/data/tourism";
import { eventStatus, guideItems, guideSources, guideCategories, guideEvents, localityMatches, monthNames, occursOn, hasVerifiedLocation, type GuideItem } from "@/data/summer-guide";

function localToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Buenos_Aires", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
export function GuideCard({ item }: { item: GuideItem }) {
  return <article className="result-card guide-card">
    <div className="flex items-center gap-2 text-nature mb-3"><CalendarDays size={18}/><span className="eyebrow">{item.agendaCategory}</span></div>
    <p className="guide-date">{item.dateLabel ? `${item.dateLabel} · ${item.year ?? "Año pendiente"}` : "Fecha pendiente de completar"}</p>
    <Link to="/agenda/$slug" params={{ slug: item.slug }}><h3>{item.name}</h3></Link>
    <p><MapPin size={13} className="inline mr-1"/>{item.locality ?? "Localidad pendiente de completar"}{item.address && <><br/>{item.address}</>}</p>
    {item.free && <p className="text-nature">{item.price}</p>}
    <Button variant="link" asChild className="px-0"><Link to="/agenda/$slug" params={{ slug: item.slug }}>Ver ficha <ArrowUpRight/></Link></Button>
  </article>;
}
export function AgendaPage() {
  const [view, setView] = useState("cards");
  const [month, setMonth] = useState(() => new Date(2026, 11, 1));
  const [locality, setLocality] = useState("Todas");
  const [category, setCategory] = useState("Todas");
  const [date, setDate] = useState("");
  const [query, setQuery] = useState("");
  const [free, setFree] = useState(false);
  const [period, setPeriod] = useState("all");
  const [today, setToday] = useState("2026-11-30");
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [limit, setLimit] = useState(24);
  useEffect(() => { setToday(localToday()); const timer = setInterval(() => setToday(localToday()), 60000); return () => clearInterval(timer); }, []);
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const offset = (month.getDay() + 6) % 7;
  const results = guideItems.filter((item) => localityMatches(item, locality) &&
    (category === "Todas" || item.agendaCategory === category) &&
    normalize(item.name + " " + (item.locality ?? "") + " " + (item.address ?? "")).includes(normalize(query)) &&
    (!free || item.free === true) &&
    (!date || occursOn(item, Number(date.slice(5, 7)), Number(date.slice(8, 10)), Number(date.slice(0, 4)))) &&
    (period === "all" || (period === "activities" ? item.kind === "activity" : period === "reference" ? item.kind === "reference" : eventStatus(item, today) === period)))
    .sort((a,b) => {
      const key = (x: GuideItem) => x.year && x.month ? `${x.year}-${String(x.month).padStart(2,"0")}-${String(x.days?.[0] ?? 1).padStart(2,"0")}` : "9999";
      return key(a).localeCompare(key(b));
    });
  const monthEvents = results.filter((x) => x.year === month.getFullYear() && x.month === month.getMonth() + 1);
  const selected = selectedDay ? monthEvents.filter((x) => occursOn(x, month.getMonth() + 1, selectedDay, month.getFullYear())) : monthEvents;
  const updateMonth = (delta: number) => { setMonth(new Date(month.getFullYear(), month.getMonth() + delta, 1)); setSelectedDay(null); };
  return <>
    <Cover title="Siempre hay algo para disfrutar" description="Descubrí todo lo que sucede en La Costa durante el año." image={images["santa-muelle"]} eyebrow="AGENDA · VERANO 2027"/>
    <section className="container-wide section-space">
      <div className="section-heading"><div><span className="eyebrow text-nature">DICIEMBRE 2026 — MARZO 2027</span><h2 className="section-title">Encuentros junto al mar</h2></div><Button variant="outline" asChild><a href={official + "/EVENTOS/"} target="_blank" rel="noreferrer">Agenda oficial <ArrowUpRight/></a></Button></div>
      <div className="filter-bar">
        <input className="filter-input flex-1" aria-label="Buscar en la agenda" placeholder="Evento, actividad o lugar…" value={query} onChange={(e) => {setQuery(e.target.value);setLimit(24);}}/>
        <LocalitySelect value={locality} onChange={(v) => {setLocality(v);setLimit(24);}}/>
        <select className="filter-input" aria-label="Categoría del evento" value={category} onChange={(e) => {setCategory(e.target.value);setLimit(24);}}><option value="Todas">Todas las categorías</option>{guideCategories.map((c) => <option key={c}>{c}</option>)}</select>
        <input type="date" className="filter-input" aria-label="Fecha del evento" value={date} onChange={(e) => {setDate(e.target.value);setSelectedDay(null); if(e.target.value) setMonth(new Date(Number(e.target.value.slice(0,4)), Number(e.target.value.slice(5,7))-1, 1));}}/>
      </div>
      <div className="agenda-controls">
        <select className="filter-input" aria-label="Período de la agenda" value={period} onChange={(e) => {setPeriod(e.target.value);setLimit(24);}}>
          <option value="all">Toda la guía</option><option value="upcoming">Próximos eventos</option><option value="past">Eventos anteriores</option><option value="activities">Actividades sin fecha</option><option value="reference">Lugares y servicios</option>
        </select>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={free} onChange={(e) => setFree(e.target.checked)} className="accent-primary"/>Entrada gratuita confirmada</label>
        <div className="flex gap-2 ml-auto">{[{id:"cards",label:"Ver tarjetas",Icon:LayoutGrid},{id:"list",label:"Ver lista",Icon:List},{id:"calendar",label:"Ver calendario",Icon:CalendarDays}].map(({id,label,Icon}) => <Button key={id} variant={view === id ? "default" : "outline"} size="icon" aria-label={label} aria-pressed={view === id} onClick={() => setView(id)}><Icon/></Button>)}</div>
        <Button variant="link" onClick={() => {setQuery("");setLocality("Todas");setCategory("Todas");setDate("");setFree(false);setPeriod("all");setLimit(24);setSelectedDay(null);}}>Limpiar filtros</Button>
      </div>
      <p className="text-sm text-muted-foreground mb-7">{results.length} resultados · {guideEvents.length} eventos con fecha en la guía · Las propuestas sin fecha no ocupan días del calendario.</p>
      {view === "calendar" ? <>
        <div className="flex items-center justify-between mb-6"><Button variant="outline" size="icon" aria-label="Mes anterior" onClick={() => updateMonth(-1)}><ChevronLeft/></Button><h2 className="font-display text-2xl capitalize">{month.toLocaleDateString("es-AR",{month:"long",year:"numeric"})}</h2><Button variant="outline" size="icon" aria-label="Mes siguiente" onClick={() => updateMonth(1)}><ChevronRight/></Button></div>
        <div className="calendar-grid agenda-calendar">
          {["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"].map((d) => <div key={d} className="calendar-day calendar-head">{d}</div>)}
          {Array.from({length:offset + days},(_,i) => {const day = i-offset+1; const count = monthEvents.filter((x) => occursOn(x,month.getMonth()+1,day,month.getFullYear())).length;
            return <div className={`calendar-day ${count ? "has-events" : ""}`} key={i}>{i >= offset && <Button variant={selectedDay === day ? "default" : "ghost"} className="calendar-date-button" aria-label={`${day} ${monthNames[month.getMonth()]}: ${count} eventos`} aria-pressed={selectedDay === day} onClick={() => setSelectedDay(selectedDay === day ? null : day)}><span>{day}</span>{count > 0 && <span className="calendar-count">{count}</span>}</Button>}</div>;})}
        </div>
        <h3 className="font-display text-2xl my-7">{selectedDay ? `${selectedDay} de ${monthNames[month.getMonth()]}` : "Eventos del mes"}</h3>
        <div className="result-grid">{selected.map((x) => <GuideCard item={x} key={x.slug}/>)}</div>{!selected.length && <div className="empty-state"><h3>Sin eventos para esta fecha</h3><p>Las actividades sin fecha se encuentran en la vista de tarjetas o lista.</p></div>}
      </> : <>
        <div className={view === "list" ? "agenda-list" : "result-grid"}>{results.slice(0,limit).map((x) => <GuideCard key={x.slug} item={x}/>)}</div>
        {!results.length && <div className="empty-state"><h3>No encontramos coincidencias</h3><p>Probá otra fecha o cambiá los filtros.</p></div>}
        {results.length > limit && <div className="text-center mt-8"><Button variant="outline" onClick={() => setLimit(limit+24)}>Ver más propuestas <ChevronRight/></Button></div>}
      </>}
      <div className="mt-14 border-t pt-8"><h2 className="section-title mb-5">La guía, página por página</h2><p className="text-sm text-muted-foreground leading-7 mb-5">Los años fueron confirmados por el responsable del portal. Horarios, precios, organizadores y ubicaciones no publicados permanecen pendientes. “Eclipse Solar” conserva el nombre del documento; no implica una verificación astronómica.</p><div className="detail-links">{guideSources.map((s) => <Button variant="outline" asChild key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.title}<ArrowUpRight/></a></Button>)}</div><Button variant="link" className="px-0 mt-4" asChild><a href={official + "/wp-content/uploads/2026/11/AGENDA-VERANO-2027-1.pdf"} target="_blank" rel="noreferrer">Documento oficial completo <ArrowUpRight/></a></Button></div>
    </section>
  </>;
}
export function GuideDetail({ item }: { item: GuideItem }) {
  const pending = "Pendiente de completar";
  const location = hasVerifiedLocation(item);
  const fields = [
    ["Fechas", item.dateLabel ? `${item.dateLabel} · ${item.year ?? "Año pendiente"}` : pending],
    ["Horarios", item.hours ?? pending], ["Localidad", item.locality ?? pending], ["Dirección", item.address ?? pending],
    ["Coordenadas", location ? `${item.latitude}, ${item.longitude}` : pending],
    ["Entrada / precio", item.price ?? pending], ["Organizador", item.organizer ?? pending], ["Contacto", item.contact ?? pending],
    ["Imagen promocional", item.image ? "Disponible" : pending],
  ];
  const firstDay = item.days?.[0]; const lastDay = item.days?.at(-1);
  const iso = (day: number) => `${item.year}-${String(item.month).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
  const schema = item.kind === "event" && item.year && item.month && firstDay && lastDay ? {"@context":"https://schema.org", "@type":"Event", name:item.name, description:item.description,startDate:iso(firstDay),endDate:iso(lastDay), ...(item.locality ? {location:{"@type":"Place",name:item.locality,...(item.address ? {address:item.address} : {})}} : {})} : null;
  return <>
    <Cover title={item.name} description={item.dateLabel ? `${item.dateLabel} · ${item.year}` : item.sourceSection} image={images["santa-muelle"]} eyebrow={item.kind === "event" ? "AGENDA DE LA COSTA" : "PROPUESTAS DE LA GUÍA"}/>
    <section className="container-wide section-space"><div className="detail-content">
      <Button variant="link" asChild className="px-0"><Link to="/agenda"><ChevronLeft/>Volver a la agenda</Link></Button>
      <h2 className="section-title">{item.sourceSection}</h2><p>{item.description}</p>
      <dl className="guide-fields">{fields.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <p className="text-sm">La fotografía de portada corresponde al destino, no es una imagen promocional del evento.</p>
      <div className="detail-links">
        <Button asChild><a href={item.source} target="_blank" rel="noreferrer">Consultar la página de la guía <ArrowUpRight/></a></Button>
        {location ? <Button variant="outline" asChild><Link to="/mapa-turistico" search={{punto:item.slug}}>Ver ubicación en el mapa <MapPin/></Link></Button> : <p>Ubicación en el mapa pendiente de verificación.</p>}
        {item.contact?.startsWith("@") && <Button variant="outline" asChild><a href={"https://www.instagram.com/" + item.contact.slice(1)} target="_blank" rel="noreferrer">Instagram <ArrowUpRight/></a></Button>}
        {item.contact?.startsWith("www.") && <Button variant="outline" asChild><a href={"https://" + item.contact} target="_blank" rel="noreferrer">Sitio web <ArrowUpRight/></a></Button>}
      </div>
      <h2 className="section-title">Fuente de la información</h2><p>{item.sourceTitle} · Página {item.sourcePage} del fragmento adjunto.</p><p>Confirmá la programación vigente antes de viajar. Los datos no especificados en la guía siguen pendientes, sin suponer horarios, gratuidad ni una sede exacta.</p>
    </div></section>
    {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>}
  </>;
}
