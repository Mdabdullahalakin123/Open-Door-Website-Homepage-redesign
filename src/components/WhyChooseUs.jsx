const TRUCK =
  'https://overheaddoorcookinlet.com/wp-content/uploads/2023/05/ohd-truck.webp'

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-16 md:py-24">
      <div className="mx-auto grid max-w-[1160px] items-center gap-12 px-6 md:grid-cols-2 md:gap-20">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 h-full w-full rounded-xl border-2 border-brand/70"
          />
          <div className="relative overflow-hidden rounded-xl shadow-lg shadow-black/10">
            <img
              src={TRUCK}
              alt="Vintage Overhead Door Company truck"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-6 pb-5 pt-16">
              <span aria-hidden="true" className="block h-1 w-10 bg-brand" />
              <p className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-white">
                100 years of service
              </p>
            </div>
          </div>
        </div>

        <div>
                    <div className="flex items-center gap-4">
            <span aria-hidden="true" className="block h-1 w-14 shrink-0 bg-brand" />
            <h3 className="font-nav text-sm font-bold uppercase tracking-[.16em] text-neutral-500">
              100 years of service
            </h3>
          </div>
          <h2 className="mt-6 font-display text-[clamp(38px,5.2vw,62px)] font-bold uppercase leading-[.98] tracking-tight">
            Why choose <span className="text-brand">us</span>
          </h2>

          <div aria-hidden="true" className="mt-6 flex items-center gap-3">
            <span className="h-px w-16 bg-brand" />
            <span className="h-px flex-1 bg-neutral-300" />
          </div>

          <p className="mt-6 text-lg font-medium leading-relaxed text-ink">
            Overhead Door™ has been a pioneer in garage doors and openers since 1921, and now
            works with more than 450 independent distributors nationwide.
          </p>
          <p className="mt-4 leading-relaxed text-neutral-600">
            Our trained, experienced staff has installed hundreds of residential and commercial
            doors and openers. Contact us for all your garage door sales, service and
            installation needs.
          </p>
        </div>
      </div>
    </section>
  )
}