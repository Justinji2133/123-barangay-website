import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/home";
import AboutPage from "@/pages/about";
import AnnouncementsPage from "@/pages/announcements";
import DirectoryPage from "@/pages/directory";
import CalendarPage from "@/pages/calendar";


// Placeholder components for missing pages
function ServicesPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Services</h1>
        <p className="text-slate-600">Services page coming soon...</p>
      </div>
    </div>
  );
}

function ProjectsPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Projects</h1>
        <p className="text-slate-600">Projects page coming soon...</p>
      </div>
    </div>
  );
}

function TransparencyPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Transparency</h1>
        <p className="text-slate-600">Transparency page coming soon...</p>
      </div>
    </div>
  );
}

function HealthPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Health</h1>
        <p className="text-slate-600">Health page coming soon...</p>
      </div>
    </div>
  );
}

function SKPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">SK</h1>
        <p className="text-slate-600">SK page coming soon...</p>
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Contact</h1>
        <p className="text-slate-600">Contact page coming soon...</p>
      </div>
    </div>
  );
}

function OrdinancePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Ordinance</h1>
        <p className="text-slate-600">Ordinance page coming soon...</p>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/home" component={HomePage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/announcements" component={AnnouncementsPage} />
      <Route path="/directory" component={DirectoryPage} />
      <Route path="/calendar" component={CalendarPage} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/projects" component={ProjectsPage} />
      <Route path="/transparency" component={TransparencyPage} />
      <Route path="/health" component={HealthPage} />
      <Route path="/sk" component={SKPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/ordinance" component={OrdinancePage} />
       <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
