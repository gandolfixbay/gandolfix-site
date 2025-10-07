import React from "react";
import { motion } from "framer-motion";
import {
  Wrench,
  Droplets,
  PanelsTopLeft,
  ShieldCheck,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Instagram,
  CheckCircle2,
  Home,
  Flashlight,
  Ruler,
  House,
  Vacuum,
} from "lucide-react";

const brand = {
  name: "GandolFix — Home Solutions",
  phone: "+1 (408) 498-3160",
  email: "gandolfixbay@gmail.com",
  location: "425 Pin Oak Dr, Sunnyvale, CA 94086",
  serviceArea: "Serving the Greater San Francisco Bay Area (up to 100 miles)",
};

const CTAButtons = ({ large = false }: { large?: boolean }) => (
  <div className={`flex flex-wrap gap-3 ${large ? "mt-6" : ""}`}>
    <a
      href={`mailto:${brand.email}?subject=Free%20Quote%20Request&body=Hi%20GandolFix!%20I’d%20like%20a%20free%20quote.%20My%20address%20is:%20[street,%20city].%20Services%20I’m%20interested%20in:%20[choose].%20Preferred%20date:%20[mm/dd].`}
      className={`inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 font-medium shadow hover:shadow-md`}
    >
      <Sparkles className="h-5 w-5" /> Get a Free Quote
    </a>
    <a
      href={`tel:${brand.phone.replace(/[^+0-9]/g, "")}`}
      className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 font-medium hover:bg-neutral-50"
    >
      <Phone className="h-5 w-5" /> Call Now
    </a>
  </div>
);

