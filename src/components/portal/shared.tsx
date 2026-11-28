import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type TourismItem } from "@/data/tourism";
export function pageHead(title: string, description: string, image?: string) {
  return {
    meta: [
      { title: `${title} · La Costa` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} · La Costa` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image?.startsWith("https://")
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
  };
}
export function ItemLink({
  item,
  children,
  className,
}: {
  item: TourismItem;
  children: React.ReactNode;
  className?: string;
}) {
  if ("directory" in item)
    return (
      <Link to="/establecimientos/$slug" params={{ slug: item.slug }} className={className}>
        {children}
      </Link>
    );
  if (item.category === "Localidades")
    return (
      <Link to="/localidades/$slug" params={{ slug: item.slug }} className={className}>
        {children}
      </Link>
    );
  if (item.category === "Experiencias")
    return (
      <Link to="/experiencias/$slug" params={{ slug: item.slug }} className={className}>
        {children}
      </Link>
    );
  return (
    <Link to="/atractivos/$slug" params={{ slug: item.slug }} className={className}>
      {children}
    </Link>
  );
}
export function PhotoCard({
  item,
  description = false,
}: {
  item: TourismItem;
  description?: boolean;
}) {
  return (
    <ItemLink item={item} className="photo-card">
      <img src={item.image} alt={item.name} loading="lazy" />
      <div className={`photo-caption ${description ? "has-arrow" : ""}`}>
        <span className="eyebrow">
          {item.locality && item.category !== "Localidades"
            ? item.locality
            : item.category === "Localidades"
              ? "Tu próximo destino"
              : item.category}
        </span>
        <h3>{item.name}</h3>
        {description && <p>{item.description.split(".")[0]}.</p>}
      </div>
      {description && (
        <span className="card-arrow">
          <ArrowUpRight size={15} />
        </span>
      )}
    </ItemLink>
  );
}
export function ResultCard({ item }: { item: TourismItem }) {
  return (
    <article className="result-card">
      <ItemLink item={item}>
        <img src={item.image} alt={item.name} loading="lazy" />
        <span className="eyebrow">
          {item.category}
          {item.locality && item.category !== "Localidades" ? ` · ${item.locality}` : ""}
        </span>
        <h3>{item.name}</h3>
      </ItemLink>
      <p>{item.description}</p>
      <Button variant="link" asChild className="px-0">
        <ItemLink item={item}>
          Conocer más <ArrowUpRight />
        </ItemLink>
      </Button>
    </article>
  );
}
export function Cover({
  title,
  description,
  image,
  eyebrow = "PARTIDO DE LA COSTA",
}: {
  title: string;
  description: string;
  image: string;
  eyebrow?: string;
}) {
  return (
    <section className="inner-cover">
      <img src={image} alt={title} />
      <div className="container-wide">
        <div className="breadcrumbs">
          <Link to="/">Inicio</Link>
          <span>/</span>
          <span>{title}</span>
        </div>
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="display-title">{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function LocalitySelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <select
      aria-label="Filtrar por localidad"
      className="filter-input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="Todas">Todas las localidades</option>
      {[
        "San Clemente del Tuyú",
        "Las Toninas",
        "Costa Chica",
        "Santa Teresita",
        "Mar del Tuyú",
        "Costa del Este",
        "Aguas Verdes",
        "La Lucila del Mar",
        "Costa Azul",
        "San Bernardo del Tuyú",
        "Mar de Ajó",
        "Nueva Atlantis",
        "Punta Médanos",
        "Costa Esmeralda",
      ].map((n) => (
        <option key={n}>{n}</option>
      ))}
    </select>
  );
}
