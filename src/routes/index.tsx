import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  BedDouble,
  Utensils,
  Compass,
  Map,
  Car,
  FileText,
  Headphones,
  Trees,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { images, localities, experiences } from "@/data/tourism";
import { PhotoCard, pageHead } from "@/components/portal/shared";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Descubrí La Costa",
      "Un destino, miles de experiencias. Encontrá tu próximo lugar favorito frente al mar.",
      images.coast,
    ),
  component: Home,
});
function Home() {
  const featured = [localities[0], localities[5], localities[3]].filter((x) => x !== undefined);
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={images.coast}
          alt="Vista panorámica de las playas de La Costa"
          fetchPriority="high"
        />
        <div className="container-wide hero-content reveal">
          <div className="eyebrow">BUENOS AIRES, ARGENTINA · TODO EL AÑO</div>
          <h1 className="display-title">
            Descubrí
            <br />
            <em>La Costa</em>
          </h1>
          <p className="hero-description">
            Un destino, miles de experiencias.
            <br />
            Encontrá tu próximo lugar favorito frente al mar.
          </p>
          <div className="hero-buttons">
            <Button variant="coastal" size="lg" asChild>
              <Link to="/localidades">
                Explorar destinos <ArrowUpRight />
              </Link>
            </Button>
            <Button variant="hero" size="lg" asChild>
              <Link to="/experiencias">
                Descubrir experiencias <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="container-wide hero-bottom">
          <div className="hero-location">
            <MapPin size={16} />
            <div>
              San Clemente del Tuyú
              <div className="mt-1 opacity-70 text-[9px]">PARTIDO DE LA COSTA</div>
            </div>
          </div>
          <a href="#localidades" className="scroll-label flex gap-3 items-center">
            Dejá que el mar te lleve <ArrowDown size={19} />
          </a>
          <span className="flex items-center gap-3">
            <span className="w-9 h-px bg-inverse" /> 01{" "}
            <span className="opacity-60">/ LA COSTA</span>
          </span>
        </div>
      </section>
      <div className="container-wide">
        <div className="search-band">
          <div className="search-prompt">¿Qué te gustaría hacer?</div>
          <Link className="search-option" to="/alojamientos">
            <BedDouble />
            <span>¿Dónde alojarte?</span>
          </Link>
          <Link className="search-option" to="/que-hacer">
            <Compass />
            <span>¿Qué hacer?</span>
          </Link>
          <Link className="search-option" to="/gastronomia">
            <Utensils />
            <span>¿Dónde comer?</span>
          </Link>
          <Link className="search-option" to="/localidades">
            <MapPin />
            <span>¿Qué localidad visitar?</span>
          </Link>
          <Button size="icon" className="search-submit" aria-label="Explorar el mapa" asChild>
            <Link to="/mapa-turistico">
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
      <section className="container-wide section-space" id="localidades">
        <div className="section-heading">
          <div>
            <div className="eyebrow">14 LOCALIDADES, UN MISMO MAR</div>
            <h2 className="section-title">Un lugar para cada manera de viajar</h2>
            <p className="section-intro">
              Desde playas llenas de vida hasta la calma de los bosques.
              <br className="hidden sm:block" /> Encontrá ese rincón que se siente como tuyo.
            </p>
          </div>
          <Button variant="link" asChild className="view-all">
            <Link to="/localidades">
              Todas las localidades <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div className="photo-grid">
          {featured.map((item) => (
            <PhotoCard key={item.slug} item={item} description />
          ))}
        </div>
      </section>
      <section className="editorial-band">
        <div className="container-wide section-space">
          <div className="section-heading">
            <div>
              <div className="eyebrow">EL DESTINO LO ELEGÍS VOS</div>
              <h2 className="section-title">Encontrá tu manera de vivir La Costa</h2>
            </div>
            <Button variant="link" asChild className="view-all">
              <Link to="/experiencias">
                Todas las experiencias <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <div className="experience-grid">
            {[experiences[0], experiences[6], experiences[2], experiences[3]]
              .filter((x) => x !== undefined)
              .map((item) => (
                <PhotoCard key={item.slug} item={item} />
              ))}
          </div>
        </div>
      </section>
      <section className="container-wide section-space">
        <div className="map-promo">
          <div className="map-promo-copy">
            <div className="eyebrow text-nature">CADA RINCÓN, MÁS CERCA</div>
            <h2 className="display-title">
              Tu próxima aventura
              <br />
              <em>está en el mapa.</em>
            </h2>
            <p>
              Playas, muelles, paseos y lugares que vale la pena conocer. Explorá La Costa, encontrá
              tus favoritos y armá tu propio recorrido.
            </p>
            <Button size="lg" asChild>
              <Link to="/mapa-turistico">
                <Map size={17} />
                Explorar el mapa turístico <ArrowUpRight />
              </Link>
            </Button>
            <div className="flex gap-5 mt-7 text-xs text-muted-foreground">
              <span className="flex gap-2 items-center">
                <MapPin size={14} />
                Localidades
              </span>
              <span className="flex gap-2 items-center">
                <Trees size={14} />
                Naturaleza
              </span>
              <span className="flex gap-2 items-center">
                <Compass size={14} />
                Atractivos
              </span>
            </div>
          </div>
          <Link to="/mapa-turistico" className="map-promo-visual">
            <img src={images.map} alt="Mapa turístico del Partido de La Costa" loading="lazy" />
            <div className="map-label">
              <MapPin size={20} className="text-primary" />
              <div>
                14 localidades para descubrir
                <div className="text-[10px] text-muted-foreground mt-1">
                  El recorrido lo elegís vos
                </div>
              </div>
              <ArrowUpRight size={17} />
            </div>
          </Link>
        </div>
      </section>
      <section className="container-wide pb-20">
        <div className="section-heading">
          <div>
            <div className="eyebrow">DISFRUTÁ, DESCANSÁ, VOLVÉ</div>
            <h2 className="section-title">Los pequeños placeres del viaje</h2>
          </div>
        </div>
        <div className="split-grid">
          <Link to="/gastronomia" className="photo-card">
            <img src={images.food} alt="Gastronomía de La Costa" loading="lazy" />
            <div className="photo-caption">
              <span className="eyebrow">SABORES DE NUESTRO LUGAR</span>
              <h3>Sabores para disfrutar frente al mar</h3>
              <p>Un encuentro con la cocina y la identidad local.</p>
            </div>
            <span className="card-arrow">
              <ArrowUpRight size={15} />
            </span>
          </Link>
          <Link to="/alojamientos" className="photo-card">
            <img src={images.east} alt="Entorno natural de Costa del Este" loading="lazy" />
            <div className="photo-caption">
              <span className="eyebrow">TU LUGAR PARA DESCANSAR</span>
              <h3>Quedate un poco más</h3>
              <p>Frente al mar, en el bosque o cerca de todo.</p>
            </div>
            <span className="card-arrow">
              <ArrowUpRight size={15} />
            </span>
          </Link>
        </div>
      </section>
      <section className="bg-sand">
        <div className="container-wide py-12 flex flex-wrap items-center justify-between gap-6">
          <div>
            <div className="eyebrow text-nature mb-3">SIEMPRE HAY ALGO PARA DISFRUTAR</div>
            <h2 className="section-title">La Costa, todo el año</h2>
            <p className="section-intro">
              Cultura, encuentros y actividades en nuestras localidades.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/agenda">
              Consultar agenda <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <div className="container-wide">
        <div className="travel-strip">
          <Link to="/planifica-tu-viaje">
            <Car />
            <div>
              Cómo llegar
              <div className="text-muted-foreground text-[10px] mt-1">
                El camino hacia tu descanso
              </div>
            </div>
          </Link>
          <Link to="/folletos">
            <FileText />
            <div>
              Mapas y folletos
              <div className="text-muted-foreground text-[10px] mt-1">La Costa en tus manos</div>
            </div>
          </Link>
          <Link to="/contacto">
            <Headphones />
            <div>
              Atención al turista
              <div className="text-muted-foreground text-[10px] mt-1">Estamos para acompañarte</div>
            </div>
          </Link>
          <Link to="/comercios-y-servicios">
            <Compass />
            <div>
              Comercios y servicios
              <div className="text-muted-foreground text-[10px] mt-1">
                Nuestra comunidad, cerca tuyo
              </div>
            </div>
          </Link>
        </div>
      </div>
    </>
  );
}
