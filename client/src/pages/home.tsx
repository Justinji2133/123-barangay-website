import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  ChevronLeft,
  ChevronRight,
  Store,
  FileText,
  CreditCard,
  LayoutDashboard,
  Calendar,
  Camera,
  Info,
  Phone,
  ShieldCheck,
  HeartPulse,
  UserCircle,
  Facebook,
  Twitter,
  Youtube,
} from "lucide-react";

const NAV = [
  { label: "Home", href: "/home" },
  { label: "About", href: "/about" },
  { label: "Announcements", href: "/announcements" },
  { label: "Services", href: "/services" },
  { label: "Directory", href: "/directory" },
  { label: "Calendar", href: "/calendar" },
  { label: "Projects", href: "/projects" },
  { label: "Transparency", href: "/transparency" },
  { label: "Health", href: "/health" },
  { label: "SK", href: "/sk" },
  { label: "Contact", href: "/contact" },
  { label: "Ordinance", href: "/contact" },
] as const;

const SLIDES = [
  {
    image: "/images/brgyfrontpage.jpg",
    title: "Barangay Pandayan",
    description: "Serbisyong Tapat, Barangay na Maunlad",
  },
];

const SERVICES = [
  {
    icon: Store,
    title: "Business Clearance",
    description:
      "Fast-track your local business registration with our online clearance application system.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: FileText,
    title: "Barangay Clearance",
    description:
      "Request official certificates and clearances for employment, travel, or legal requirements.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: CreditCard,
    title: "Barangay ID",
    description:
      "Apply for or renew your official resident identification card with digital photo upload.",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: FileText,
    title: "Cedula (CTC)",
    description:
      "Apply for your Community Tax Certificate online for employment, licensing, and transactions.",
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
];

function CivicHeader({ activeHref = "/", title = "BARANGAY PANDAYAN" }) {
  return (
    <header className="relative bg-white civic-grain border-b border-slate-100">
      <div className="civic-container">
        <div className="pt-10 pb-6 text-center">
          <div
            className="mx-auto size-32 md:size-40 rounded-full bg-white shadow-2xl ring-2 ring-black/5 overflow-hidden flex items-center justify-center transition-transform hover:scale-105"
            data-testid="img-official-logo"
          >
            <img
              src="/barangay-logo.jpg"
              alt="Barangay Pandayan Logo"
              className="w-full h-full object-contain p-1"
            />
          </div>
          <div className="mt-6">
            <h1 className="text-sm md:text-lg tracking-[0.25em] font-extrabold uppercase text-slate-800 px-4">
              {title}
            </h1>
          </div>
        </div>
        <nav className="pb-4">
          <div className="flex justify-center">
            <ul className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
              {NAV.map((item) => {
                const isActive = item.href === activeHref;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={cn(
                        "whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-medium transition",
                        isActive
                          ? "bg-red-50 text-red-600 ring-1 ring-red-100"
                          : "text-slate-600 hover:text-slate-900",
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}

function HeroBanner() {
  const slide = SLIDES[0];

  return (
    <section className="relative w-full aspect-[21/9] min-h-[400px] bg-slate-900 overflow-hidden group">
      <div className="absolute inset-0">
        <img
          src={slide.image}
          alt={slide.title}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="civic-container pb-16 md:pb-24">
            <div className="max-w-2xl animate-in slide-in-from-bottom-4 duration-700">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
                {slide.title}
              </h2>
              <p className="text-lg text-slate-200 leading-relaxed max-w-xl">
                {slide.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="relative py-24 overflow-hidden bg-white">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/brgyfrontpage.jpg"
          alt="Community background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]" />
      </div>

      <div className="civic-container relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold tracking-tight mb-4 text-[#black]">
            About Us
          </h2>

          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="bg-[#1E90FF]/30 p-8 md:p-12 rounded-[2.5rem] border border-[#1E90FF]/30 backdrop-blur-md shadow-xl shadow-[#1E90FF]/20">
            <div className="prose lg:prose-lg max-w-none">
              <h3 className="text-2xl md:text-3xl font-bold text-[#1E90FF] mb-6">
                Our Mission
              </h3>
              <p className="leading-relaxed font-medium text-black">
                Established with a rich history of craftsmanship and community
                spirit, Barangay Pandayan has grown into a vibrant center of
                local governance and civic participation. Our name, derived from
                the tradition of "panday" (blacksmithing), reflects our
                community's resilience and dedication to building a better
                future together.
              </p>
              
              <h3 className="text-2xl md:text-3xl font-bold text-[#1E90FF] mt-8 mb-6">
                Our Vision
              </h3>
              <p className="leading-relaxed text-black">
                Today, we pride ourselves on being a forward-looking barangay
                that balances modern digital services with traditional Filipino
                hospitality. From our sustainable infrastructure projects to our
                comprehensive healthcare programs, every initiative is driven by
                our commitment to transparency, accountability, and the
                well-being of every resident.
              </p>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all duration-500" />
              <div className="relative size-64 md:size-80 rounded-full bg-white shadow-2xl ring-8 ring-emerald-50 p-4 flex items-center justify-center overflow-hidden transition-transform duration-500 hover:scale-105">
                <img
                  src="/barangay-logo.jpg"
                  alt="Barangay Official Seal"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <CivicHeader activeHref="/" />
      <HeroBanner />

      <main>
        <AboutSection />

        <div className="civic-container py-16">
          {/* Services Section */}
          <section className="mb-20">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Our Online Services
                </h3>
                <p className="text-slate-500 mt-1">
                  Access essential barangay services from the comfort of your
                  home.
                </p>
              </div>
              <a
                href="/services"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700 hidden sm:block"
              >
                View all services →
              </a>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.map((service, idx) => (
                <div
                  key={idx}
                  className="group bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div
                    className={cn(
                      "size-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110",
                      service.bg,
                    )}
                  >
                    <service.icon className={cn("size-7", service.color)} />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">
                    {service.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed mb-8">
                    {service.description}
                  </p>
                  <button
                    className="w-full py-3 px-4 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-blue-600 transition-colors"
                    data-testid={`button-apply-${service.title.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Business Directory Preview */}
    <section className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Jurisdiction of Barangay Pandayan
              </h2>
              <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
            </div>
            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-2 shadow-sm overflow-hidden">
              <div className="min-h-[400px] relative group overflow-hidden rounded-[2rem] m-2">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15433.921312521193!2d120.95764263675094!3d14.741916362847253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397b2f63858482d%3A0x66f68e0d659a86a6!2sPandayan%2C%20Meycauayan%2C%20Bulacan!5e0!3m2!1sen!2sph!4v1715671234567!5m2!1sen!2sph"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Barangay Pandayan Map"
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                ></iframe>
              </div>
            </div>
          </section>

          {/* Community Feedback Section */}
          <section className="mt-20 mb-10">
            <div className="relative overflow-hidden bg-white rounded-[2.5rem] border border-slate-200 p-10 md:p-16 shadow-sm">
              <div className="max-w-3xl mx-auto">
                <div className="text-center mb-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest mb-4 ring-1 ring-blue-100">
                    Citizen Participation
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">
                    Your voice matters in our barangay.
                  </h3>
                  <p className="text-slate-500 text-lg leading-relaxed">
                    Have a suggestion or a concern? Fill out the form below to
                    reach the barangay council directly.
                  </p>
                </div>

                <form
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left"
                  onSubmit={(e) => e.preventDefault()}
                  data-testid="form-feedback"
                >
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Juan Dela Cruz"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                      data-testid="input-feedback-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="juan@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                      data-testid="input-feedback-email"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">
                      Subject
                    </label>
                    <select
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all appearance-none"
                      data-testid="select-feedback-subject"
                    >
                      <option>General Feedback</option>
                      <option>Request for Service</option>
                      <option>Report a Concern</option>
                      <option>Infrastructure Suggestion</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">
                      Your Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="How can we help you?"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none"
                      data-testid="textarea-feedback-message"
                    ></textarea>
                  </div>
                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="w-full py-4 px-10 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all active:scale-[0.98] shadow-lg shadow-blue-200"
                      data-testid="button-submit-feedback"
                    >
                      Send Feedback / Request
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer Section */}
      <footer className="w-full bg-slate-900 text-slate-300">
        <div className="px-4 sm:px-8 lg:px-12 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/republic.png"
                    alt="Barangay Pandayan Logo"
                    className="w-20 h-20 object-contain"
                  />
                  <span className="text-white font-bold tracking-tight text-lg">
                    Republic of the Philippines
                  </span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                All content is in the public domain unless otherwise
                stated.
              </p>
              <div className="flex gap-4">
                {[
                  { id: "facebook", icon: Facebook },
                  { id: "twitter", icon: Twitter },
                  { id: "youtube", icon: Youtube },
                ].map((social) => (
                  <a
                    key={social.id}
                    href={`#${social.id}`}
                    className="size-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    <span className="sr-only">{social.id}</span>
                    <social.icon className="size-4 opacity-70" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Contact Us</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex gap-3">
                  <div className="size-5 shrink-0 text-blue-500">📍</div>
                  <span>
                    King Fisher St., St. Francis Village, <br />
                    Pandayan, Meycauayan, Philippines, 3020
                  </span>
                </li>
                <li className="flex gap-3">
                  <div className="size-5 shrink-0 text-blue-500">📞</div>
                  <span>0995 061 9722</span>
                </li>
                <li className="flex gap-3">
                  <div className="size-5 shrink-0 text-blue-500">✉️</div>
                  <span>sanguniangbarangayngpandayan@gmail.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Office Hours</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="text-white font-medium">
                    8:00 AM - 5:00 PM
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-white font-medium">
                    8:00 AM - 12:00 PM
                  </span>
                </li>
                <li className="flex justify-between text-slate-500">
                  <span>Sunday</span>
                  <span>Closed</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-500">
              © 2026 Official Website of Barangay Pandayan, Meycauayan, Philippines, .
              All Rights Reserved.
            </p>
          
          </div>
        </div>
      </footer>
    </div>
  );
}
