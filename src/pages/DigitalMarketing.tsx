import { useState } from "react";
import { PricingSection, type DigitalPlanSelection } from "@/components/ui/pricing";
import DigitalApplication from "@/src/components/DigitalApplication";
import { FormGraphic } from "@/src/components/SectionGraphics";
import { Container, PageBanner, SectionTitle } from "@/src/components/ui-kit";
import WixContactDetails from "@/src/components/WixContactDetails";
import { services } from "@/src/data/content";
import { welcome } from "@/src/data/wix-copy";

const offers = [
  { title: "SOCIAL MEDIA MANAGEMENT", subtitle: "(FACEBOOK, INSTAGRAM, TIKTOK)", price: "RM 56", note: "PER POST, WITH SCHEDULING , & COPYWRITING" },
  { title: "DIGITAL ADVERTISING SERVICES", subtitle: "", price: "RM 100", note: "PER MANAGEMENT FEE" },
  { title: "CONTENT CREATION", subtitle: "(FACEBOOK, INSTAGRAM, TIKTOK)", price: "RM 50", note: "PER POST, WITH COPYWRITING" },
  { title: "WEB DEVELOPMENT", subtitle: "Single Landing Page · Corporate Business Website · Blog · E-commerce · Custom", price: "RM 500", note: "WITH CUSTOM DESIGN" },
];

const performance = [
  {
    brand: "Kagum Academy",
    description: "Training and development performance across owned social channels.",
    platforms: [
      { name: "Facebook & Instagram", views: "27.1K", reach: "36.1K", profile: "1.4K", engagement: "489" },
      { name: "TikTok", views: "61K", reach: "43.2K", profile: "1.3K", engagement: "1.6K + 29 + 362" },
    ],
  },
  {
    brand: "Kagum Digital",
    description: "Digital marketing performance across owned social channels.",
    platforms: [
      { name: "Facebook & Instagram", views: "Facebook 3,685 · Instagram 3,688", reach: "2.4K", profile: "78", engagement: "105" },
      { name: "TikTok", views: "20.8K", reach: "16.2K", profile: "415", engagement: "761 + 14 + 88" },
    ],
  },
];

export default function DigitalMarketing() {
  const [selection, setSelection] = useState<DigitalPlanSelection>();
  function selectPlan(plan: DigitalPlanSelection) {
    setSelection(plan);
    document.getElementById("digital-application")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
  }
  return <main>
    <PageBanner eyebrow="Services" title="Kagum Digital" text={welcome} image={services.find(s => s.id === "digital")!.image} video="/assets/KagumDigitalFootage.mp4" />
    <section className="py-20"><Container><SectionTitle eyebrow="OUR CHANNELS" title="IMPACT" text="Performance figures reported from Kagum Academy and Kagum Digital social media analytics." /><div className="mt-12 grid gap-8 xl:grid-cols-2">{performance.map((account) => <article key={account.brand} className="overflow-hidden rounded-xl border border-slate-200 bg-white"><div className="border-b border-slate-200 bg-slate-50 p-7"><p className="text-xs font-bold uppercase tracking-[.2em] text-brand">Social performance</p><h3 className="heading mt-3 text-3xl">{account.brand}</h3><p className="mt-3 text-sm leading-relaxed text-slate-600">{account.description}</p></div><div className="divide-y divide-slate-200">{account.platforms.map((platform) => <section key={platform.name} className="p-7"><h4 className="text-sm font-extrabold uppercase tracking-[.16em] text-ink">{platform.name}</h4><dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7"><div><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Video views</dt><dd className="heading mt-2 break-words text-2xl text-brand">{platform.views}</dd></div><div><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Audience reached</dt><dd className="heading mt-2 text-2xl text-brand">{platform.reach}</dd></div><div><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Profile views</dt><dd className="heading mt-2 text-2xl text-brand">{platform.profile}</dd></div><div><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Engaged audience</dt><dd className="heading mt-2 break-words text-2xl text-brand">{platform.engagement}</dd></div></dl></section>)}</div></article>)}</div><p className="mt-6 text-center text-xs leading-relaxed text-slate-500">Facebook, Instagram and TikTok use different measurement methods. TikTok engagement figures are shown exactly as reported and are not combined with Meta engaged-audience figures.</p></Container></section>
    <section className="pb-20"><Container><div className="grid gap-8 md:grid-cols-3">{[["Improve brand visibilities", "Help people find your products with ads that appear in related results and brand pages."], ["Reach new followers", "Make your brand or services stand out with engaging creative formats."], ["Sell your image with efficiency", "By using keywords to appear in relevant results, you can engage viewers who have yet to discover your brand."]].map(([title, text]) => <article key={title}><h3 className="heading text-xl">{title}</h3><p className="mt-4 leading-relaxed text-slate-600">{text}</p></article>)}</div></Container></section>
    <section className="bg-slate-50 py-20"><Container><SectionTitle eyebrow="OUR" title="SERVICES" /><div className="mt-10 grid gap-6 md:grid-cols-2">{offers.map((offer) => <article key={offer.title} className="rounded-xl bg-white p-8"><h3 className="heading text-2xl">{offer.title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-500">{offer.subtitle}</p><p className="mt-8 text-xs font-bold tracking-widest">AS LOW AS</p><p className="heading mt-2 text-5xl text-brand">{offer.price}<span className="ml-2 text-xl">+</span></p><p className="mt-4 text-xs font-bold leading-relaxed">{offer.note}</p></article>)}</div></Container></section>
    <PricingSection onSelect={selectPlan} />
    <section id="digital-application" className="scroll-mt-24 bg-ink py-20"><Container><div className="form-panel mx-auto max-w-2xl rounded-xl bg-white p-8 md:p-12"><FormGraphic kind="digital" /><h2 className="heading text-3xl">APPLY SERVICES HERE!</h2><DigitalApplication selection={selection} /></div></Container></section>
    <WixContactDetails />
  </main>;
}
