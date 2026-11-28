import { GeneratedImage_a53_about__content_2_1 } from "../../components/generated-assets";

export default function AboutStory() {
  return (
    <section className="w-full" style={{ backgroundColor: "#fff7ea" }}>
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <h2
          className="text-center text-3xl font-bold md:text-4xl"
          style={{ color: "#2b1d14", fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Story &amp; Expertise Split Band
        </h2>

        <div className="mt-10 grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <div className="relative h-72 w-full overflow-hidden rounded-xl md:h-80">
            <GeneratedImage_a53_about__content_2_1 className="h-full w-full object-cover" />
          </div>

          <div className="space-y-5">
            <p
              className="text-base leading-relaxed"
              style={{ color: "#2b2b2b", fontFamily: "'DM Sans', sans-serif" }}
            >
              Poki Cards began with our founder&apos;s lifelong passion for
              collecting — from trading cards on the playground to hunting down
              rare holographics at conventions. What started as a small hobby
              shop grew into a trusted destination for collectors, fans, and
              duelists across Oregon, with a reputation built one honest
              interaction at a time.
            </p>
            <p
              className="text-base leading-relaxed"
              style={{ color: "#2b2b2b", fontFamily: "'DM Sans', sans-serif" }}
            >
              Today that same passion translates into deep market knowledge. We
              track availability and current-date pricing across sets and
              graded conditions every day, so every quote we prepare is
              accurate, fair, and grounded in real collector expertise —
              whether you are after a childhood favorite or the next prize for
              your binder.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
