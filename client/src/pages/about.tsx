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
  Users,
  Award,
  Target,
  History,
  MapPin,
  Clock,
  Mail,
  Map,
  AlertTriangle,
  Building,
  Stethoscope,
  GraduationCap,
  Flag,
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

const BARANGAY_OFFICIALS = [
  {
    name: "Hon. Arsenio B. Lunaria",
    position: "Punong Barangay",
    contact: "0927-510-5464",
    image: "/images/official-arsenio.jpg",
  },
  {
    name: "Jhon Matthew DC. Valencia",
    position: "Barangay Secretary",
    contact: "-",
    image: "/images/official-jhon.jpg",
  },
  {
    name: "Rachel L. Lunaria",
    position: "Barangay Treasurer",
    contact: "-",
    image: "/images/official-rachel.jpg",
  },
  {
    name: "Hon. Erlinda P. Acebedo",
    position: "Committee Chairman on Health, Womens and Children, Tourism",
    contact: "0977-291-1489",
    image: "/images/official-erlinda.jpg",
  },
  {
    name: "Hon. Jerome B. Jaring",
    position: "Committee Chairman on Peace & Order and Anti Drug Abuse",
    contact: "0915-1853-751",
    image: "/images/official-jerome.jpg",
  },
  {
    name: "Hon. Danhill L. Leoncio",
    position: "Committee Chairman on Public Works",
    contact: "0966-594-3881",
    image: "/images/official-danhill.jpg",
  },
  {
    name: "Hon. Frederick O. Abrenica",
    position: "Committee Chairman on Environment",
    contact: "0926-071-6286",
    image: "/images/official-frederick.jpg",
  },
  {
    name: "Hon. Michael-Angelo L. Raymundo",
    position: "Committee Chairman on Education",
    contact: "0919-503-749",
    image: "/images/official-michael.jpg",
  },
  {
    name: "Hon. Mario S. Antonio",
    position: "Committee Chairman on Risk Reduction",
    contact: "0962-567-5197",
    image: "/images/official-mario.jpg",
  },
  {
    name: "Hon. Melvin T. Martin",
    position: "Committee Chairman on Transportation",
    contact: "0915-727-9821",
    image: "/images/official-melvin.jpg",
  },
  {
    name: "Hon. Pauline Hope A. Febrada",
    position: "SK Chairperson",
    contact: "0966-594-3881",
    image: "/images/official-pauline.jpg",
  },
];

const ACHIEVEMENTS = [
  {
    year: "1998",
    title: "Barangay Foundation",
    description: "Official establishment of Barangay Pandayan",
    type: "founding",
    image: "/images/foundation.jpg",
  },
  {
    year: "2005",
    title: "Health Center Construction",
    description: "Opening of the first Barangay Health Center",
    type: "infrastructure",
    image: "/images/health-center.jpg",
  },
  {
    year: "2010",
    title: "Multi-Purpose Hall",
    description: "Construction of community events center",
    type: "infrastructure",
    image: "/images/hall.jpg",
  },
  {
    year: "2015",
    title: "Clean & Green Award",
    description: "Recognized as model barangay for environmental initiatives",
    type: "award",
    image: "/images/award.jpg",
  },
  {
    year: "2020",
    title: "COVID-19 Response",
    description: "Exemplary pandemic response and community support",
    type: "milestone",
    image: "/images/covid.jpg",
  },
  {
    year: "2023",
    title: "Digital Services Launch",
    description: "Implementation of online barangay services",
    type: "milestone",
    image: "/images/digital.jpg",
  },
];

