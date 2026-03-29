import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Activity,
  Bed,
  Building2,
  Clock,
  Heart,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Doctors", href: "#doctors" },
  { label: "Facilities", href: "#facilities" },
  { label: "Empanelments", href: "#empanelments" },
  { label: "Contact", href: "#contact" },
];

const DOCTORS = [
  {
    name: "Dr. Akhilesh Kumar Singh",
    specialty: "Neurology",
    qualifications: "MBBS, MD, DM",
    initials: "AK",
  },
  {
    name: "Dr. Sonal Singh",
    specialty: "Ophthalmology",
    qualifications: "MBBS, MS",
    initials: "SS",
  },
  {
    name: "Dr. Shashi Prakash",
    specialty: "Urology",
    qualifications: "MBBS, MS, MCh",
    initials: "SP",
  },
  {
    name: "Dr. Rajiv Jha",
    specialty: "Cardiology",
    qualifications: "MBBS, MD, DNB",
    initials: "RJ",
  },
  {
    name: "Dr. Rajnish Singh",
    specialty: "General Physician",
    qualifications: "MBBS",
    initials: "RS",
  },
];

const FACILITIES = [
  { icon: "🛏", label: "50+ Beds Capacity" },
  { icon: "🏥", label: "24×7 ICU & Emergency" },
  { icon: "🔬", label: "Operation Theatre (OT)" },
  { icon: "💊", label: "High Dependency Unit (HDU)" },
  { icon: "🩺", label: "General Ward" },
  { icon: "💉", label: "Pharmacy" },
  { icon: "🚑", label: "Ambulance Service" },
  { icon: "🧪", label: "Pathology & Diagnostics" },
];

const EMPANELMENTS = [
  { name: "ECHS", full: "Ex-Servicemen Contributory Health Scheme", icon: "🎖" },
  { name: "Ayushman Bharat", full: "PM-JAY", icon: "🏛" },
  { name: "ESIC", full: "Employees' State Insurance Corporation", icon: "🤝" },
  {
    name: "TPA & Insurance",
    full: "Other TPA & Insurance Providers",
    icon: "🛡",
  },
];

const STATS = [
  { icon: Bed, value: "50+", label: "Beds" },
  { icon: Stethoscope, value: "5", label: "Specialist Doctors" },
  { icon: Clock, value: "24×7", label: "Emergency" },
  { icon: Heart, value: "8+", label: "Years of Trust" },
];

const DOCTOR_OCIDS = [
  "doctors.item.1",
  "doctors.item.2",
  "doctors.item.3",
  "doctors.item.4",
  "doctors.item.5",
] as const;
const DOCTOR_BTN_OCIDS = [
  "doctors.secondary_button.1",
  "doctors.secondary_button.2",
  "doctors.secondary_button.3",
  "doctors.secondary_button.4",
  "doctors.secondary_button.5",
] as const;
const FACILITIES_OCIDS = [
  "facilities.item.1",
  "facilities.item.2",
  "facilities.item.3",
  "facilities.item.4",
  "facilities.item.5",
  "facilities.item.6",
  "facilities.item.7",
  "facilities.item.8",
] as const;
const EMP_OCIDS = [
  "empanelments.item.1",
  "empanelments.item.2",
  "empanelments.item.3",
  "empanelments.item.4",
] as const;