const Section = ({ id, title, subtitle, children }: { id?: string; title?: string; subtitle?: string; children: React.ReactNode }) => (
  <section id={id} className="py-16 md:py-24">
    <div className="mx-auto max-w-7xl px-4">
      {title && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 md:mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">{title}</h2>
          {subtitle && <p className="mt-3 text-neutral-600 max-w-2xl">{subtitle}</p>}
        </motion.div>
      )}
      {children}
    </div>
  </section>
);

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-2xl shadow-lg bg-white border border-neutral-100 ${className}`}>{children}</div>
);

const Nav = () => (
  <header className="sticky top-0 z-40 w-full backdrop-blur bg-white/80 border-b border-neutral-100">
    <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">
      <a href="#home" className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-xl bg-yellow-400 flex items-center justify-center shadow">
          <Home className="h-5 w-5 text-neutral-900" />
        </div>
        <span className="font-semibold tracking-tight">GandolFix</span>
      </a>
      <nav className="hidden md:flex items-center gap-7 text-sm">
        <a href="#services" className="hover:text-neutral-900 text-neutral-600">Services</a>
        <a href="#why" className="hover:text-neutral-900 text-neutral-600">Why Us</a>
        <a href="#packages" className="hover:text-neutral-900 text-neutral-600">Packages</a>
        <a href="#gallery" className="hover:text-neutral-900 text-neutral-600">Gallery</a>
        <a href="#reviews" className="hover:text-neutral-900 text-neutral-600">Reviews</a>
        <a href="#faq" className="hover:text-neutral-900 text-neutral-600">FAQ</a>
        <a href="#contact" className="hover:text-neutral-900 text-neutral-600">Contact</a>
      </nav>
      <a
        href={`tel:${brand.phone.replace(/[^+0-9]/g, "")}`}
        className="hidden md:inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-4 py-2 font-medium shadow hover:shadow-md"
      >
        <Phone className="h-4 w-4" /> Call Now
      </a>
    </div>
  </header>
);

const Hero = () => (
  <section id="home" className="bg-gradient-to-b from-neutral-50 to-white py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-yellow-100 text-yellow-900 px-3 py-1 text-sm font-medium">
          <Sparkles className="h-4 w-4" /> Bay Area • Residential • Reliable
        </span>
        <h1 className="mt-4 text-4xl md:text-5xl font-semibold leading-tight">
          Your Home Deserves to Shine
        </h1>
        <p className="mt-4 text-neutral-600 md:text-lg max-w-prose">
          Fast, professional cleaning for windows, solar panels, roofs & gutters, pressure washing, house cleaning, and carpet cleaning. Free quotes in minutes.
        </p>
        <CTAButtons large />
        <p className="mt-6 text-sm text-neutral-500 flex items-center gap-2">
          <MapPin className="h-4 w-4" /> {brand.location} • {brand.serviceArea}
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-neutral-700">
          {["100% Satisfaction Guaranteed", "Fully Insured", "Local Bay Area Team", "Fast Photo Estimates"].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {item}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <Card>
          <div className="p-6 md:p-8">
            <p className="text-sm text-neutral-500 mb-3">Before & After — Bay Area Homes</p>
            <div className="grid grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-24 bg-neutral-100 rounded-xl shadow-inner" />
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  </section>
);

const Services = () => (
  <Section id="services" title="Our Services" subtitle="Clear choices. Fast results. Pick what you need and get a free quote.">
    <div className="grid md:grid-cols-4 gap-6">
      {[
        { icon: <Droplets className="h-6 w-6" />, title: "Window Cleaning", desc: "Inside & outside, tracks, screens, skylights. Spot‑free finish." },
        { icon: <PanelsTopLeft className="h-6 w-6" />, title: "Solar Panel Cleaning", desc: "Safe wash to boost output. Pigeon‑proof mesh available." },
        { icon: <Wrench className="h-6 w-6" />, title: "Roof Cleaning", desc: "Moss removal and soft‑wash when needed." },
        { icon: <Wrench className="h-6 w-6" />, title: "Gutter Cleaning", desc: "Debris removal and downspout flush. Guard install on request." },
        { icon: <Flashlight className="h-6 w-6" />, title: "Pressure Washing", desc: "Driveways, walkways, patios, decks, fences, siding." },
        { icon: <House className="h-6 w-6" />, title: "House Cleaning", desc: "Full interior cleaning: kitchens, bathrooms, floors, dusting." },
        { icon: <Vacuum className="h-6 w-6" />, title: "Carpet Cleaning", desc: "Deep stains, pet odor treatment, steam cleaning." },
        { icon: <Ruler className="h-6 w-6" />, title: "Inspections & Reports", desc: "Photo proof and simple maintenance recommendations." },
      ].map((s) => (
        <Card key={s.title}>
          <div className="p-6">
            <div className="h-11 w-11 rounded-xl bg-neutral-900 text-white flex items-center justify-center shadow">
              {s.icon}
            </div>
            <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-neutral-700">{s.desc}</p>
            <a href="#contact" className="mt-4 inline-flex items-center gap-2 text-neutral-900 font-medium">
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Card>
      ))}
    </div>
  </Section>
);

const WhyUs = () => (
  <Section id="why" title="Why Choose GandolFix" subtitle="Simple, honest, and local. We do it right the first time.">
    <div className="grid md:grid-cols-4 gap-6">
      {[
        { label: "Satisfaction Guarantee", text: "You approve the result before payment." },
        { label: "Insured & Equipped", text: "Professional tools and safety on every job." },
        { label: "Local Experts", text: "Sunnyvale‑based. We know Bay Area homes." },
        { label: "Fast Quotes", text: "Text us photos and get pricing in minutes." },
      ].map((i) => (
        <Card key={i.label}>
          <div className="p-6">
            <h4 className="font-semibold">{i.label}</h4>
            <p className="mt-2 text-neutral-700">{i.text}</p>
          </div>
        </Card>
      ))}
    </div>
    <CTAButtons large />
  </Section>
);

const Packages = () => (
  <Section id="packages" title="Popular Packages" subtitle="Transparent base pricing. Final quote depends on size, access, and condition.">
    <div className="grid md:grid-cols-3 gap-6">
      {[
        {
          name: "Exterior Pro",
          price: "$499+",
          items: ["Exterior window cleaning (up to 25)", "Gutter clean (basic)", "Driveway pressure wash"],
          featured: false,
        },
        {
          name: "Full Home Care",
          price: "$699+",
          items: ["House cleaning (standard) • 3‑bed baseline", "Exterior windows (up to 20)", "Carpet: 3 rooms steam clean"],
          featured: true,
        },
        {
          name: "Move‑Out / Prep for Sale",
          price: "$899+",
          items: ["Deep house clean", "Windows in/out (up to 20)", "Carpet steam clean + deodorize"],
          featured: false,
        },
      ].map((p) => (
        <Card key={p.name} className={`${p.featured ? "ring-2 ring-yellow-400" : ""} overflow-hidden`}>
          <div className={`p-6 ${p.featured ? "bg-yellow-50" : "bg-white"}`}>
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="mt-2 text-3xl font-bold">{p.price}</p>
          </div>
          <div className="p-6 pt-0">
            <ul className="space-y-2 text-neutral-700">
              {p.items.map((it) => (
                <li key={it} className="flex items-start gap-2"><ShieldCheck className="mt-1 h-4 w-4 text-emerald-600" /> {it}</li>
              ))}
            </ul>
            <a href="#contact" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-neutral-900 text-white px-4 py-2 font-medium hover:bg-neutral-800">
              Request This Package <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Card>
      ))}
    </div>
  </Section>
);

const Gallery = () => (
  <Section id="gallery" title="Before & After Gallery" subtitle="Real results from Bay Area homes. Replace with your own photos.">
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="aspect-video rounded-xl bg-neutral-100 shadow-inner" />
      ))}
    </div>
  </Section>
);

const Reviews = () => (
  <Section id="reviews" title="What Homeowners Say" subtitle="Trusted across the Bay Area for quality and reliability.">
    <div className="grid md:grid-cols-3 gap-6">
      {[
        { quote: "Windows look brand new. Fast and professional!", name: "Brian C.", loc: "Burlingame, CA" },
        { quote: "Solar panels are performing better — and the pigeon mesh is spotless.", name: "Leslie A.", loc: "San Francisco, CA" },
        { quote: "On time, fair pricing, and super friendly.", name: "Pallavi P.", loc: "Sunnyvale, CA" },
      ].map((r) => (
        <Card key={r.name}>
          <div className="p-6">
            <p className="text-neutral-700">“{r.quote}”</p>
            <div className="mt-4 text-sm text-neutral-500">{r.name} • {r.loc}</div>
          </div>
        </Card>
      ))}
    </div>
  </Section>
);

const FAQs = () => (
  <Section id="faq" title="FAQ" subtitle="Quick answers to common questions.">
    <div className="grid md:grid-cols-2 gap-6">
      {[
        {
          q: "How do I get a quote?",
          a: "Click ‘Get a Free Quote’ and send 2‑3 photos. We’ll reply with pricing and the first available date.",
        },
        {
          q: "Are you insured?",
          a: "Yes. We’re fully insured and use professional equipment for every job.",
        },
        {
          q: "Do you serve two‑story homes?",
          a: "Yes. We use ladders and pure‑water pole systems when needed for safety and quality.",
        },
        {
          q: "What payment methods do you accept?",
          a: "Card, Zelle, and Venmo. You pay after you approve the results.",
        },
        {
          q: "Do you offer recurring cleanings?",
          a: "Yes. Monthly, bi‑monthly, or seasonal plans for windows, house cleaning, and carpets.",
        },
        {
          q: "Can you work with short notice?",
          a: "Often yes. Text us and we’ll try to fit you in this week.",
        },
      ].map((f) => (
        <Card key={f.q}>
          <div className="p-6">
            <h4 className="font-medium">{f.q}</h4>
            <p className="mt-2 text-neutral-700">{f.a}</p>
          </div>
        </Card>
      ))}
    </div>
    <CTAButtons large />
  </Section>
);

const ContactCTA = () => (
  <Section id="contact" title="Get Your Free Quote Today" subtitle="Limited availability this week — contact us now.">
    <Card>
      <div className="p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-semibold">Fast, reliable, and local.</h3>
          <p className="mt-2 text-neutral-600">Serving Sunnyvale, San Jose, Palo Alto, San Mateo, and San Francisco.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${brand.email}?subject=Free%20Quote%20Request`} className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 font-medium shadow hover:shadow-md">
            <Sparkles className="h-5 w-5" /> Get a Free Quote
          </a>
          <a href={`tel:${brand.phone.replace(/[^+0-9]/g, "")}`} className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 font-medium hover:bg-neutral-50">
            <Phone className="h-5 w-5" /> {brand.phone}
          </a>
          <a href={`mailto:${brand.email}`} className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 font-medium hover:bg-neutral-50">
            <Mail className="h-5 w-5" /> {brand.email}
          </a>
        </div>
      </div>
    </Card>
  </Section>
);

