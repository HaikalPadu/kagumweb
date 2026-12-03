import ServiceLogo from "@/src/components/ServiceLogo";
import { ButtonLink, Container, PageBanner, SectionTitle } from "@/src/components/ui-kit";
import { courseTracks, services, stats } from "@/src/data/content";
import EnquiryForm from "@/src/components/EnquiryForm";
import { ProgrammeGraphic } from "@/src/components/SectionGraphics";

export default function Academy() {
  const academy = services.find(s => s.id === "training-provider")!;
  const photos = Object.keys(import.meta.glob("/public/assets/photos/*.{jpg,jpeg,png,webp}")).filter(path => !path.includes("IMG_1205")).map(path => path.replace("/public", ""));
  return <main>
    <PageBanner eyebrow="Training & development" title="Kagum Academy" text={academy.description} image={academy.image} video="/assets/KagumAcademyFootage.mp4" serviceId="training-provider" />
    <section className="py-10"><Container className="grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map(stat => <div key={stat.label} className="rounded-lg bg-slate-50 p-6 text-center"><p className="heading text-4xl text-brand">{stat.value}</p><p className="mt-3 text-xs font-bold uppercase">{stat.label}</p></div>)}</Container></section>
    <section className="py-20"><Container><ServiceLogo id="training-provider" /><SectionTitle eyebrow="Our programmes" title="Build skills. Grow together." text="Explore our training pillars and course programmes." /><div className="mt-10 grid gap-5 md:grid-cols-3">{Object.entries(courseTracks).map(([track, courses], index) => <article key={track} className="programme-card"><ProgrammeGraphic index={index} /><h3 className="heading text-xl">{track}</h3><ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">{courses.slice(0,3).map(course => <li key={course} className="programme-course">{course}</li>)}</ul></article>)}</div><div className="mt-10"><ButtonLink to="/training">View all programmes</ButtonLink></div></Container></section>
    <section className="bg-slate-50 py-20"><Container><SectionTitle eyebrow="Upcoming programmes" title="Be part of our next programme" text="Dates and venues will be announced. Register your interest below to enquire about the next available session; registration is confirmed by our team." /><div className="mt-8 grid gap-5 md:grid-cols-3">{["Entrepreneurship", "Digital Marketing & Social Media", "Artificial Intelligence"].map(title => <article key={title} className="rounded-xl border bg-white p-6"><h3 className="heading text-xl">{title}</h3><p className="mt-3 text-sm text-slate-600">Next session: dates to be announced</p><a href="#programme-registration" className="mt-5 inline-block font-semibold text-brand" onClick={e => { e.preventDefault(); document.getElementById("programme-registration")?.scrollIntoView({behavior:"smooth"}); }}>Register interest →</a></article>)}</div></Container></section>
    <section className="py-20"><Container><SectionTitle eyebrow="Gallery" title="Kagum Academy in action" /><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{photos.map(src => <a key={src} href={src} target="_blank" rel="noreferrer"><img src={src} alt="Kagum Academy training activity" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" /></a>)}</div></Container></section>
    <section id="programme-registration" className="py-20 scroll-mt-24"><Container><EnquiryForm kind="programme" /></Container></section>
  </main>;
}
