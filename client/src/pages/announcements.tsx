import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  Clock,
  Users,
  Megaphone,
  Heart,
  Award,
  Target,
  Building,
  Stethoscope,
  GraduationCap,
  Flag,
  Facebook,
  Twitter,
  Youtube,
  AlertTriangle,
  Phone,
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

const ANNOUNCEMENTS = [
  {
    id: 1,
    title: "Mental Health Awareness Program",
    description: "Information session about mental health awareness and support services available in the community.",
    date: "March 15, 2024",
    time: "8:00 AM - 5:00 PM",
    location: "Barangay Covered Court",
    image: "/images/mentalaware.jpg",
    category: "Health",
    icon: Stethoscope,
    status: "Upcoming",
    priority: false,
    audience: "All Residents",
    requirements: ["Valid ID", "Registration Form"],
    contact: {
      name: "Health Committee Chair",
      phone: "0995 061 9722"
    },
    issuedBy: "Sangguniang Barangay Pandayan"
  },
  {
    id: 2,
    title: "SK PSL 2025: Basketball Tournament",
    description: "Annual sports competition showcasing the athletic talents of our youth. Basketball, volleyball, and badminton tournaments.",
    date: "June 5, 2025",
    time: "2:00 PM - Onwards",
    location: "Topaz Covered Court",
    image: "/images/basketball.jpg",
    category: "Sports",
    icon: Target,
    status: "Upcoming",
    priority: false,
    audience: "Youth (SK)",
    requirements: ["Valid ID", "Parental Consent (for minors)", "Registration Fee"],
    contact: {
      name: "SK Chairman",
      phone: "0912 345 6789"
    },
    issuedBy: "Sangguniang Kabataan ng Pandayan"
  },
  {
    id: 3,
    title: "Pandayan MLBB Tournament",
    description: "Join us for an exciting MLBB tournament! Register now and compete for amazing prizes.",
    date: "August 24, 2025",
    time: "10:00 AM - Onwards",
    location: "Compact Covered Court",
    image: "/images/mlbbposter.jpg",
    category: "Sports",
    icon: Target,
    status: "Upcoming",
    priority: false,
    audience: "Youth (SK)",
    requirements: ["Valid ID", "Mobile Legends Account", "Registration Fee"],
    contact: {
      name: "SK Chairman",
      phone: "0912 345 6789"
    },
    issuedBy: "Sangguniang Kabataan ng Pandayan"
  },
  {
    id: 4,
    title: "Educational Assistance Program 2025",
    description: "Information session for deserving students who want to apply for the barangay educational assistance program for the upcoming school year.",
    date: "December 21, 2025",
    time: "2:00 PM - 4:00 PM",
    location: "Barangay Multi-Purpose Hall",
    image: "/images/educassist.jpg",
    category: "Education",
    icon: GraduationCap,
    status: "Upcoming",
    priority: true,
    audience: "Students",
    requirements: ["School Enrollment Form", "Certificate of Indigency", "Valid ID", "Parent's Income Tax Return"],
    contact: {
      name: "Education Committee Chair",
      phone: "0987 654 3210"
    },
    issuedBy: "Sangguniang Barangay Pandayan"
  },
  {
    id: 5,
    title: "Paskong Bukid 2026",
    description: "Celebrating our barangay's fiesta with cultural presentations, games, and community feast.",
    date: "January 1, 2026",
    time: "All Day",
    location: "Barangay Hall",
    image: "/images/paskongbukid.jpg",
    category: "Community",
    icon: Flag,
    status: "Upcoming",
    priority: false,
    audience: "All Residents",
    requirements: ["None - Open to All"],
    contact: {
      name: "Barangay Secretary",
      phone: "0995 061 9722"
    },
    issuedBy: "Sangguniang Barangay Pandayan"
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

export default function AnnouncementsPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<typeof ANNOUNCEMENTS[0] | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Get unique categories
  const categories = ["All", ...Array.from(new Set(ANNOUNCEMENTS.map(a => a.category)))];

  // Filter announcements based on category
  const filteredAnnouncements = ANNOUNCEMENTS.filter(announcement => {
    return selectedCategory === "All" || announcement.category === selectedCategory;
  });

  // Status badge colors
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Upcoming": return "bg-green-100 text-green-800";
      case "Ongoing": return "bg-blue-100 text-blue-800";
      case "Completed": return "bg-gray-100 text-gray-800";
      case "Cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
    setIsAutoPlaying(false);
  };

  const currentAnnouncement = ANNOUNCEMENTS[currentSlide];
  const IconComponent = currentAnnouncement.icon;

  const openModal = (announcement: typeof ANNOUNCEMENTS[0]) => {
    setSelectedAnnouncement(announcement);
    setIsAutoPlaying(false);
  };

  const closeModal = () => {
    setSelectedAnnouncement(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <CivicHeader activeHref="/announcements" title="ANNOUNCEMENTS" />

      {/* Hero Section with Slideshow */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          {ANNOUNCEMENTS.map((announcement, index) => (
            <div
              key={announcement.id}
              className={cn(
                "absolute inset-0 transition-opacity duration-1000",
                index === currentSlide ? "opacity-100" : "opacity-0"
              )}
            >
              <img
                src={announcement.image}
                alt={announcement.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            </div>
          ))}
        </div>

        {/* Slide Content */}
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl mx-auto">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                <IconComponent className="h-8 w-8" />
              </div>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              {currentAnnouncement.title}
            </h1>
            <p className="text-lg md:text-xl mb-6 text-white/90 max-w-2xl mx-auto">
              {currentAnnouncement.description}
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-3 py-2 rounded-full">
                <Calendar className="h-4 w-4" />
                <span>{currentAnnouncement.date}</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-3 py-2 rounded-full">
                <Clock className="h-4 w-4" />
                <span>{currentAnnouncement.time}</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-3 py-2 rounded-full">
                <MapPin className="h-4 w-4" />
                <span>{currentAnnouncement.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {ANNOUNCEMENTS.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "w-2 h-2 rounded-full transition-all",
                index === currentSlide
                  ? "bg-white w-8"
                  : "bg-white/50 hover:bg-white/75"
              )}
            />
          ))}
        </div>

        {/* Auto-play Toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsAutoPlaying(!isAutoPlaying);
          }}
          className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm hover:bg-white/30 transition-colors"
        >
          {isAutoPlaying ? "Pause" : "Play"}
        </button>
      </div>

      {/* All Announcements Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            All Announcements
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay updated with all the latest events and activities in Barangay Pandayan
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="mb-8 space-y-4">
          {/* Category Filter */}
          <div className="flex justify-center">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-red-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="text-center text-sm text-gray-600">
            Showing {filteredAnnouncements.length} of {ANNOUNCEMENTS.length} announcements
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAnnouncements.map((announcement) => {
            const ItemIcon = announcement.icon;
            return (
              <div
                key={announcement.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
                onClick={() => openModal(announcement)}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={announcement.image}
                    alt={announcement.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="bg-red-100 p-2 rounded-full">
                        <ItemIcon className="h-4 w-4 text-red-600" />
                      </div>
                      <span className="text-sm font-medium text-red-600">
                        {announcement.category}
                      </span>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(announcement.status)}`}>
                      {announcement.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {announcement.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {announcement.description}
                  </p>
                  <div className="space-y-2 text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{announcement.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>{announcement.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{announcement.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>{announcement.audience}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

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

      {/* Modal for full announcement view */}
      {selectedAnnouncement && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={closeModal}
        >
          <div 
            className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="bg-red-100 p-2 rounded-full">
                  <selectedAnnouncement.icon className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {selectedAnnouncement.title}
                  </h3>
                  <span className="text-sm text-red-600 font-medium">
                    {selectedAnnouncement.category}
                  </span>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Full Image */}
              <div className="mb-6">
                <img
                  src={selectedAnnouncement.image}
                  alt={selectedAnnouncement.title}
                  className="w-full h-auto max-h-96 object-contain bg-gray-50 rounded-lg"
                />
              </div>

              {/* Description */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
                <p className="text-gray-600 leading-relaxed">
                  {selectedAnnouncement.description}
                </p>
              </div>

              {/* Event Details */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 text-red-600 mb-2">
                    <Calendar className="h-5 w-5" />
                    <span className="font-medium">Date</span>
                  </div>
                  <p className="text-gray-900 font-medium">{selectedAnnouncement.date}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 text-red-600 mb-2">
                    <Clock className="h-5 w-5" />
                    <span className="font-medium">Time</span>
                  </div>
                  <p className="text-gray-900 font-medium">{selectedAnnouncement.time}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 text-red-600 mb-2">
                    <MapPin className="h-5 w-5" />
                    <span className="font-medium">Location</span>
                  </div>
                  <p className="text-gray-900 font-medium">{selectedAnnouncement.location}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 text-red-600 mb-2">
                    <Users className="h-5 w-5" />
                    <span className="font-medium">Who Can Join</span>
                  </div>
                  <p className="text-gray-900 font-medium">{selectedAnnouncement.audience}</p>
                </div>
              </div>

              {/* Requirements */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  <span>Requirements</span>
                </h4>
                <ul className="space-y-2">
                  {selectedAnnouncement.requirements.map((req, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-600">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Person */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                  <Phone className="h-5 w-5 text-red-600" />
                  <span>Contact Person</span>
                </h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-medium text-gray-900">{selectedAnnouncement.contact.name}</p>
                  <p className="text-gray-600">{selectedAnnouncement.contact.phone}</p>
                </div>
              </div>

              {/* Issued By */}
              <div className="border-t pt-4">
                <p className="text-sm text-gray-500 text-center">
                  Issued by: <span className="font-medium text-gray-700">{selectedAnnouncement.issuedBy}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
