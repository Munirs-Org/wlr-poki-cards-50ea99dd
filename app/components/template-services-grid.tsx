import { GeneratedImage_a53_service_area_master_template_10_pages__hero_1 } from "@/components/generated-assets";

const services = [
  {
    title: "Graded Cards",
    description:
      "Playfully curated graded slabs and sealed graded cards from every era.",
  },
  {
    title: "Booster Packs",
    description:
      "Plenty of every booster pack — fresh sets and classic releases.",
  },
  {
    title: "Singles Collection",
    description:
      "A collected solution and comparison of our broad singles collection.",
  },
  {
    title: "Rare Holographics",
    description:
      "Rare and sought-after holographic and full-art cards, carefully handled.",
  },
  {
    title: "Duelist Decks",
    description:
      "Tournament-ready, snowbound decks and duelist decks for battle.",
  },
  {
    title: "New Arrivals",
    description:
      "New holo releases, fresh holographic arrival stock and brand-new cards.",
  },
];

export default function TemplateServicesGrid() {
  return (
    <section
      id="available-local-services"
      className="w-full bg-[#f5ead8] py-12"
      aria-label="Available Local Services Grid"
    >
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {services.map(({ title, description }) => (
            <article
              key={title}
              className="flex flex-col overflow-hidden rounded-[10px] border-[1.5px] border-[#2b2118] bg-[#fdf6ec]"
            >
              <div className="h-28 w-full overflow-hidden bg-[#f5ead8]">
                <GeneratedImage_a53_service_area_master_template_10_pages__hero_1 className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-1.5 p-3">
                <h3 className="text-[15px] font-bold leading-tight text-[#2b2118]">
                  {title}
                </h3>
                <p className="text-[13px] leading-snug text-[#2b2118]/80">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
