import { createFileRoute } from "@tanstack/react-router";
import { useRef, useEffect, useState } from "react";
import heroImg from "@/assets/hero.jpg";
import heroImg2 from "@/assets/hero2.jpg";
import heroImg3 from "@/assets/hero3.jpg";
import {
  Network,
  Cpu,
  Wrench,
  ShieldCheck,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  Users,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Facebook,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const services = [
  {
    icon: Network,
    title: "IT Infrastructure",
    desc: "End-to-end network architecture, data center integration, and strategic IT consulting to support sustainable business growth.",
  },
  {
    icon: Cpu,
    title: "IT Products",
    desc: "Reliable hardware — servers, PCs, printers — paired with essential software: operating systems, security tools, and productivity suites.",
  },
  {
    icon: Wrench,
    title: "IT Services",
    desc: "Installation of CCTV and attendance systems, website development, ongoing IT support, and professional IT outsourcing.",
  },
  {
    icon: ShieldCheck,
    title: "Electronic Security",
    desc: "Complete security solutions — real-time CCTV surveillance, access control systems, and intelligent alarm systems.",
  },
];

const features = [
  {
    icon: Sparkles,
    title: "Innovative Products",
    desc: "Cutting-edge solutions engineered for efficiency and scale, turning operational challenges into measurable outcomes.",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    desc: "Skilled professionals working as an extension of your team, focused on delivering results and lasting partnerships.",
  },
  {
    icon: Clock,
    title: "24/7 Technical Support",
    desc: "Expert assistance available around the clock — minimizing downtime and keeping operations running smoothly.",
  },
];

const clients = Array.from({ length: 21 }, (_, i) => ({
  src: `https://sahabatsolusindo.com/assets/images/client/client-${i + 1}.png`,
  alt: `Client logo ${i + 1}`,
}));

const heroImages = [
  { src: heroImg, alt: "Abstract network infrastructure visualization" },
  { src: heroImg2, alt: "Modern data center server room" },
  { src: heroImg3, alt: "Digital network connections and nodes" },
];

function HeroCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const scrollTo = (i: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const itemWidth = el.firstElementChild?.clientWidth || el.clientWidth;
    el.scrollTo({ left: i * itemWidth, behavior: "smooth" });
    setIndex(i);
  };

  const next = () => scrollTo((index + 1) % heroImages.length);
  const prev = () => scrollTo((index - 1 + heroImages.length) % heroImages.length);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [index]);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={prev}
        className="absolute -left-3 top-1/2 z-10 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute -right-3 top-1/2 z-10 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
        aria-label="Next slide"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      <div
        ref={scrollRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth rounded-2xl border border-white/10 md:overflow-hidden"
        style={{ boxShadow: "var(--shadow-elegant)" }}
      >
        {heroImages.map((img, i) => (
          <div key={i} className="w-full flex-shrink-0 snap-center">
            <img
              src={img.src}
              alt={img.alt}
              width={1024}
              height={768}
              className="aspect-[4/3] w-full object-cover"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {heroImages.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => scrollTo(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-6 bg-accent" : "w-2 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <nav className="container-x flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground font-display font-bold">
              S
            </span>
            <span className="font-display text-sm font-semibold tracking-tight">
              Sahabat Jaya Solusindo
            </span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {[
              ["About", "#about"],
              ["Services", "#services"],
              ["Why Us", "#why"],
              ["Clients", "#clients"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Get in touch
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="top"
        className="relative overflow-hidden"
        style={{ background: "var(--gradient-hero)", color: "var(--hero-fg)" }}
      >
        <div className="container-x grid gap-12 py-24 md:py-32 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Established 2009
            </span>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
              IT solution partner
              <br />
              <span className="text-accent">for your business.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              We deliver the latest technology solutions — infrastructure, hardware, services,
              and security systems — engineered to help your business grow and operate with
              confidence.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                Explore services <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Contact us
              </a>
            </div>
          </div>
          <HeroCarousel />
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-b border-border">
        <div className="container-x grid gap-12 py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              About us
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Built on 15+ years of trust.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground lg:col-span-8">
            <p>
              Established in 2009, <span className="text-foreground font-medium">Sahabat Jaya Solusindo</span> provides
              the latest technology solutions tailored to your business needs. We understand the
              resource constraints many companies face, and we're here to answer the ever-changing
              demands of modern IT.
            </p>
            <p>
              With an experienced team behind every deployment, we help your business grow and
              operate at its full potential — from single installations to enterprise-wide
              infrastructure.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                ["15+", "Years"],
                ["21+", "Clients"],
                ["24/7", "Support"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-3xl font-semibold text-foreground">{n}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-b border-border bg-secondary/40">
        <div className="container-x py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Our services
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              A complete stack for modern operations.
            </h2>
            <p className="mt-4 text-muted-foreground">
              From network design to on-site security — one partner across every layer of your
              technology footprint.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {services.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="group bg-card p-8 transition-colors hover:bg-card">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-md bg-primary/5 text-primary ring-1 ring-primary/10">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold">{title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section id="why" className="border-b border-border">
        <div className="container-x py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Why choose us
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Reliable by design. Responsive by default.
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-xl border border-border p-8 transition-shadow hover:shadow-sm">
                <Icon className="h-6 w-6 text-accent" />
                <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section id="clients" className="border-b border-border bg-secondary/40">
        <div className="container-x py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Our clients
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Trusted by businesses across Indonesia.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Reliable IT solutions, from advanced hardware installations to comprehensive
              security systems.
            </p>
          </div>

          <div className="relative mt-14">
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById("clients-scroll");
                if (el) el.scrollBy({ left: -el.offsetWidth * 0.75, behavior: "smooth" });
              }}
              className="absolute -left-4 top-1/2 z-10 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted hidden md:grid"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById("clients-scroll");
                if (el) el.scrollBy({ left: el.offsetWidth * 0.75, behavior: "smooth" });
              }}
              className="absolute -right-4 top-1/2 z-10 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted hidden md:grid"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div
              id="clients-scroll"
              className="flex gap-4 overflow-x-auto scroll-smooth rounded-xl pb-4 pt-1 md:overflow-hidden"
            >
              {clients.map((c) => (
                <div
                  key={c.src}
                  className="flex w-[calc(33.333%-0.75rem)] flex-shrink-0 items-center justify-center rounded-xl border border-border bg-card p-6 sm:w-[calc(25%-0.75rem)] lg:w-[calc(25%-0.75rem)]"
                >
                  <img
                    src={c.src}
                    alt={c.alt}
                    loading="lazy"
                    className="max-h-12 max-w-[80%] object-contain opacity-70 transition-opacity hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-b border-border">
        <div className="container-x grid gap-12 py-24 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Let's talk about your next project.
            </h2>
            <p className="mt-4 max-w-lg text-muted-foreground">
              Drop us a line and our team will get back to you shortly to discuss the right
              solution for your business.
            </p>

            <ul className="mt-10 space-y-6">
              <li className="flex items-start gap-4">
                <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-md bg-primary/5 text-primary ring-1 ring-primary/10">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Warehouse</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    No 15 Blok, Jl. Jatayu 8, Jl. Taman Harapan Indah, Jelambar Baru,
                    Grogol Petamburan, West Jakarta 11470
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-md bg-primary/5 text-primary ring-1 ring-primary/10">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Email</p>
                  <a
                    href="mailto:admin01@sahabatsolusindo.com"
                    className="mt-1 block text-sm text-muted-foreground hover:text-foreground"
                  >
                    admin01@sahabatsolusindo.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-md bg-primary/5 text-primary ring-1 ring-primary/10">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Phone</p>
                  <a
                    href="tel:+6282239778887"
                    className="mt-1 block text-sm text-muted-foreground hover:text-foreground"
                  >
                    +62 822 3977 8887
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-md bg-primary/5 text-primary ring-1 ring-primary/10">
                  <Instagram className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Instagram</p>
                  <a
                    href="https://www.instagram.com/sahabatsolusindo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm text-muted-foreground hover:text-foreground"
                  >
                    @sahabatsolusindo
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-md bg-primary/5 text-primary ring-1 ring-primary/10">
                  <Facebook className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Facebook</p>
                  <a
                    href="https://www.facebook.com/sahabatsolusindo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Sahabat Solusindo
                  </a>
                </div>
              </li>
            </ul>
          </div>


          <form
            className="rounded-2xl border border-border bg-card p-8"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const data = new FormData(form);
              const subject = encodeURIComponent(`Inquiry from ${data.get("name")}`);
              const body = encodeURIComponent(
                `${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`,
              );
              window.location.href = `mailto:admin01@sahabatsolusindo.com?subject=${subject}&body=${body}`;
            }}
          >
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <input
                  id="name"
                  name="name"
                  required
                  className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
                />
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="mt-2 w-full resize-none rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Send message <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-10 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded bg-primary text-primary-foreground font-display text-xs font-bold">
              S
            </span>
            <span className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} PT Sahabat Jaya Solusindo. All rights reserved.
            </span>
          </div>
          <p className="text-xs text-muted-foreground">IT Solution Partner For Your Business</p>
        </div>
      </footer>
    </div>
  );
}
