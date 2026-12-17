"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import * as L from "lucide-react";
import { personal } from "@/data/personal";
import { socialLinks } from "@/data/social-links";
import { projects, categories, type Project } from "@/data/projects";
import { t, nav, services, skills, faq, type Lang } from "@/data/translations";

const icons: Record<string, L.LucideIcon> = { PenTool: L.PenTool, Layers: L.Layers, CreditCard: L.CreditCard, FileText: L.FileText, Presentation: L.Presentation, ImageIcon: L.Image, Mail: L.Mail, Share2: L.Share2, Monitor: L.Monitor, Layout: L.Layout, MousePointerClick: L.MousePointerClick, Code: L.Code };
const socialIcon: Record<string, L.LucideIcon> = { facebook: L.Facebook, linkedin: L.Linkedin, youtube: L.Youtube, behance: L.Palette, fiverr: L.Briefcase, instagram: L.Instagram };
const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.6 } };

function Social({ className = "" }: { className?: string }) {
  return (<ul className={`flex gap-3 ${className}`}>
    {socialLinks.filter((s) => s.url).map((s) => { const I = socialIcon[s.id] ?? L.Link; return (
      <li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}
        className="grid place-items-center w-10 h-10 rounded-full border border-line text-mute hover:text-gold hover:border-gold transition"><I size={18} /></a></li>); })}
  </ul>);
}
const Title = ({ children }: { children: React.ReactNode }) => (<motion.h2 {...fade} className="serif text-3xl md:text-5xl mb-12">{children}<span className="block w-12 h-px bg-gold mt-4" /></motion.h2>);
const Btn = ({ href, children, solid }: { href: string; children: React.ReactNode; solid?: boolean }) => (
  <a href={href} className={`px-7 py-3 rounded-full text-sm tracking-wide transition ${solid ? "bg-gold text-black hover:opacity-90" : "border border-gold text-gold hover:bg-gold hover:text-black"}`}>{children}</a>);

