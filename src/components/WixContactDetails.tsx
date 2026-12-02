import { Container } from "./ui-kit";
import { contact } from "@/src/data/content";

export default function WixContactDetails() {
  return <section className="bg-slate-50 py-20"><Container className="grid gap-10 md:grid-cols-3">
    <div><h2 className="heading text-2xl">CONTACT US</h2><div className="mt-5 grid gap-2"><a href="mailto:kagum.app@gmail.com">kagum.app@gmail.com</a><a href={contact.phoneHref}>{contact.phone}</a></div></div>
    <div><h2 className="heading text-2xl">HEADQUARTERS (HQ)</h2><p className="mt-5 leading-relaxed">{contact.hq.join(" ")}</p></div>
    <div><h2 className="heading text-2xl">OUR BRANCHES</h2><p className="mt-5 leading-relaxed">{contact.branch.join(" ")}</p><p className="mt-5 leading-relaxed">{contact.bangi.join(" ")}</p></div>
  </Container></section>;
}