const Footer = () => (
  <footer className="mt-16 border-t border-neutral-100">
    <div className="mx-auto max-w-7xl px-4 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div>
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-yellow-400 flex items-center justify-center shadow">
            <Home className="h-5 w-5 text-neutral-900" />
          </div>
          <span className="font-semibold">GandolFix — Home Solutions</span>
        </div>
        <p className="mt-3 text-sm text-neutral-600">{brand.location}</p>
        <p className="text-sm text-neutral-600">{brand.serviceArea}</p>
      </div>
      <div className="flex items-center gap-4">
        <a href={`tel:${brand.phone.replace(/[^+0-9]/g, "")}`} className="text-sm flex items-center gap-2"><Phone className="h-4 w-4" /> Call</a>
        <a href={`mailto:${brand.email}`} className="text-sm flex items-center gap-2"><Mail className="h-4 w-4" /> Email</a>
        <a href="https://instagram.com/dougandolfi" target="_blank" rel="noreferrer" className="text-sm flex items-center gap-2"><Instagram className="h-4 w-4" /> Instagram</a>
      </div>
    </div>
    <div className="bg-neutral-50 py-5">
      <p className="mx-auto max-w-7xl px-4 text-xs text-neutral-500">© {new Date().getFullYear()} GandolFix. All rights reserved.</p>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="text-neutral-900 selection:bg-yellow-200/60">
      <Nav />
      <Hero />
      <Services />
      <WhyUs />
      <Packages />
      <Gallery />
      <Reviews />
      <FAQs />
      <ContactCTA />
      <Footer />
      {/* Sticky Call Bar (mobile) */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 md:hidden">
        <a href={`mailto:${brand.email}?subject=Free%20Quote%20Request`} className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 font-medium shadow-xl mr-2">
          <Sparkles className="h-5 w-5" /> Free Quote
        </a>
        <a href={`tel:${brand.phone.replace(/[^+0-9]/g, "")}`} className="inline-flex items-center gap-2 rounded-full bg-neutral-900 text-white px-6 py-3 font-medium shadow-xl">
          <Phone className="h-5 w-5" /> Call
        </a>
      </div>
    </div>
  );
}