export default function Site() {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");
  const [filter, setFilter] = useState("all");
  const [sel, setSel] = useState<Project | null>(null);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [status, setStatus] = useState<"idle" | "ok">("idle");
  const [errs, setErrs] = useState<Record<string, string>>({});
  const tr = t[lang] as Record<string, string> & { nav: string[] };

  useEffect(() => {
    try {
      const l = localStorage.getItem("lang") as Lang | null; if (l) setLang(l);
      const th = localStorage.getItem("theme") as "dark" | "light" | null; if (th) setTheme(th);
    } catch {}
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; document.documentElement.lang = lang; try { localStorage.setItem("theme", theme); localStorage.setItem("lang", lang); } catch {} }, [theme, lang]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    nav.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const shown = projects.filter((p) => filter === "all" || p.category === filter);
  const waLink = `https://wa.me/${personal.whatsapp}`;

  function go(kind: "email" | "wa") {
    const form = document.getElementById("contact-form") as HTMLFormElement;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const er: Record<string, string> = {};
    if (!d.name?.trim()) er.name = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email ?? "")) er.email = "Invalid email";
    if (!d.subject?.trim()) er.subject = "Required";
    if ((d.message ?? "").trim().length < 10) er.message = "At least 10 characters";
    setErrs(er); if (Object.keys(er).length) return;
    const body = `Name: ${d.name}\nEmail: ${d.email}\nService: ${d.service}\n\n${d.message}`;
    if (kind === "email") window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
    else window.open(`${waLink}?text=${encodeURIComponent(`${d.subject}\n\n${body}`)}`, "_blank", "noopener,noreferrer");
    setStatus("ok");
  }
  const field = "w-full bg-bg2 border border-line rounded-xl px-4 py-3 focus:border-gold outline-none";
  const sec = "max-w-6xl mx-auto px-6 py-24";

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 backdrop-blur bg-bg/80 border-b border-line">
        <nav aria-label="Main" className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <a href="#home" className="serif tracking-[0.25em] text-gold text-sm">FAIZA ISLAM</a>
          <ul className="hidden xl:flex gap-6 text-sm">
            {nav.map((id, i) => (<li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined} className={active === id ? "text-gold" : "text-mute hover:text-fg"}>{tr.nav[i]}</a></li>))}
          </ul>
          <div className="flex items-center gap-2">
            {personal.cvUrl && <a href={personal.cvUrl} download className="hidden md:inline text-xs border border-gold text-gold rounded-full px-4 py-2 hover:bg-gold hover:text-black transition">{tr.cv}</a>}
            <button onClick={() => setLang(lang === "en" ? "bn" : "en")} className="text-xs px-3 py-2 border border-line rounded-full hover:border-gold" aria-label="Switch language">{lang === "en" ? "বাংলা" : "EN"}</button>
            <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="w-9 h-9 grid place-items-center border border-line rounded-full hover:border-gold" aria-label="Toggle theme">{theme === "dark" ? <L.Sun size={16} /> : <L.Moon size={16} />}</button>
            <button className="xl:hidden w-9 h-9 grid place-items-center" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>{menu ? <L.X /> : <L.Menu />}</button>
          </div>
        </nav>
        {menu && <ul className="xl:hidden px-6 pb-6 grid gap-4 bg-bg">{nav.map((id, i) => (<li key={id}><a href={`#${id}`} onClick={() => setMenu(false)} className="block py-1">{tr.nav[i]}</a></li>))}</ul>}
      </header>

      <main>
        <section id="home" className="min-h-screen max-w-6xl mx-auto px-6 pt-32 pb-16 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-gold tracking-[0.3em] text-xs mb-6">{personal.title.toUpperCase()}</p>
            <h1 className="serif text-4xl md:text-6xl leading-tight">{tr.heroTitle}</h1>
            <p className="text-mute mt-6 max-w-lg leading-relaxed">{tr.heroSub}</p>
            <div className="flex flex-wrap gap-3 mt-8"><Btn href="#portfolio" solid>{tr.work}</Btn><Btn href="#contact">{tr.contact}</Btn>{personal.cvUrl && <Btn href={personal.cvUrl}>{tr.cv}</Btn>}</div>
            <Social className="mt-8" />
          </motion.div>
          <div className="relative aspect-[4/5] max-w-sm mx-auto w-full rounded-3xl border border-line bg-bg2 overflow-hidden grid place-items-center">
            {personal.photo ? <Image src={personal.photo} alt="Faiza Islam portrait" fill priority className="object-cover" sizes="400px" />
              : <div className="text-center text-mute text-sm p-6"><L.User size={48} className="mx-auto text-gold mb-3" />Portrait placeholder<br />Add photo in data/personal.ts</div>}
          </div>
        </section>

        <section id="about" className={sec}><Title>{tr.aboutTitle}</Title>
          <motion.div {...fade} className="grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-5 text-mute leading-relaxed text-lg"><p>{tr.about1}</p><p>{tr.about2}</p></div>
            <dl className="space-y-4 text-sm"><div><dt className="text-gold">{tr.expTitle}</dt><dd>{personal.experience}</dd></div><div><dt className="text-gold">{tr.location}</dt><dd>{personal.location}</dd></div></dl>
          </motion.div></section>

        <section id="skills" className={sec}><Title>{tr.skillsTitle}</Title>
          <div className="grid sm:grid-cols-2 gap-6">{skills.filter((s) => s.items.length).map((s) => (
            <motion.div {...fade} key={s.cat} className="bg-bg2 border border-line rounded-2xl p-6"><h3 className="serif text-xl mb-4">{s.cat}</h3>
              <div className="flex flex-wrap gap-2">{s.items.map((i) => <span key={i} className="text-sm border border-gold/40 text-gold rounded-full px-4 py-1.5">{i}</span>)}</div></motion.div>))}</div></section>

        <section id="services" className={sec}><Title>{tr.servicesTitle}</Title>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{services.map(([en, bn, desc, ic]) => { const I = icons[ic]; return (
            <motion.article {...fade} whileHover={{ y: -6 }} key={en} className="bg-bg2 border border-line hover:border-gold/60 rounded-2xl p-7 transition-colors">
              <I className="text-gold mb-5" size={26} /><h3 className="serif text-xl">{lang === "en" ? en : bn}</h3>
              <p className="text-mute text-sm mt-3 leading-relaxed">{desc}</p>
              <a href="#contact" className="inline-flex items-center gap-1 text-gold text-sm mt-5">{tr.learnMore} <L.ArrowRight size={14} /></a></motion.article>); })}</div></section>

        <section id="portfolio" className={sec}><Title>{tr.portfolioTitle}</Title>
          <div className="flex flex-wrap gap-2 mb-10">{["all", ...categories].map((c) => (
            <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c} className={`text-sm px-4 py-2 rounded-full border transition ${filter === c ? "bg-gold text-black border-gold" : "border-line text-mute hover:border-gold"}`}>{c === "all" ? tr.all : c}</button>))}</div>
          {shown.length === 0 ? <p className="text-mute border border-dashed border-line rounded-2xl p-12 text-center">{tr.emptyProjects}</p> :
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{shown.map((p) => (
              <motion.article layout {...fade} key={p.id} className="bg-bg2 border border-line rounded-2xl overflow-hidden group">
                <div className="relative aspect-[4/3] bg-black"><Image src={p.image} alt={p.title} fill className="object-cover group-hover:scale-105 transition duration-700" sizes="(max-width:768px) 100vw, 33vw" /></div>
                <div className="p-6"><p className="text-gold text-xs tracking-widest">{p.category.toUpperCase()}</p><h3 className="serif text-xl mt-2">{p.title}</h3>
                  {p.tools.length > 0 && <p className="text-mute text-xs mt-2">{p.tools.join(" · ")}</p>}
                  <button onClick={() => setSel(p)} className="text-gold text-sm mt-4 inline-flex items-center gap-1">{tr.viewProject} <L.ArrowRight size={14} /></button></div></motion.article>))}</div>}
        </section>

        <section id="experience" className={sec}><Title>{tr.expTitle}</Title>
          <motion.div {...fade} className="border-l border-gold pl-8 max-w-xl"><p className="text-gold text-sm">{personal.experience}</p><h3 className="serif text-2xl mt-1">{tr.expRole}</h3><p className="text-mute mt-2">{tr.expText}</p></motion.div></section>

        <section id="testimonials" className={sec}><Title>{tr.testTitle}</Title><p className="text-mute border border-dashed border-line rounded-2xl p-12 text-center">{tr.testEmpty}</p></section>

        <section id="faq" className={sec}><Title>{tr.faqTitle}</Title>
          <div className="max-w-3xl divide-y divide-line border-y border-line">{faq.map(([q, a], i) => (
            <div key={q}><button onClick={() => setFaqOpen(faqOpen === i ? null : i)} aria-expanded={faqOpen === i} className="w-full flex justify-between items-center gap-4 py-5 text-left"><span>{q}</span><L.ChevronDown size={18} className={`text-gold shrink-0 transition ${faqOpen === i ? "rotate-180" : ""}`} /></button>
              <AnimatePresence initial={false}>{faqOpen === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="text-mute overflow-hidden pb-5 leading-relaxed">{a}</motion.p>}</AnimatePresence></div>))}</div></section>

        <section id="contact" className={sec}><Title>{tr.contactTitle}</Title>
          <div className="grid md:grid-cols-5 gap-12">
            <div className="md:col-span-2 space-y-5 text-sm">
              <p className="serif text-xl">{personal.name}</p>
              <a className="flex gap-3 items-center hover:text-gold" href={`mailto:${personal.email}`}><L.Mail size={18} className="text-gold" />{personal.email}</a>
              <a className="flex gap-3 items-center hover:text-gold" href={waLink} target="_blank" rel="noopener noreferrer"><L.MessageCircle size={18} className="text-gold" />{personal.whatsappDisplay}</a>
              <p className="flex gap-3 items-center"><L.MapPin size={18} className="text-gold" />{personal.location}</p><Social />
            </div>
            <form id="contact-form" onSubmit={(e) => { e.preventDefault(); go("email"); }} noValidate className="md:col-span-3 grid gap-4">
              {([["name", tr.name, "text"], ["email", tr.email, "email"], ["subject", tr.subject, "text"]] as const).map(([n, label, type]) => (
                <div key={n}><label htmlFor={n} className="text-sm text-mute block mb-1">{label}</label><input id={n} name={n} type={type} className={field} aria-invalid={!!errs[n]} />{errs[n] && <p role="alert" className="text-red-400 text-xs mt-1">{errs[n]}</p>}</div>))}
              <div><label htmlFor="service" className="text-sm text-mute block mb-1">{tr.service}</label><select id="service" name="service" className={field}>{services.map(([en]) => <option key={en}>{en}</option>)}</select></div>
              <div><label htmlFor="message" className="text-sm text-mute block mb-1">{tr.message}</label><textarea id="message" name="message" rows={5} className={field} aria-invalid={!!errs.message} />{errs.message && <p role="alert" className="text-red-400 text-xs mt-1">{errs.message}</p>}</div>
              <div className="flex flex-wrap gap-3"><button type="submit" className="bg-gold text-black rounded-full px-7 py-3 hover:opacity-90">{tr.send}</button><button type="button" onClick={() => go("wa")} className="border border-gold text-gold rounded-full px-7 py-3 hover:bg-gold hover:text-black transition">{tr.sendWa}</button></div>
              <p role="status" className="text-gold">{status === "ok" ? tr.ok : ""}</p>
            </form></div></section>
      </main>

      <footer className="border-t border-line">
        <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10 text-sm">
          <div><p className="serif tracking-[0.25em] text-gold">FAIZA ISLAM</p><p className="text-mute mt-4 max-w-xs">{tr.footerText}</p></div>
          <ul className="grid grid-cols-2 gap-2 text-mute">{nav.map((id, i) => <li key={id}><a href={`#${id}`} className="hover:text-gold">{tr.nav[i]}</a></li>)}</ul>
          <div className="space-y-3"><a href={`mailto:${personal.email}`} className="block hover:text-gold">{personal.email}</a><a href={waLink} target="_blank" rel="noopener noreferrer" className="block hover:text-gold">{personal.whatsappDisplay}</a><Social /></div>
        </div>
        <div className="border-t border-line text-xs text-mute max-w-6xl mx-auto px-6 py-6 flex justify-between"><p>© {new Date().getFullYear()} Faiza Islam. {tr.rights}</p><a href="#home" className="hover:text-gold">{tr.top} ↑</a></div>
      </footer>

      <a href={waLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-lg hover:scale-105 transition"><L.MessageCircle /></a>

      <AnimatePresence>{sel && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/80 grid place-items-center p-6" onClick={() => setSel(null)} role="dialog" aria-modal="true" aria-label={sel.title}>
          <div onClick={(e) => e.stopPropagation()} className="bg-bg2 border border-line rounded-2xl max-w-2xl w-full overflow-hidden">
            <div className="relative aspect-[4/3] bg-black"><Image src={sel.image} alt={sel.title} fill className="object-contain" sizes="672px" /></div>
            <div className="p-6"><p className="text-gold text-xs tracking-widest">{sel.category.toUpperCase()}</p><h3 className="serif text-2xl mt-1">{sel.title}</h3><p className="text-mute mt-3 text-sm">{sel.description}</p><p className="text-mute text-xs mt-3">{sel.tools.join(" · ")}</p>
              <button onClick={() => setSel(null)} className="mt-5 text-gold text-sm">Close</button></div></div></motion.div>)}</AnimatePresence>
    </>
  );
}
