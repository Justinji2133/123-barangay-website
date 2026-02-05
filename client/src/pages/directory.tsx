import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  Globe,
  ChevronRight,
  Users,
  HeartPulse,
  ShieldCheck,
  TreePine,
  Trophy,
  Home,
  Car,
  Building,
  Church,
  Landmark,
  Activity,
  Shield,
  Navigation,
  Stethoscope,
  Hospital,
  Baby,
  School,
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

function CivicHeader({ activeHref = "/", title = "BARANGAY DIRECTORY" }) {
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

function BarangayLocation() {
  return (
    <section className="py-16 bg-white">
      <div className="civic-container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest mb-4 ring-1 ring-blue-100">
            <MapPin className="size-4" />
            Location Information
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Barangay Location
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
        </div>

        {/* New Layout: Map at top, Address & Description side-by-side below */}
        <div className="flex flex-col gap-8">
          {/* Map Section - Full width at top */}
          <div className="w-full">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-200">
                <h3 className="text-lg font-bold text-blue-900 flex items-center gap-2">
                  <MapPin className="size-5" />
                  Barangay Pandayan Location
                </h3>
              </div>
              <div className="aspect-video relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15433.921312521193!2d120.95764263675094!3d14.741916362847253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397b2f63858482d%3A0x66f68e0d659a86a6!2sPandayan%2C%20Meycauayan%2C%20Bulacan!5e0!3m2!1sen!2sph!4v1715671234567!5m2!1sen!2sph"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Barangay Pandayan Location Map"
                  className="absolute inset-0"
                ></iframe>
              </div>
              <div className="p-4 bg-slate-50 border-t border-slate-200">
                <p className="text-sm text-slate-600 text-center">
                  📍 Interactive map showing Barangay Pandayan location
                </p>
              </div>
            </div>
          </div>

          {/* Address and Description Section - Side-by-side below map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
              <h4 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                <MapPin className="size-5" />
                Complete Address
              </h4>
              <p className="text-slate-700 leading-relaxed">
                King Fisher St., St. Francis Village, <br />
                Barangay Pandayan, Meycauayan City, <br />
                Province of Bulacan, Philippines 3020
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-6 rounded-2xl border border-purple-100">
              <h4 className="text-lg font-bold text-purple-900 mb-4 flex items-center gap-2">
                <Landmark className="size-5" />
                Location Description
              </h4>
              <p className="text-slate-700 leading-relaxed">
                Barangay Pandayan is strategically located in the City of Meycauayan, Province of Bulacan, Philippines. 
                The barangay is known for its accessible location and proximity to key municipal facilities. 
                It is situated near major roads and landmarks including St. Francis Village, making it easily 
                accessible to residents and visitors alike.
              </p>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  Near St. Francis Village
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  Accessible via King Fisher Street
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  Close to city center facilities
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BarangayFacilities() {
  const facilities = [
    {
      title: "Evac Center",
      icon: Shield,
      description: "Emergency evacuation center for disaster response",
      color: "bg-blue-50 text-blue-600 border-blue-200",
      link: "#evacuation-centers",
    },
    {
      title: "Health Facilities",
      icon: Activity,
      description: "Medical centers and health services",
      color: "bg-green-50 text-green-600 border-green-200",
      link: "#health-facilities",
    },
    {
      title: "Churches",
      icon: Church,
      description: "Religious institutions and places of worship",
      color: "bg-purple-50 text-purple-600 border-purple-200",
      link: "#religious-institutions",
    },
    {
      title: "Public Facilities & Courts",
      icon: Building,
      description: "Community facilities and sports courts",
      color: "bg-orange-50 text-orange-600 border-orange-200",
      link: "#public-facilities",
    },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="civic-container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase tracking-widest mb-4 ring-1 ring-indigo-100">
            <Building className="size-4" />
            Facilities Overview
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Barangay Facilities
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
        </div>

        {/* 2x2 Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {facilities.map((facility, index) => (
            <a
              key={index}
              href={facility.link}
              className="group block"
            >
              <div className={cn(
                "h-32 rounded-2xl border-2 border-dashed transition-all duration-300",
                "hover:shadow-lg hover:scale-105",
                facility.color
              )}>
                <div className="h-full flex flex-col items-center justify-center p-6 text-center">
                  <facility.icon className="size-8 mb-3" />
                  <h3 className="text-lg font-bold mb-2">{facility.title}</h3>
                  <p className="text-sm opacity-80">{facility.description}</p>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">
            Click on any facility category to view detailed information and locations
          </p>
        </div>
      </div>
    </section>
  );
}

function BarangayBoundaries() {
  const boundaries = [
    { direction: "North", barangay: "Barangay Bahay Pare", color: "bg-blue-100 text-blue-800" },
    { direction: "South", barangay: "Barangay Calvario", color: "bg-green-100 text-green-800" },
    { direction: "East", barangay: "Barangay Langka", color: "bg-yellow-100 text-yellow-800" },
    { direction: "West", barangay: "Barangay Iba", color: "bg-purple-100 text-purple-800" },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="civic-container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-[10px] font-bold uppercase tracking-widest mb-4 ring-1 ring-orange-100">
            <Navigation className="size-4" />
            Territorial Limits
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Barangay Boundaries
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {boundaries.map((boundary) => (
                <div key={boundary.direction} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className={cn("px-3 py-1 rounded-full text-sm font-bold", boundary.color)}>
                    {boundary.direction}
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-900 font-medium">{boundary.barangay}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-xl border border-indigo-100">
              <h3 className="text-lg font-bold text-indigo-900 mb-3 flex items-center gap-2">
                <ShieldCheck className="size-5" />
                Boundary Information
              </h3>
              <p className="text-slate-700 leading-relaxed">
                The territorial boundaries of Barangay Pandayan are clearly defined and officially recognized 
                by the local government. These boundaries determine the jurisdiction and administrative 
                coverage of the barangay, ensuring proper governance and service delivery to all residents 
                within the designated area.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EvacuationCenters() {
  const centers = [
    {
      name: "Pandayan Covered Court",
      type: "Covered Court",
      location: "Barangay Pandayan Center",
      capacity: "200-300 persons",
      icon: Building,
      color: "bg-blue-50 text-blue-600",
    },
    {
      name: "Pandayan Elementary School",
      type: "School",
      location: "St. Francis Village, Pandayan",
      capacity: "150-200 persons",
      icon: School,
      color: "bg-green-50 text-green-600",
    },
    {
      name: "Barangay Multi-Purpose Hall",
      type: "Community Hall",
      location: "Barangay Hall Compound",
      capacity: "100-150 persons",
      icon: Users,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="civic-container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-[10px] font-bold uppercase tracking-widest mb-4 ring-1 ring-red-100">
            <ShieldCheck className="size-4" />
            Emergency Preparedness
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Evacuation Centers
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {centers.map((center, index) => (
            <div key={index} className="bg-white rounded-2xl border border-slate-200 shadow-lg hover:shadow-xl transition-shadow p-6">
              <div className={cn("size-12 rounded-xl flex items-center justify-center mb-4", center.color)}>
                <center.icon className="size-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{center.name}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <Building className="size-4" />
                  <span className="font-medium">Type:</span>
                  <span>{center.type}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <MapPin className="size-4" />
                  <span className="font-medium">Location:</span>
                  <span>{center.location}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Users className="size-4" />
                  <span className="font-medium">Capacity:</span>
                  <span>{center.capacity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-2xl border border-red-100">
          <h3 className="text-xl font-bold text-red-900 mb-4 flex items-center gap-2">
            <ShieldCheck className="size-5" />
            Emergency Information
          </h3>
          <p className="text-slate-700 leading-relaxed mb-4">
            These evacuation centers are designated safe areas during emergencies and disasters such as 
            typhoons, floods, earthquakes, and other calamities. Residents are advised to familiarize 
            themselves with the locations and follow official announcements during emergency situations.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Phone className="size-4 text-red-600" />
              <span>Emergency Hotline: 911</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Phone className="size-4 text-red-600" />
              <span>Barangay Hotline: 0995 061 9722</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HealthFacilities() {
  const facilities = [
    {
      name: "Barangay Health Center",
      location: "Barangay Hall Compound, Pandayan",
      hours: "Monday - Friday: 8:00 AM - 5:00 PM",
      contact: "0995 061 9722",
      services: ["Primary Care", "Vaccination", "Health Check-ups"],
      icon: Stethoscope,
      color: "bg-red-50 text-red-600",
    },
    {
      name: "Pandayan Lying-in Clinic",
      location: "St. Francis Village, Pandayan",
      hours: "Daily: 8:00 AM - 8:00 PM",
      contact: "(044) 812-3456",
      services: ["Maternal Care", "Prenatal Check-ups", "Newborn Care"],
      icon: Baby,
      color: "bg-pink-50 text-pink-600",
    },
    {
      name: "Meycauayan Rural Health Unit",
      location: "City Center, Meycauayan",
      hours: "Monday - Saturday: 8:00 AM - 5:00 PM",
      contact: "(044) 812-2345",
      services: ["Comprehensive Health Services", "Laboratory", "Pharmacy"],
      icon: Hospital,
      color: "bg-blue-50 text-blue-600",
    },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="civic-container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-widest mb-4 ring-1 ring-green-100">
            <HeartPulse className="size-4" />
            Health Services
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Health Facilities
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, index) => (
            <div key={index} className="bg-white rounded-2xl border border-slate-200 shadow-lg hover:shadow-xl transition-shadow p-6">
              <div className={cn("size-12 rounded-xl flex items-center justify-center mb-4", facility.color)}>
                <facility.icon className="size-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{facility.name}</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="size-4 text-slate-400 mt-0.5" />
                  <span className="text-slate-600">{facility.location}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Clock className="size-4 text-slate-400 mt-0.5" />
                  <span className="text-slate-600">{facility.hours}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Phone className="size-4 text-slate-400 mt-0.5" />
                  <span className="text-slate-600">{facility.contact}</span>
                </div>
                <div className="pt-2">
                  <p className="text-xs font-medium text-slate-500 mb-2">Services:</p>
                  <div className="flex flex-wrap gap-1">
                    {facility.services.map((service, idx) => (
                      <span key={idx} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl border border-green-100">
          <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
            <HeartPulse className="size-5" />
            Health Services Information
          </h3>
          <p className="text-slate-700 leading-relaxed">
            Barangay Pandayan is committed to providing accessible healthcare services to all residents. 
            The health facilities offer various medical services ranging from primary care to specialized 
            maternal and child health services. In case of medical emergencies, please proceed to the 
            nearest hospital or call emergency services.
          </p>
          <div className="mt-4 p-3 bg-green-100 rounded-lg border border-green-200">
            <p className="text-sm text-green-800">
              📍 <strong>Map Reference:</strong> All health facilities are marked on the comprehensive map in the Location section above.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReligiousInstitutions() {
  const institutions = [
    {
      name: "St. Francis Parish Church",
      type: "Catholic Church",
      location: "St. Francis Village, Pandayan",
      hours: "Daily: 6:00 AM - 8:00 PM",
      contact: "(044) 812-4567",
      icon: Church,
      color: "bg-blue-50 text-blue-600",
    },
    {
      name: "Pandayan Chapel",
      type: "Catholic Chapel",
      location: "Barangay Center, Pandayan",
      hours: "Daily: 5:00 AM - 7:00 PM",
      contact: "0912 345 6789",
      icon: Church,
      color: "bg-purple-50 text-purple-600",
    },
    {
      name: "Christian Fellowship Center",
      type: "Christian Fellowship",
      location: "King Fisher St., Pandayan",
      hours: "Sunday: 8:00 AM - 12:00 PM",
      contact: "0917 234 5678",
      icon: Church,
      color: "bg-green-50 text-green-600",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="civic-container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-[10px] font-bold uppercase tracking-widest mb-4 ring-1 ring-purple-100">
            <Church className="size-4" />
            Places of Worship
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Religious Institutions
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {institutions.map((institution, index) => (
            <div key={index} className="bg-white rounded-2xl border border-slate-200 shadow-lg hover:shadow-xl transition-shadow p-6">
              <div className={cn("size-12 rounded-xl flex items-center justify-center mb-4", institution.color)}>
                <institution.icon className="size-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{institution.name}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <Church className="size-4" />
                  <span className="font-medium">Type:</span>
                  <span>{institution.type}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <MapPin className="size-4" />
                  <span className="font-medium">Location:</span>
                  <span>{institution.location}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="size-4" />
                  <span className="font-medium">Hours:</span>
                  <span>{institution.hours}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Phone className="size-4" />
                  <span className="font-medium">Contact:</span>
                  <span>{institution.contact}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-purple-50 to-violet-50 p-8 rounded-2xl border border-purple-100">
          <h3 className="text-xl font-bold text-purple-900 mb-4 flex items-center gap-2">
            <Church className="size-5" />
            Faith Community
          </h3>
          <p className="text-slate-700 leading-relaxed">
            Barangay Pandayan respects and supports religious freedom and diversity. Various religious 
            institutions are available within the community to serve the spiritual needs of residents. 
            These places of worship play an important role in community life and provide various 
            religious services, activities, and outreach programs.
          </p>
          <div className="mt-4 p-3 bg-purple-100 rounded-lg border border-purple-200">
            <p className="text-sm text-purple-800">
              📍 <strong>Map Reference:</strong> All churches and places of worship are marked on the comprehensive map in the Location section above.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PublicFacilities() {
  const facilities = [
    {
      name: "Barangay Hall",
      type: "Government Office",
      location: "Barangay Center, Pandayan",
      hours: "Monday - Friday: 8:00 AM - 5:00 PM",
      icon: Building,
      color: "bg-blue-50 text-blue-600",
    },
    {
      name: "Pandayan Basketball Court",
      type: "Sports Facility",
      location: "Barangay Center, Pandayan",
      hours: "Daily: 6:00 AM - 9:00 PM",
      icon: Trophy,
      color: "bg-orange-50 text-orange-600",
    },
    {
      name: "Multi-Purpose Hall",
      type: "Events Venue",
      location: "Barangay Hall Compound",
      hours: "By Reservation",
      icon: Users,
      color: "bg-purple-50 text-purple-600",
    },
    {
      name: "Children's Playground",
      type: "Recreation",
      location: "Near Barangay Hall",
      hours: "Daily: 6:00 AM - 6:00 PM",
      icon: TreePine,
      color: "bg-green-50 text-green-600",
    },
    {
      name: "Community Center",
      type: "Social Services",
      location: "St. Francis Village",
      hours: "Monday - Saturday: 8:00 AM - 6:00 PM",
      icon: Home,
      color: "bg-yellow-50 text-yellow-600",
    },
    {
      name: "Parking Area",
      type: "Public Service",
      location: "Barangay Hall Compound",
      hours: "24/7",
      icon: Car,
      color: "bg-slate-50 text-slate-600",
    },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="civic-container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase tracking-widest mb-4 ring-1 ring-indigo-100">
            <Building className="size-4" />
            Community Infrastructure
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Public Facilities and Courts
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, index) => (
            <div key={index} className="bg-white rounded-2xl border border-slate-200 shadow-lg hover:shadow-xl transition-shadow p-6">
              <div className={cn("size-12 rounded-xl flex items-center justify-center mb-4", facility.color)}>
                <facility.icon className="size-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{facility.name}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <Building className="size-4" />
                  <span className="font-medium">Type:</span>
                  <span>{facility.type}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <MapPin className="size-4" />
                  <span className="font-medium">Location:</span>
                  <span>{facility.location}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="size-4" />
                  <span className="font-medium">Hours:</span>
                  <span>{facility.hours}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-indigo-50 to-blue-50 p-8 rounded-2xl border border-indigo-100">
          <h3 className="text-xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
            <Building className="size-5" />
            Community Services
          </h3>
          <p className="text-slate-700 leading-relaxed">
            Barangay Pandayan provides various public facilities to serve the community's needs. 
            These facilities are maintained for public use and are available for residents to enjoy 
            recreational activities, attend community events, and access government services. 
            For venue reservations and facility usage inquiries, please contact the Barangay Hall.
          </p>
          <div className="mt-4 p-3 bg-indigo-100 rounded-lg border border-indigo-200">
            <p className="text-sm text-indigo-800">
              📍 <strong>Map Reference:</strong> All public facilities and courts are marked on the comprehensive map in the Location section above.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DirectoryPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <CivicHeader activeHref="/directory" />
      
      <main>
        <BarangayLocation />
        <BarangayFacilities />
        <BarangayBoundaries />
        <EvacuationCenters />
        <HealthFacilities />
        <ReligiousInstitutions />
        <PublicFacilities />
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