function scrollToSection(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [bookName, setBookName] = useState("");
  const [bookPhone, setBookPhone] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleBookNow = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToSection("#contact");
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setContactName("");
    setContactPhone("");
    setContactMessage("");
  };

  return (
    <div className="min-h-screen font-sans">
      {/* Top Utility Bar */}
      <div className="bg-hospital-teal w-full py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-white/80 text-xs hidden sm:block">
            Zero Mile, Bhojpur, Ara &nbsp;|&nbsp; Mon–Sat: 8AM–8PM | Emergency:
            24×7
          </p>
          <div className="ml-auto">
            <a
              href="tel:8709910375"
              className="inline-flex items-center gap-1.5 bg-hospital-red text-white text-xs font-semibold px-4 py-1.5 rounded-full hover:opacity-90 transition-opacity"
              data-ocid="emergency.button"
            >
              🚑 Emergency: +91 8709910375
            </a>
          </div>
        </div>
      </div>

      {/* Header / Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-hospital-teal flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-hospital-teal font-bold text-base sm:text-lg leading-tight">
                Kaushalya Samay Hospital
              </h1>
              <p className="text-muted-foreground text-xs">
                A Unit of Samay Hospitals
              </p>
            </div>
          </div>

          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-sm text-foreground hover:text-hospital-teal font-medium transition-colors pb-0.5 border-b-2 border-transparent hover:border-hospital-teal"
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-hospital-teal"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            data-ocid="nav.toggle"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-border px-4 pb-4">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => {
                  scrollToSection(link.href);
                  setMenuOpen(false);
                }}
                className="block w-full text-left py-3 text-sm font-medium text-foreground hover:text-hospital-teal border-b border-border last:border-0"
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-[560px] flex flex-col justify-center overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(135deg, oklch(0.27 0.07 225 / 0.92) 0%, oklch(0.35 0.085 220 / 0.88) 100%), url('/assets/generated/hospital-hero.dim_1920x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 py-16 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl mb-10"
          >
            <p className="text-white/70 text-sm font-medium tracking-widest uppercase mb-3">
              A Unit of Samay Hospitals
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
              Advanced Multispeciality Healthcare in Ara
            </h2>
            <p className="text-white/80 text-base sm:text-lg">
              24×7 Emergency Services | Expert Doctors | State-of-the-art
              Facilities
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl"
          >
            {/* Find a Doctor */}
            <div className="bg-hospital-teal-dark/90 backdrop-blur rounded-xl p-5">
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                <Stethoscope className="w-4 h-4" />
                Find a Doctor
              </h3>
              <div className="flex gap-2">
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search specialty or doctor..."
                  className="bg-white/95 border-0 text-sm"
                  data-ocid="hero.search_input"
                />
                <Button
                  onClick={() => scrollToSection("#doctors")}
                  className="bg-white text-hospital-teal hover:bg-white/90 font-semibold text-sm shrink-0"
                  data-ocid="hero.primary_button"
                >
                  Search
                </Button>
              </div>
            </div>

            {/* Book Appointment */}
            <form
              onSubmit={handleBookNow}
              className="rounded-xl p-5"
              style={{ background: "oklch(0.50 0.10 170 / 0.9)" }}
            >
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                <Users className="w-4 h-4" />
                Book an Appointment
              </h3>
              <div className="flex flex-col gap-2">
                <Input
                  id="bookName"
                  value={bookName}
                  onChange={(e) => setBookName(e.target.value)}
                  placeholder="Your Name"
                  className="bg-white/95 border-0 text-sm"
                  data-ocid="appointment.input"
                />
                <Input
                  id="bookPhone"
                  value={bookPhone}
                  onChange={(e) => setBookPhone(e.target.value)}
                  placeholder="Phone Number"
                  className="bg-white/95 border-0 text-sm"
                  data-ocid="appointment.input"
                />
                <Button
                  type="submit"
                  className="bg-white font-semibold text-sm w-full"
                  style={{ color: "oklch(0.50 0.10 170)" }}
                  data-ocid="appointment.submit_button"
                >
                  Book Now
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-hospital-teal font-semibold text-sm uppercase tracking-widest mb-2">
                About Us
              </p>
              <h2 className="text-3xl font-bold text-foreground mb-5">
                Compassionate Care, Advanced Medicine
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Kaushalya Samay Hospital, Ara is a leading multispeciality
                hospital dedicated to delivering compassionate and
                patient-centered care. As a unit of Samay Hospitals, we provide
                modern healthcare facilities with expert doctors and advanced
                technology.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Located at Zero Mile, Bhojpur, Ara, we serve the community with
                round-the-clock emergency services, specialist consultations,
                and a full range of diagnostic and therapeutic facilities.
              </p>
              <Button
                onClick={() => scrollToSection("#contact")}
                className="bg-hospital-teal text-white hover:opacity-90 font-semibold px-6"
                data-ocid="about.primary_button"
              >
                Get in Touch
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl p-8"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.44 0.09 185), oklch(0.35 0.085 220))",
              }}
            >
              <h3 className="text-white font-bold text-xl mb-6">
                Hospital at a Glance
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {STATS.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-white">
                      {stat.value}
                    </div>
                    <div className="text-white/75 text-sm mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Expert Doctors */}
      <section id="doctors" className="py-16 px-4 bg-hospital-tile">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-hospital-teal font-semibold text-sm uppercase tracking-widest mb-2">
              Medical Team
            </p>
            <h2 className="text-3xl font-bold text-foreground">
              Our Expert Doctors
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {DOCTORS.map((doc, i) => (
              <motion.div
                key={doc.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl shadow-card p-6 text-center flex flex-col items-center"
                data-ocid={DOCTOR_OCIDS[i]}
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4 shadow-md"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.44 0.09 185), oklch(0.50 0.10 170))",
                  }}
                >
                  {doc.initials}
                </div>
                <h3 className="font-bold text-foreground text-sm leading-tight mb-1">
                  {doc.name}
                </h3>
                <p className="text-hospital-teal font-semibold text-xs mb-1">
                  {doc.specialty}
                </p>
                <p className="text-muted-foreground text-xs mb-4">
                  {doc.qualifications}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-hospital-teal text-hospital-teal hover:bg-hospital-teal hover:text-white text-xs w-full"
                  data-ocid={DOCTOR_BTN_OCIDS[i]}
                >
                  View Profile
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section id="facilities" className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-hospital-teal font-semibold text-sm uppercase tracking-widest mb-2">
              Infrastructure
            </p>
            <h2 className="text-3xl font-bold text-foreground">
              Our Facilities & Departments
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {FACILITIES.map((fac, i) => (
              <motion.div
                key={fac.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="bg-hospital-tile rounded-xl p-6 text-center hover:shadow-card transition-shadow"
                data-ocid={FACILITIES_OCIDS[i]}
              >
                <div className="text-4xl mb-3">{fac.icon}</div>
                <p className="text-sm font-semibold text-foreground leading-tight">
                  {fac.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Empanelments */}
      <section id="empanelments" className="py-16 px-4 bg-hospital-tile">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-hospital-teal font-semibold text-sm uppercase tracking-widest mb-2">
              Recognized By
            </p>
            <h2 className="text-3xl font-bold text-foreground">
              Empanelled Partners
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EMPANELMENTS.map((emp, i) => (
              <motion.div
                key={emp.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl shadow-card p-6 text-center"
                data-ocid={EMP_OCIDS[i]}
              >
                <div className="text-4xl mb-4">{emp.icon}</div>
                <h3 className="font-bold text-hospital-teal text-lg mb-1">
                  {emp.name}
                </h3>
                <p className="text-muted-foreground text-sm">{emp.full}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-hospital-teal font-semibold text-sm uppercase tracking-widest mb-2">
              Get in Touch
            </p>
            <h2 className="text-3xl font-bold text-foreground">Contact Us</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <div className="bg-hospital-tile rounded-2xl p-8">
                <h3 className="font-bold text-xl text-foreground mb-6 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-hospital-teal" />
                  Ara Branch
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-hospital-teal mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Address</p>
                      <p className="text-muted-foreground text-sm">
                        Zero Mile, Bhojpur, Ara
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-hospital-teal mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <a
                        href="tel:8709910375"
                        className="text-hospital-teal text-sm hover:underline"
                      >
                        8709910375
                      </a>
                      <span className="text-muted-foreground text-sm"> | </span>
                      <a
                        href="tel:7033226976"
                        className="text-hospital-teal text-sm hover:underline"
                      >
                        7033226976
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-hospital-teal mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <a
                        href="mailto:kaushalya@samayhospitals.org"
                        className="text-hospital-teal text-sm hover:underline"
                      >
                        kaushalya@samayhospitals.org
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-hospital-teal mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Hours</p>
                      <p className="text-muted-foreground text-sm">
                        Mon–Sat: 8:00 AM – 8:00 PM
                      </p>
                      <p className="text-hospital-red text-sm font-semibold">
                        Emergency: 24×7
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-card border border-border p-8">
              <h3 className="font-bold text-xl text-foreground mb-6">
                Send Us a Message
              </h3>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                  data-ocid="contact.success_state"
                >
                  <div className="text-5xl mb-4">✅</div>
                  <h4 className="font-bold text-lg text-foreground mb-2">
                    Message Sent!
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    Thank you for reaching out. We'll get back to you soon.
                  </p>
                  <Button
                    className="mt-4 bg-hospital-teal text-white hover:opacity-90"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="contactName"
                      className="text-sm font-medium text-foreground mb-1.5 block"
                    >
                      Name
                    </label>
                    <Input
                      id="contactName"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Your full name"
                      required
                      data-ocid="contact.input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contactPhone"
                      className="text-sm font-medium text-foreground mb-1.5 block"
                    >
                      Phone
                    </label>
                    <Input
                      id="contactPhone"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="Your phone number"
                      type="tel"
                      required
                      data-ocid="contact.input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contactMessage"
                      className="text-sm font-medium text-foreground mb-1.5 block"
                    >
                      Message
                    </label>
                    <Textarea
                      id="contactMessage"
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="How can we help you?"
                      rows={4}
                      required
                      data-ocid="contact.textarea"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-hospital-teal text-white hover:opacity-90 font-semibold"
                    data-ocid="contact.submit_button"
                  >
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-hospital-footer text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-white">
                  Kaushalya Samay Hospital
                </span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                A Unit of Samay Hospitals. Dedicated to compassionate,
                patient-centered healthcare in Ara.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(link.href)}
                      className="text-white/70 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Contact Info</h4>
              <div className="space-y-3">
                <p className="text-white/70 text-sm flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  Zero Mile, Bhojpur, Ara
                </p>
                <p className="text-white/70 text-sm flex items-center gap-2">
                  <Phone className="w-4 h-4 shrink-0" />
                  8709910375 | 7033226976
                </p>
                <p className="text-white/70 text-sm flex items-center gap-2">
                  <Mail className="w-4 h-4 shrink-0" />
                  kaushalya@samayhospitals.org
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-white/60">
            <p>
              © {new Date().getFullYear()} Kaushalya Samay Hospital Ara | A Unit
              of Samay Hospitals
            </p>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Built with ❤️ using caffeine.ai
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919308411377"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        style={{ background: "#25D366" }}
        aria-label="Chat on WhatsApp"
        data-ocid="whatsapp.button"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>
    </div>
  );
}
