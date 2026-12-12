import Image from "next/image";
import Link from "next/link";
import type { PortfolioItem } from "@/content/portfolio";

export function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <article className="group flex h-full flex-col rounded-[26px] border border-[#e2ecf6] bg-white p-2.5 shadow-[0_22px_50px_-38px_rgba(8,40,110,0.5)] transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#cfe0f2] hover:shadow-[0_34px_70px_-40px_rgba(20,70,200,0.45)]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[19px] bg-[linear-gradient(160deg,#eef5ff,#dce9fb)]">
        <Image
          src={item.image}
          alt={`${item.title} OneLink portfolio preview`}
          quality={88}
          fill
          sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 92vw"
          className="object-cover object-[50%_20%] transition duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 py-1 pl-1 pr-3 text-[11.5px] font-semibold text-[#0b2a55] shadow-[0_6px_16px_-10px_rgba(8,40,110,0.6)]">
          <span className="relative h-6 w-6 overflow-hidden rounded-full ring-1 ring-black/5">
            <Image src={item.image} alt="" fill sizes="24px" className="object-cover object-top" aria-hidden />
          </span>
          {item.label ?? item.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <h3 className="font-display text-[20px] font-semibold tracking-[-0.03em] text-[#0b1b2e]">{item.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-[14px] font-medium leading-[1.6] text-[#5d6f82]">{item.description}</p>
        <div className="mt-auto flex items-center gap-2 pt-5">
          <a href={item.href} target="_blank" rel="noreferrer" className="ol-btn ol-btn-primary !h-11 flex-1 !px-4 !text-[13.5px]">
            View Live
            <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 11l6-6" /><path d="M6 5h5v5" /></svg>
          </a>
          <Link href="/#contact" className="ol-btn ol-btn-outline !h-11 flex-1 !px-4 !text-[13.5px]">
            Get This Style
          </Link>
        </div>
      </div>
    </article>
  );
}
