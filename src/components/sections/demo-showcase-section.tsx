import Image from "next/image";
import Link from "next/link";
import { portfolioItems } from "@/content/portfolio";
import { PortfolioCard } from "@/components/portfolio/portfolio-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionBadge } from "@/components/ui/section-badge";
import { Icon } from "@/components/icons";

const featuredIds = ["burger-bazaar", "new-vision", "vastukar"];
const featuredItems = featuredIds.flatMap((id) => {
  const item = portfolioItems.find((portfolioItem) => portfolioItem.id === id);
  return item ? [item] : [];
});

const portfolioCategories = [
  { id: "restaurants", label: "Food & Cafés", previewId: "burger-bazaar", match: ["Restaurants"] },
  { id: "clinics", label: "Clinics", previewId: "new-vision", match: ["Clinics & Doctors"] },
  { id: "architects", label: "Architects", previewId: "vastukar", match: ["Architects"] },
  { id: "retail", label: "Fashion", previewId: "darzies-couture", match: ["Retail Shops"] },
];

const previewImage = (id: string) => portfolioItems.find((item) => item.id === id)?.image;

export function DemoShowcaseSection() {
  return (
    <section id="work" className="section-shell scroll-mt-28 bg-transparent px-4 pb-14 pt-20 sm:px-6 sm:pb-16 sm:pt-24 lg:px-8 lg:pb-20 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <Reveal y={14}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <SectionBadge label="Portfolio" />
              <h2 className="font-display mt-5 text-[30px] font-bold leading-[1.08] tracking-[-0.05em] text-[#0b1b2e] sm:text-[40px] lg:text-[46px]">
                Built for real businesses.
                <span className="block bg-[linear-gradient(95deg,#00A9FF_0%,#1E78FF_55%,#3B5BFF_100%)] bg-clip-text pb-1 text-transparent">Designed around every brand.</span>
              </h2>
            </div>
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 lg:justify-end [&::-webkit-scrollbar]:hidden">
              {portfolioCategories.map((category) => (
                <Link
                  key={category.id}
                  href={`/portfolio?category=${category.id}`}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-[#d3e4f3] bg-white py-1 pl-1 pr-4 text-[13px] font-semibold text-[#17344f] transition duration-300 hover:border-[#0b1b2e] hover:text-[#0b1b2e]"
                >
                  {previewImage(category.previewId) ? (
                    <span className="relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-black/5">
                      <Image src={previewImage(category.previewId)!} alt="" fill sizes="32px" className="object-cover object-top" aria-hidden />
                    </span>
                  ) : null}
                  {category.label}
                </Link>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {featuredItems.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} y={18} className="h-full md:last:col-span-2 md:last:mx-auto md:last:w-[calc(50%-10px)] lg:last:col-span-1 lg:last:mx-0 lg:last:w-auto">
              <PortfolioCard item={item} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} y={10}>
          <div className="mt-8 flex items-center justify-start sm:mt-10">
            <Link href="/portfolio" className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#0b1b2e] pl-5 pr-1.5 text-[14px] font-semibold tracking-[-0.01em] text-white transition duration-300 hover:bg-[#13294a]">
              View all {portfolioItems.length} projects
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10"><Icon name="chevron-right" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" /></span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
