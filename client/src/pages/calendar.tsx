import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  HeartPulse,
  TreePine,
  ShieldCheck,
  Trophy,
  Bell,
  AlertTriangle,
  Home,
  Trash2,
  Stethoscope,
  Baby,
  Building,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  Search,
  Church,
  Shield,
  Activity,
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

const EVENTS_DATA = {
  "2026-01-15": [
    {
      id: 1,
      title: "Barangay Assembly",
      time: "8:00 AM",
      venue: "Barangay Hall",
      category: "assembly",
      color: "bg-blue-100 text-blue-800 border-blue-200",
    },
  ],
  "2026-01-20": [
    {
      id: 2,
      title: "Medical Mission",
      time: "9:00 AM",
      venue: "Barangay Health Center",
      category: "health",
      color: "bg-green-100 text-green-800 border-green-200",
    },
  ],
  "2026-01-25": [
    {
      id: 3,
      title: "Clean-up Drive",
      time: "7:00 AM",
      venue: "Barangay Streets",
      category: "environment",
      color: "bg-emerald-100 text-emerald-800 border-emerald-200",
    },
  ],
  "2026-02-14": [
    {
      id: 4,
      title: "Valentine's Day Event",
      time: "6:00 PM",
      venue: "Multi-Purpose Hall",
      category: "community",
      color: "bg-pink-100 text-pink-800 border-pink-200",
    },
  ],
  "2026-02-15": [
    {
      id: 5,
      title: "Barangay Assembly",
      time: "8:00 AM",
      venue: "Barangay Hall",
      category: "assembly",
      color: "bg-blue-100 text-blue-800 border-blue-200",
    },
  ],
  "2026-02-20": [
    {
      id: 6,
      title: "Free Medical Check-Up",
      time: "9:00 AM",
      venue: "Barangay Health Center",
      category: "health",
      color: "bg-green-100 text-green-800 border-green-200",
    },
  ],
  "2026-03-01": [
    {
      id: 7,
      title: "SK Basketball Tournament",
      time: "2:00 PM",
      venue: "Basketball Court",
      category: "sports",
      color: "bg-orange-100 text-orange-800 border-orange-200",
    },
  ],
  "2026-03-05": [
    {
      id: 8,
      title: "Tree Planting Activity",
      time: "8:00 AM",
      venue: "Barangay Park",
      category: "environment",
      color: "bg-emerald-100 text-emerald-800 border-emerald-200",
    },
  ],
};

const REGULAR_SCHEDULES = [
  {
    title: "Health Center Services",
    schedule: "Monday - Friday",
    time: "8:00 AM - 5:00 PM",
    icon: Stethoscope,
    color: "bg-green-50 text-green-600",
    description: "General check-ups, vaccinations, and basic medical services",
  },
  {
    title: "Barangay Office Hours",
    schedule: "Monday - Friday",
    time: "8:00 AM - 5:00 PM",
    icon: Building,
    color: "bg-blue-50 text-blue-600",
    description: "Administrative services, document processing, and resident concerns",
  },
  {
    title: "Garbage Collection",
    schedule: "Monday, Wednesday, Friday",
    time: "6:00 AM - 10:00 AM",
    icon: Trash2,
    color: "bg-slate-50 text-slate-600",
    description: "Regular garbage collection schedule for all households",
  },
  {
    title: "Lying-in Clinic",
    schedule: "Daily",
    time: "8:00 AM - 8:00 PM",
    icon: Baby,
    color: "bg-pink-50 text-pink-600",
    description: "Maternal care, prenatal check-ups, and newborn services",
  },
];