const MAP_LOCATIONS = [
  {
    type: "safe-zone",
    title: "Safe Zone",
    description: "Designated safe area during emergencies",
    icon: ShieldCheck,
    color: "text-green-600",
    bg: "bg-green-50",
    pinColor: "bg-green-500",
  },
  {
    type: "fire-prone",
    title: "Fire-Prone Area",
    description: "High risk fire hazard zone",
    icon: AlertTriangle,
    color: "text-red-600",
    bg: "bg-red-50",
    pinColor: "bg-red-500",
  },
  {
    type: "evacuation",
    title: "Evacuation Center",
    description: "Emergency evacuation location",
    icon: Building,
    color: "text-blue-600",
    bg: "bg-blue-50",
    pinColor: "bg-blue-500",
  },
  {
    type: "health",
    title: "Health Center",
    description: "Medical services and facilities",
    icon: Stethoscope,
    color: "text-purple-600",
    bg: "bg-purple-50", 
    pinColor: "bg-purple-500",
  },
  {
    type: "education",
    title: "School",
    description: "Educational institutions",
    icon: GraduationCap,
    color: "text-yellow-600",
    bg: "bg-yellow-50",
    pinColor: "bg-yellow-500",
  },
  {
    type: "community",
    title: "Community Hub",
    description: "Community services and events",
    icon: Flag,
    color: "text-orange-600",
    bg: "bg-orange-50",
    pinColor: "bg-orange-500",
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
  return (
    <section className="relative w-full aspect-[21/9] min-h-[400px] bg-slate-900 overflow-hidden group">
      <div className="absolute inset-0">
        <img
          src="/images/about.png"
          alt="About Barangay Pandayan"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="civic-container pb-16 md:pb-24">
            <div className="max-w-2xl animate-in slide-in-from-bottom-4 duration-700">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
                About Barangay Pandayan
              </h2>
              <p className="text-lg text-slate-200 leading-relaxed max-w-xl">
                Learn about our mission, achievements, and commitment to serving our community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MissionVisionSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="civic-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold tracking-tight mb-4 text-slate-900">
            Mission & Vision
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-white p-8 lg:p-12 rounded-[2.5rem] border border-slate-200 shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-2xl lg:text-3xl font-bold text-[#1E90FF] mb-6">Our Mission</h3>
            <p className="text-slate-700 leading-relaxed text-lg lg:text-xl">
              To provide efficient, transparent, and responsive public services to all residents of Barangay Pandayan. We are committed to promoting community welfare, ensuring public safety, and fostering inclusive growth through sustainable programs and initiatives that enhance the quality of life for every constituent.
            </p>
          </div>

          <div className="bg-white p-8 lg:p-12 rounded-[2.5rem] border border-slate-200 shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-2xl lg:text-3xl font-bold text-[#1E90FF] mb-6">Our Vision</h3>
            <p className="text-slate-700 leading-relaxed text-lg lg:text-xl">
              To be a model barangay known for good governance, active citizen participation, and sustainable development. We envision Barangay Pandayan as a progressive, peaceful, and resilient community where every resident has access to quality services, opportunities for growth, and a safe environment to thrive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function AchievementsTimeline() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const ACHIEVEMENT_SLIDES = [
    {
      image: "/images/brgyaward.jpg",
      title: "Health Services Excellence",
      description: "Recognition for outstanding health programs and medical services for the community",
      year: "2023"
    },
    {
      image: "/images/award.png", 
      title: "Sports Development Program",
      description: "Award-winning youth sports initiatives promoting healthy lifestyle and teamwork",
      year: "2022"
    },
    {
      image: "/images/brgyaward.jpg",
      title: "Clean Water Project",
      description: "Successful implementation of clean water access for all barangay households",
      year: "2021"
    },
    {
      image: "/images/award.png",
      title: "Community Infrastructure",
      description: "Major infrastructure improvements enhancing quality of life for residents",
      year: "2020"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % ACHIEVEMENT_SLIDES.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % ACHIEVEMENT_SLIDES.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + ACHIEVEMENT_SLIDES.length) % ACHIEVEMENT_SLIDES.length);
    setIsAutoPlaying(false);
  };

  return (
    <section className="bg-white">
      <div className="civic-container py-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-extrabold tracking-tight mb-4 text-slate-900">
            Key Achievements
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Journey through our barangay's major milestones and achievements
          </p>
        </div>
      </div>

      <div className="relative w-screen overflow-hidden">
        <div className="relative h-96 md:h-[500px]">
          {/* Slideshow Images */}
          <div className="absolute inset-0">
            {ACHIEVEMENT_SLIDES.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentSlide ? "opacity-100" : "opacity-0"
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>
            ))}
          </div>

          {/* Slide Content */}
          <div className="absolute inset-0 flex items-end">
            <div className="civic-container pb-12">
              <div className="max-w-2xl">
                <div className="mb-4">
                  <span className="inline-block px-4 py-2 bg-[#1E90FF] text-white text-sm font-bold rounded-full">
                    {ACHIEVEMENT_SLIDES[currentSlide].year}
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                  {ACHIEVEMENT_SLIDES[currentSlide].title}
                </h3>
                <p className="text-lg text-white/90 leading-relaxed">
                  {ACHIEVEMENT_SLIDES[currentSlide].description}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {ACHIEVEMENT_SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index);
                  setIsAutoPlaying(false);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? "bg-white w-8"
                    : "bg-white/50 hover:bg-white/75"
                }`}
              />
            ))}
          </div>

          {/* Auto-play Toggle */}
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm hover:bg-white/30 transition-colors"
          >
            {isAutoPlaying ? "Pause" : "Play"}
          </button>
        </div>
      </div>

      {/* Achievement Stats */}
      <div className="civic-container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: "15+", label: "Years of Service" },
            { number: "50+", label: "Projects Completed" },
            { number: "10K+", label: "Residents Served" },
            { number: "25+", label: "Awards Received" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-[#1E90FF] mb-2">{stat.number}</div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OfficialsSection() {
  const officials = [
    {
      name: "Hon. Arsenio B. Lunaria",
      position: "Punong Barangay",
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0QxRDFENiIvPgo8cGF0aCBkPSJNMTAwIDEyMEM3NSAxMjAgNjAgMTM1IDYwIDE1MEgxNDBDMTQwIDEzNSAxMjUgMTIwIDEwMCAxMjBaIiBmaWxsPSIjRDFEMUQ2Ii8+Cjwvc3ZnPg==",
      level: "captain"
    },
    {
      name: "Jhon Matthew DC. Valencia",
      position: "Barangay Secretary",
      contact: "-",
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0QxRDFENiIvPgo8cGF0aCBkPSJNMTAwIDEyMEM3NSAxMjAgNjAgMTM1IDYwIDE1MEgxNDBDMTQwIDEzNSAxMjUgMTIwIDEwMCAxMjBaIiBmaWxsPSIjRDFEMUQ2Ii8+Cjwvc3ZnPg==",
      level: "secretary"
    },
    {
      name: "Rachel L. Lunaria",
      position: "Barangay Treasurer",
      contact: "-",
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0QxRDFENiIvPgo8cGF0aCBkPSJNMTAwIDEyMEM3NSAxMjAgNjAgMTM1IDYwIDE1MEgxNDBDMTQwIDEzNSAxMjUgMTIwIDEwMCAxMjBaIiBmaWxsPSIjRDFEMUQ2Ii8+Cjwvc3ZnPg==",
      level: "treasurer"
    },
    {
      name: "Hon. Danhill L. Leoncio",
      position: "Kagawad",
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0QxRDFENiIvPgo8cGF0aCBkPSJNMTAwIDEyMEM3NSAxMjAgNjAgMTM1IDYwIDE1MEgxNDBDMTQwIDEzNSAxMjUgMTIwIDEwMCAxMjBaIiBmaWxsPSIjRDFEMUQ2Ii8+Cjwvc3ZnPg==",
      level: "kagawad1"
    },
    {
      name: "Hon. Frederick O. Abrenica",
      position: "Kagawad",
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0QxRDFENiIvPgo8cGF0aCBkPSJNMTAwIDEyMEM3NSAxMjAgNjAgMTM1IDYwIDE1MEgxNDBDMTQwIDEzNSAxMjUgMTIwIDEwMCAxMjBaIiBmaWxsPSIjRDFEMUQ2Ii8+Cjwvc3ZnPg==",
      level: "kagawad1"
    },
    {
      name: "Hon. Michael-Angelo L. Raymundo",
      position: "Kagawad",
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0QxRDFENiIvPgo8cGF0aCBkPSJNMTAwIDEyMEM3NSAxMjAgNjAgMTM1IDYwIDE1MEgxNDBDMTQwIDEzNSAxMjUgMTIwIDEwMCAxMjBaIiBmaWxsPSIjRDFEMUQ2Ii8+Cjwvc3ZnPg==",
      level: "kagawad1"
    },
    {
      name: "Hon. Mario S. Antonio",
      position: "Kagawad",
 
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0QxRDFENiIvPgo8cGF0aCBkPSJNMTAwIDEyMEM3NSAxMjAgNjAgMTM1IDYwIDE1MEgxNDBDMTQwIDEzNSAxMjUgMTIwIDEwMCAxMjBaIiBmaWxsPSIjRDFEMUQ2Ii8+Cjwvc3ZnPg==",
      level: "kagawad2"
    },
    {
      name: "Hon. Melvin T. Martin",
      position: "Kagawad",

      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0QxRDFENiIvPgo8cGF0aCBkPSJNMTAwIDEyMEM3NSAxMjAgNjAgMTM1IDYwIDE1MEgxNDBDMTQwIDEzNSAxMjUgMTIwIDEwMCAxMjBaIiBmaWxsPSIjRDFEMUQ2Ii8+Cjwvc3ZnPg==",
      level: "kagawad2"
    },
    {
      name: "Hon. Jayson S. De Leon",
      position: "Kagawad",

      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0QxRDFENiIvPgo8cGF0aCBkPSJNMTAwIDEyMEM3NSAxMjAgNjAgMTM1IDYwIDE1MEgxNDBDMTQwIDEzNSAxMjUgMTIwIDEwMCAxMjBaIiBmaWxsPSIjRDFEMUQ2Ii8+Cjwvc3ZnPg==",
      level: "kagawad2"
    },
    {
      name: "Hon. Pauline Hope A. Febrada",
      position: "SK Chairperson",

      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iI0QxRDFENiIvPgo8cGF0aCBkPSJNMTAwIDEyMEM3NSAxMjAgNjAgMTM1IDYwIDE1MEgxNDBDMTQwIDEzNSAxMjUgMTIwIDEwMCAxMjBaIiBmaWxsPSIjRDFEMUQ2Ii8+Cjwvc3ZnPg==",
      level: "sk"
    }
  ];

  return (
    <>
      {/* Header Section - Outside Background */}
      <div className="py-16 bg-white">
        <div className="civic-container">
          <div className="text-center">
            <h2 className="text-4xl font-extrabold tracking-tight mb-4 text-slate-900">
              Barangay Officials
            </h2>
            <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
              Meet your dedicated public servants committed to serving the community
            </p>
          </div>
        </div>
      </div>

      {/* Officials Section with Background */}
      <section className="py-24 relative overflow-hidden">
        {/* Background with logo and color overlay */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'url("/barangay-logo.jpg")',
              backgroundSize: '1500px 1500px',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          />
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, rgba(31, 48, 126, 0.7) 0%, rgba(31, 48, 126, 0.4) 50%, rgba(31, 48, 126, 0.7) 100%)'
            }}
          />
        </div>
        
        <div className="relative z-10 civic-container">

        <div className="max-w-6xl mx-auto">
          {/* Punong Barangay - Top Level */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-xl p-6 lg:p-8 shadow-xl border-2 border-[#1E90FF] hover:shadow-2xl transition-shadow w-48 lg:w-80">
              <div className="text-center">
                <div className="relative mx-auto w-20 h-20 lg:w-24 lg:h-24 mb-4">
                  <img
                    src={officials.find(o => o.level === "captain")?.image}
                    alt="Punong Barangay"
                    className="w-full h-full rounded-full object-cover border-4 border-[#1E90FF]"
                    onError={(e) => {
                      e.currentTarget.src = "https://via.placeholder.com/80x80/1E90FF/FFFFFF?text=JP";
                    }}
                  />
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#1E90FF] text-white text-xs px-2 py-1 rounded-full font-bold">
                    LEADER
                  </div>
                </div>
                <h3 className="text-sm lg:text-base font-bold text-slate-900 mb-1 leading-tight whitespace-nowrap">
                  {officials.find(o => o.level === "captain")?.name}
                </h3>
                <p className="text-xs lg:text-sm font-semibold text-[#1E90FF] mb-2">
                  {officials.find(o => o.level === "captain")?.position}
                </p>
                <p className="text-xs lg:text-sm text-slate-600">
                  {officials.find(o => o.level === "captain")?.contact}
                </p>
              </div>
            </div>
          </div>

          {/* Connection Line */}
          <div className="flex justify-center mb-8">
            <div className="w-0.5 h-8 bg-[#1E90FF]"></div>
          </div>

          {/* Secretary and Treasurer - Second Level */}
          <div className="flex justify-center gap-6 mb-12">
            {officials.filter(o => o.level === "secretary" || o.level === "treasurer").map((official) => (
              <div key={official.level} className="bg-white rounded-xl p-5 lg:p-7 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow w-48 lg:w-80">
                <div className="text-center">
                  <div className="mx-auto w-20 h-20 lg:w-24 lg:h-24 mb-3">
                    <img
                      src={official.image}
                      alt={official.position}
                      className="w-full h-full rounded-full object-cover border-2 border-slate-300"
                      onError={(e) => {
                        e.currentTarget.src = "https://via.placeholder.com/80x80/slate-300/FFFFFF?text=JV";
                      }}
                    />
                  </div>
                  <h4 className="text-sm lg:text-base font-bold text-slate-900 mb-1 leading-tight whitespace-nowrap">{official.name}</h4>
                  <p className="text-xs lg:text-sm font-semibold text-slate-700 mb-1">{official.position}</p>
                  <p className="text-xs lg:text-sm text-slate-500">{official.contact}</p>
                </div>
              </div>
            ))}
          </div>

          {/* First Row of Kagawads */}
          <div className="flex justify-center gap-4 mb-8">
            {officials.filter(o => o.level === "kagawad1").map((official) => (
              <div key={official.name} className="bg-white rounded-xl p-5 lg:p-7 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow w-48 lg:w-80">
                <div className="text-center">
                  <div className="mx-auto w-20 h-20 lg:w-24 lg:h-24 mb-3">
                    <img
                      src={official.image}
                      alt={official.name}
                      className="w-full h-full rounded-full object-cover border-2 border-slate-200"
                      onError={(e) => {
                        const initials = official.name.split(' ').map(n => n[0]).join('');
                        e.currentTarget.src = `https://via.placeholder.com/80x80/slate-200/FFFFFF?text=${initials}`;
                      }}
                    />
                  </div>
                  <h5 className="text-sm lg:text-base font-bold text-slate-900 mb-1 leading-tight whitespace-nowrap">{official.name}</h5>
                  <p className="text-xs lg:text-sm font-semibold text-slate-600 mb-1">{official.position}</p>
                  <p className="text-xs lg:text-sm text-slate-500">{official.contact}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Second Row of Kagawads */}
          <div className="flex justify-center gap-4 mb-8">
            {officials.filter(o => o.level === "kagawad2").map((official) => (
              <div key={official.name} className="bg-white rounded-xl p-5 lg:p-7 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow w-48 lg:w-80">
                <div className="text-center">
                  <div className="mx-auto w-20 h-20 lg:w-24 lg:h-24 mb-3">
                    <img
                      src={official.image}
                      alt={official.name}
                      className="w-full h-full rounded-full object-cover border-2 border-slate-200"
                      onError={(e) => {
                        const initials = official.name.split(' ').map(n => n[0]).join('');
                        e.currentTarget.src = `https://via.placeholder.com/80x80/slate-200/FFFFFF?text=${initials}`;
                      }}
                    />
                  </div>
                  <h5 className="text-sm lg:text-base font-bold text-slate-900 mb-1 leading-tight whitespace-nowrap">{official.name}</h5>
                  <p className="text-xs lg:text-sm font-semibold text-slate-600 mb-1">{official.position}</p>
                  <p className="text-xs lg:text-sm text-slate-500">{official.contact}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Row - SK Chairperson */}
          <div className="flex justify-center gap-6">
            {officials.filter(o => o.level === "sk").map((official) => (
              <div key={official.name} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-5 lg:p-7 shadow-lg border border-purple-200 hover:shadow-xl transition-shadow w-48 lg:w-80">
                <div className="text-center">
                  <div className="mx-auto w-20 h-20 lg:w-24 lg:h-24 mb-3">
                    <img
                      src={official.image}
                      alt={official.position}
                      className="w-full h-full rounded-full object-cover border-2 border-purple-400"
                      onError={(e) => {
                        const initials = official.name.split(' ').map(n => n[0]).join('');
                        e.currentTarget.src = `https://via.placeholder.com/80x80/purple-400/FFFFFF?text=${initials}`;
                      }}
                    />
                  </div>
                  <h4 className="text-sm lg:text-base font-bold text-purple-900 mb-1 leading-tight whitespace-nowrap">{official.name}</h4>
                  <p className="text-xs lg:text-sm font-semibold text-purple-700 mb-1">{official.position}</p>
                  <p className="text-xs lg:text-sm text-purple-600">{official.contact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <CivicHeader activeHref="/about" />
      <HeroBanner />

      <main>
        <MissionVisionSection />
        <AchievementsTimeline />
        <OfficialsSection />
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
              © 2026 Official Website of Barangay Pandayan, Meycauayan, Philippines.
              All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
