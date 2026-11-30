import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Waves, Search, Menu, X, ArrowUpRight, ChevronDown, MapPin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { searchItems, official } from "@/data/tourism";
import { ItemLink } from "./shared";
const nav = [
  { name: "Inicio", to: "/" },
  { name: "Descubrí La Costa", to: "/descubri-la-costa" },
  { name: "Localidades", to: "/localidades" },
  { name: "Qué hacer", to: "/que-hacer" },
  { name: "Experiencias", to: "/experiencias" },
  { name: "Gastronomía", to: "/gastronomia" },
  { name: "Alojamientos", to: "/alojamientos" },
  { name: "Balnearios", to: "/balnearios" },
  { name: "Agencias de viajes", to: "/agencias-de-viajes" },
  { name: "Comercios y servicios", to: "/comercios-y-servicios" },
  { name: "Mapa turístico", to: "/mapa-turistico" },
  { name: "Agenda", to: "/agenda" },
] as const;
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="La Costa, inicio">
      <Waves size={36} strokeWidth={1.4} />
      <div>
        <div className="brand-name">La Costa</div>
        <div className="brand-sub">UN LUGAR PARA VOLVER</div>
      </div>
    </Link>
  );
}
export function PortalShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 40);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    setMenu(false);
    setSearch(false);
  }, [pathname]);
  const results = searchItems(query, category);
  return (
    <>
      <header className={`site-header ${scrolled || menu ? "solid" : ""}`}>
        <div className="container-wide">
          <div className="header-top">
            <Brand />
            <div className="flex items-center gap-6">
              <Link
                to="/planifica-tu-viaje"
                className="header-utility text-xs flex gap-2 items-center"
              >
                Tu próxima escapada empieza acá <ArrowUpRight size={14} />
              </Link>
              <Button
                variant={scrolled ? "outline" : "hero"}
                onClick={() => setSearch(true)}
                className="h-9 text-xs"
              >
                <Search size={14} />
                <span className="hidden sm:inline">Buscá tu próxima experiencia</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="mobile-toggle"
                onClick={() => setMenu(!menu)}
                aria-label={menu ? "Cerrar menú" : "Abrir menú"}
              >
                {menu ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
          <nav className="header-nav" aria-label="Navegación principal">
            {nav.map((n) => (
              <div key={n.to} className="nav-group">
                <Link to={n.to} className="nav-link flex items-center gap-1">
                  {n.name}
                  {["Descubrí La Costa", "Qué hacer", "Experiencias"].includes(n.name) && (
                    <ChevronDown size={10} />
                  )}
                </Link>
                {n.name === "Descubrí La Costa" && (
                  <div className="nav-dropdown">
                    <Link to="/descubri-la-costa">Nuestro destino</Link>
                    <Link to="/planifica-tu-viaje">Planificá tu viaje</Link>
                    <Link to="/folletos">Mapas y folletos</Link>
                    <Link to="/contacto">Atención al turista</Link>
                  </div>
                )}
                {["Qué hacer", "Experiencias"].includes(n.name) && (
                  <div className="nav-dropdown">
                    <Link to="/experiencias/$slug" params={{ slug: "playas-y-naturaleza" }}>
                      Playas y naturaleza
                    </Link>
                    <Link to="/experiencias/$slug" params={{ slug: "turismo-cultural" }}>
                      Turismo cultural
                    </Link>
                    <Link to="/que-hacer">Lugares imperdibles</Link>
                    <Link to="/experiencias">Todas las experiencias</Link>
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
        {menu && (
          <nav className="mobile-menu" aria-label="Navegación móvil">
            {nav.map((n) => (
              <Link to={n.to} key={n.to}>
                {n.name}
              </Link>
            ))}
            <Link to="/planifica-tu-viaje">Planificá tu viaje</Link>
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="container-wide">
          <div className="footer-grid">
            <div className="footer-brand">
              <Brand />
              <p>
                Mar, naturaleza y momentos para compartir. Descubrí el Partido de La Costa, un
                destino para disfrutar todo el año.
              </p>
              <a
                href={official}
                target="_blank"
                rel="noreferrer"
                className="inline-flex mt-5 text-xs gap-2 items-center"
              >
                Turismo La Costa · Sitio oficial <ArrowUpRight size={13} />
              </a>
            </div>
            <div className="footer-links">
              <h3>Descubrí</h3>
              <Link to="/localidades">Nuestras localidades</Link>
              <Link to="/experiencias">Experiencias</Link>
              <Link to="/que-hacer">Lugares imperdibles</Link>
              <Link to="/agenda">Agenda</Link>
            </div>
            <div className="footer-links">
              <h3>Tu viaje</h3>
              <Link to="/alojamientos">Dónde alojarte</Link>
              <Link to="/gastronomia">Dónde comer</Link>
              <Link to="/comercios-y-servicios">Comercios y servicios</Link>
              <Link to="/mapa-turistico">Mapa turístico</Link>
            </div>
            <div className="footer-links">
              <h3>Información turística</h3>
              <Link to="/planifica-tu-viaje">Cómo llegar</Link>
              <Link to="/folletos">Mapas y folletos</Link>
              <Link to="/contacto">Atención al turista</Link>
              <a
                href="https://www.instagram.com/turismolacosta/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2"
              >
                <Instagram size={14} />
                Turismo La Costa
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} La Costa · Portal turístico</span>
            <span>Partido de La Costa · Buenos Aires · Argentina</span>
          </div>
        </div>
      </footer>
      <Dialog open={search} onOpenChange={setSearch}>
        <DialogContent className="max-w-2xl max-h-[85svh] overflow-auto">
          <DialogTitle className="font-display text-3xl font-normal">
            Encontrá tu lugar en La Costa
          </DialogTitle>
          <div className="filter-bar mt-4">
            <input
              autoFocus
              className="filter-input flex-1"
              placeholder="Localidades, atractivos, experiencias…"
              aria-label="Buscar en el portal"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              className="filter-input"
              aria-label="Categoría de búsqueda"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {[
                "Todas",
                "Localidades",
                "Experiencias",
                "Atractivos turísticos",
                "Cultura y museos",
                "Restaurantes",
                "Cafeterías",
                "Hoteles",
                "Apart hoteles",
              ].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="text-xs text-muted-foreground">
            {query ? `${results.length} resultados` : "Lugares para empezar a descubrir"}
          </div>
          {results.slice(0, 20).map((item) => (
            <div onClick={() => setSearch(false)} key={item.category + item.slug}>
              <ItemLink item={item} className="search-result">
                {item.image ? (
                  <img src={item.image} alt="" />
                ) : (
                  <span className="flex items-center justify-center w-[75px] h-[58px] bg-secondary rounded shrink-0">
                    <MapPin size={23} />
                  </span>
                )}
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.category}</p>
                </div>
                <ArrowUpRight className="ml-auto" size={17} />
              </ItemLink>
            </div>
          ))}
          {results.length === 0 && (
            <p className="py-8 text-muted-foreground">
              No encontramos resultados. Probá con otra localidad o experiencia.
            </p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