const HOLIDAYS = [
  {
    date: "2026-01-01",
    title: "New Year's Day",
    type: "Regular Holiday",
    color: "bg-red-100 text-red-800",
  },
  {
    date: "2026-02-25",
    title: "EDSA People Power Revolution",
    type: "Regular Holiday",
    color: "bg-red-100 text-red-800",
  },
  {
    date: "2026-04-09",
    title: "Araw ng Kagitingan",
    type: "Regular Holiday",
    color: "bg-red-100 text-red-800",
  },
  {
    date: "2026-04-17",
    title: "Barangay Fiesta",
    type: "Local Holiday",
    color: "bg-purple-100 text-purple-800",
  },
  {
    date: "2026-05-01",
    title: "Labor Day",
    type: "Regular Holiday",
    color: "bg-red-100 text-red-800",
  },
];

function CivicHeader({ activeHref = "/", title = "BARANGAY CALENDAR" }) {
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

function InteractiveCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const firstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatDateKey = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getEventsForDate = (date: Date) => {
    const dateKey = formatDateKey(date);
    return EVENTS_DATA[dateKey] || [];
  };

  const getHolidayForDate = (date: Date) => {
    const dateKey = formatDateKey(date);
    return HOLIDAYS.find(holiday => holiday.date === dateKey);
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const hasEvents = (date: Date) => {
    return getEventsForDate(date).length > 0;
  };

  const isHoliday = (date: Date) => {
    return getHolidayForDate(date) !== undefined;
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const renderCalendarDays = () => {
    const days = [];
    const daysInCurrentMonth = daysInMonth(currentDate);
    const firstDay = firstDayOfMonth(currentDate);
    const today = new Date();

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-12"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInCurrentMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const dateKey = formatDateKey(date);
      const events = getEventsForDate(date);
      const holiday = getHolidayForDate(date);
      const hasEvent = events.length > 0;
      const isHolidayDate = holiday !== undefined;
      const isCurrentDay = isToday(date);

      days.push(
        <div
          key={day}
          className={cn(
            "h-12 border border-slate-200 rounded-lg flex flex-col items-center justify-center cursor-pointer transition-all relative",
            isCurrentDay && "bg-blue-50 border-blue-300",
            hasEvent && !isCurrentDay && "bg-blue-100 border-blue-200",
            isHolidayDate && !isCurrentDay && !hasEvent && "bg-red-50 border-red-200",
            "hover:bg-slate-100 hover:shadow-md"
          )}
          onMouseEnter={() => setHoveredDate(date)}
          onMouseLeave={() => setHoveredDate(null)}
          onClick={() => setSelectedDate(date)}
        >
          <span className={cn(
            "text-sm font-medium",
            isCurrentDay && "text-blue-600 font-bold",
            isHolidayDate && "text-red-600 font-bold"
          )}>
            {day}
          </span>
          {hasEvent && (
            <div className="absolute bottom-1 flex gap-1">
              {events.slice(0, 2).map((_, index) => (
                <div key={index} className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
              ))}
            </div>
          )}
        </div>
      );
    }

    return days;
  };

  return (
    <section className="py-16 bg-white">
      <div className="civic-container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-widest mb-4 ring-1 ring-blue-100">
            <Calendar className="size-4" />
            Interactive Calendar
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Barangay Events Calendar
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Calendar Header */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={previousMonth}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="size-5" />
              </button>
              <h3 className="text-xl font-bold text-slate-900">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h3>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>

            {/* Days of Week */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-xs font-medium text-slate-500 py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
              {renderCalendarDays()}
            </div>

            {/* Legend */}
            <div className="mt-6 flex flex-wrap gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-50 border border-blue-300 rounded"></div>
                <span>Today</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-100 border border-blue-200 rounded"></div>
                <span>Has Events</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-50 border border-red-200 rounded"></div>
                <span>Holiday</span>
              </div>
            </div>
          </div>

          {/* Event Tooltip */}
          {hoveredDate && (
            <div className="bg-white rounded-lg border border-slate-200 shadow-xl p-4 mb-6">
              <h4 className="font-bold text-slate-900 mb-2">
                {hoveredDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </h4>
              {getEventsForDate(hoveredDate).length > 0 ? (
                <div className="space-y-2">
                  {getEventsForDate(hoveredDate).map(event => (
                    <div key={event.id} className="flex items-start gap-2">
                      <div className={cn("px-2 py-1 rounded text-xs font-medium", event.color)}>
                        {event.category}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{event.title}</p>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Clock className="size-3" />
                          <span>{event.time}</span>
                          <MapPin className="size-3" />
                          <span>{event.venue}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500">No events scheduled</p>
              )}
              {getHolidayForDate(hoveredDate) && (
                <div className="mt-2 pt-2 border-t border-slate-200">
                  <div className={cn("px-2 py-1 rounded text-xs font-medium", getHolidayForDate(hoveredDate)?.color)}>
                    {getHolidayForDate(hoveredDate)?.type}
                  </div>
                  <p className="font-medium text-slate-900 mt-1">{getHolidayForDate(hoveredDate)?.title}</p>
                </div>
              )}
            </div>
          )}

          {/* Selected Date Details */}
          {selectedDate && (
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 p-6">
              <h4 className="text-lg font-bold text-blue-900 mb-4">
                {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </h4>
              {getEventsForDate(selectedDate).length > 0 ? (
                <div className="space-y-3">
                  {getEventsForDate(selectedDate).map(event => (
                    <div key={event.id} className="bg-white rounded-lg p-4 border border-blue-100">
                      <div className="flex items-start gap-3">
                        <div className={cn("px-2 py-1 rounded text-xs font-medium", event.color)}>
                          {event.category}
                        </div>
                        <div className="flex-1">
                          <h5 className="font-bold text-slate-900">{event.title}</h5>
                          <div className="flex items-center gap-4 text-sm text-slate-600 mt-1">
                            <div className="flex items-center gap-1">
                              <Clock className="size-4" />
                              <span>{event.time}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="size-4" />
                              <span>{event.venue}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-600">No events scheduled for this date.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function RegularSchedules() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="civic-container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-widest mb-4 ring-1 ring-green-100">
            <Clock className="size-4" />
            Regular Services
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Regular Schedules
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {REGULAR_SCHEDULES.map((schedule, index) => (
            <div key={index} className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6">
              <div className="flex items-start gap-4">
                <div className={cn("size-12 rounded-xl flex items-center justify-center flex-shrink-0", schedule.color)}>
                  <schedule.icon className="size-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{schedule.title}</h3>
                  <div className="space-y-1 text-sm text-slate-600 mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="size-4" />
                      <span>{schedule.schedule}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="size-4" />
                      <span>{schedule.time}</span>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm">{schedule.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Holidays() {
  const [currentYear] = useState(new Date().getFullYear());

  return (
    <section className="py-16 bg-white">
      <div className="civic-container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-[10px] font-bold uppercase tracking-widest mb-4 ring-1 ring-purple-100">
            <Calendar className="size-4" />
            Holidays
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            {currentYear} Holidays & Special Dates
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOLIDAYS.map((holiday, index) => (
            <div key={index} className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-slate-900">{holiday.title}</h3>
                <span className={cn("px-2 py-1 rounded-full text-xs font-medium", holiday.color)}>
                  {holiday.type}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Calendar className="size-4" />
                <span>{new Date(holiday.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-purple-50 to-violet-50 p-8 rounded-2xl border border-purple-100">
          <h3 className="text-xl font-bold text-purple-900 mb-4 flex items-center gap-2">
            <Bell className="size-5" />
            Holiday Information
          </h3>
          <p className="text-slate-700 leading-relaxed">
            The barangay observes national holidays as declared by the Philippine government, 
            as well as local holidays such as our barangay fiesta. During regular holidays, 
            government offices including the barangay hall will be closed. Emergency services 
            remain available. Please check announcements for any special activities or schedule 
            changes during holiday periods.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function CalendarPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <CivicHeader activeHref="/calendar" />
      
      <main>
        <InteractiveCalendar />
        <RegularSchedules />
        <Holidays />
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
