import { describe, expect, it } from "vitest";
import { localities, searchItems } from "@/data/tourism";
import { verifiedMapPoints } from "@/data/map-points";
import { establishments, directionsUrl } from "@/data/establishments";
describe("Verified tourist content", () => {
  it("includes the required localities and only the 14 preserved district localities", () => {
    expect(localities.map((x) => x.slug)).toEqual([
      "san-clemente",
      "las-toninas",
      "costa-chica",
      "santa-teresita",
      "mar-del-tuyu",
      "costa-del-este",
      "aguas-verdes",
      "lucila-del-mar",
      "costa-azul",
      "san-bernardo",
      "mar-de-ajo",
      "nueva-atlantis",
      "punta-medanos",
      "costa-esmeralda",
    ]);
    expect(localities.some((x) => x.name === "Pinamar")).toBe(false);
  });
  it("keeps official attraction coordinates without substituting a locality center", () => {
    const carabela = verifiedMapPoints.find((x) => x.slug === "carabela-santa-maria");
    expect(carabela?.latitude).toBe(-36.5443423);
    expect(carabela?.longitude).toBe(-56.6886528);
    expect(carabela?.address).toBe("Avenida 41, Santa Teresita");
  });
  it("does not add businesses without verified coordinates to the map", () => {
    expect(
      verifiedMapPoints.filter((x) => ["Hoteles", "Restaurantes"].includes(x.category)),
    ).toEqual([]);
    expect(establishments.find((x) => x.slug === "costanera-mar")?.address).toBe(
      "Av. Costanera Nº 2429",
    );
  });
  it("keeps every record of the six official directories", () => {
    const count = (c: string) => establishments.filter((x) => x.category === c).length;
    expect(establishments.length).toBe(518);
    expect(count("Agencias de viajes")).toBe(9);
    expect(count("Campings")).toBe(21);
    expect(establishments.filter((x) => x.directory === "balnearios").length).toBe(50);
    expect(new Set(establishments.map((x) => x.slug)).size).toBe(establishments.length);
  });
  it("searches localities and establishments without requiring accents", () => {
    expect(searchItems("Mar de Ajo", "Localidades").map((x) => x.slug)).toEqual(["mar-de-ajo"]);
    expect(searchItems("Costanera Mar", "Hoteles").map((x) => x.slug)).toEqual(["costanera-mar"]);
    expect(searchItems("Costanera Mar", "Restaurantes")).toEqual([]);
  });
  it("uses the published address for business map searches", () => {
    const url = new URL(directionsUrl("Av. Costanera Nº 2429", "San Clemente del Tuyú"));
    expect(url.searchParams.get("query")).toBe(
      "Av. Costanera Nº 2429, San Clemente del Tuyú, Buenos Aires, Argentina",
    );
  });
});
