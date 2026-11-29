"use client";
import { toast } from "sonner";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  BookOpen,
  Briefcase,
  Code2,
  CodeXml,
  Database,
  Download,
  ExternalLink,
  FileCode2,
  FileText,
  GraduationCap,
  Laptop,
  Laptop2,
  Layers,
  Mail,
  MapPin,
  Monitor,
  Phone,
  Rocket,
  Server,
  Shield,
  ShieldCheck,
  Smartphone,
  Terminal,
  Wrench,
  Zap,
} from "lucide-react";
import Image from "next/image";
import {
  FaDiscord,
  FaDocker,
  FaGithub,
  FaInstagram,
  FaJava,
  FaLinkedin,
  FaPython,
  FaReact,
  FaWhatsapp,
} from "react-icons/fa";
import {
  SiKotlin,
  SiSpringboot,
  SiFlutter,
  SiMysql,
  SiPostman,
  SiFigma,
  SiDart,
} from "react-icons/si";
import ScrollReveal from "@/components/ScrollReveal";
import ParticleField from "@/components/ParticleField";
import MouseGlow from "@/components/MouseGlow";
import AnimatedNumber from "@/components/AnimatedNumber";
import TypewriterText from "@/components/TypewriterText";
import { useLanguage } from "@/components/LanguageProvider";
import LanguageToggle from "@/components/LanguageToggle";
import HackathonShowcase, { HackathonDetail } from "@/components/HackathonShowcase";
import SkillsShowcase from "@/components/SkillsShowcase";
import WorkShowcase, { ProjectItem } from "@/components/WorkShowcase";
import ExperienceShowcase, { ExperienceItem } from "@/components/ExperienceShowcase";
import EducationShowcase, { EducationItem } from "@/components/EducationShowcase";
import ResumeShowcase from "@/components/ResumeShowcase";
import ContactShowcase from "@/components/ContactShowcase";
import CertificationsShowcase from "@/components/CertificationsShowcase";
import CommandPalette from "@/components/CommandPalette";
import ScrollProgress from "@/components/ScrollProgress";
import EngineeringLab from "@/components/EngineeringLab";
import GitHubStats from "@/components/GitHubStats";
import NowSection from "@/components/NowSection";
import BookingModal from "@/components/BookingModal";
import TechMarquee from "@/components/TechMarquee";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import VimCommandBar from "@/components/VimCommandBar";
import CodeWallBackdrop from "@/components/CodeWallBackdrop";
import { playClick } from "@/lib/sound";
import emailjs from "@emailjs/browser";
import { useEffect, useRef, useState } from "react";
import {HiMenu, HiOutlineMenu, HiOutlineMenuAlt3, HiSparkles, HiX} from "react-icons/hi";
import {FiArrowUpRight, FiCommand} from "react-icons/fi";


export function Header() {
  const { t, lang } = useLanguage();

  const socialLinks = [
    { icon: <FaGithub size={15} />, href: "https://github.com/Rida1019-taki", label: "GitHub" },
    { icon: <FaLinkedin size={15} />, href: "https://www.linkedin.com/in/rida-taki-bb44a8350", label: "LinkedIn" },
    { icon: <FaWhatsapp size={15} />, href: "https://wa.me/212649487957", label: "WhatsApp" },
    { icon: <FaDiscord size={15} />, href: "https://discord.com/users/rida_taki", label: "Discord" },
    { icon: <FaInstagram size={15} />, href: "https://www.instagram.com/rida_taki_10?igsh=OW5pZnI2Mjh2ejBv", label: "Instagram" },
  ];

  const navItems = [
    { number: "01", label: t.nav.about, href: "#about" },
    { number: "02", label: t.nav.work, href: "#work" },
    { number: "03", label: t.nav.experience, href: "#experience" },
    { number: "04", label: t.nav.skills, href: "#skills" },
    { number: "05", label: lang === "fr" ? "Labo" : "Lab", href: "#lab" },
    { number: "06", label: t.nav.education, href: "#education" },
    { number: "07", label: t.nav.hackathons, href: "#hackathons" },
    { number: "08", label: t.nav.contact, href: "#contact" },
  ];

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navItems.forEach((item) => {
      const element = document.querySelector(item.href);
      if (element) observer.observe(element);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
      <>
        {/* Dynamic Floating Pill Header */}
        <header className="fixed top-6 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
          <div className="mx-auto max-w-[1400px] flex items-center justify-between pointer-events-auto gap-2">

            {/* Nav Links Badge */}
            <div
                className={`hidden lg:flex items-center gap-0.5 rounded-2xl bg-neutral-950/80 p-1.5 border backdrop-blur-2xl transition-all duration-500 shrink-0 ${
                    scrolled
                        ? "border-[#D9A441]/30 shadow-[0_10px_30px_rgba(0,0,0,0.8)] scale-95"
                        : "border-white/10"
                }`}
            >
              {navItems.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                    <a
                        key={item.label}
                        href={item.href}
                        className={`relative whitespace-nowrap px-2.5 xl:px-3.5 py-2 text-[11px] font-mono uppercase tracking-wider transition-all duration-300 rounded-xl ${
                            isActive
                                ? "text-black bg-[#D9A441] font-bold shadow-[0_0_15px_rgba(217,164,65,0.4)]"
                                : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                    >
                      {item.label}
                    </a>
                );
              })}
            </div>

            {/* Social Icons Badge + Action Buttons */}
            <div className="flex items-center gap-1.5 sm:gap-2 ml-auto shrink-0">

              {/* Always Visible Social Icons Badge */}
              <div className="hidden xl:flex items-center gap-1 rounded-2xl bg-neutral-950/80 p-1.5 border border-white/10 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
                {socialLinks.map((social) => (
                    <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-7 w-7 items-center justify-center rounded-xl text-gray-400 hover:text-black hover:bg-[#D9A441] transition-all duration-300"
                    >
                      {social.icon}
                    </a>
                ))}
              </div>

              {/* Language Switcher Pill */}
              <LanguageToggle />

              {/* Theme Switcher Pill (:colorscheme) */}
              <ThemeSwitcher />

              {/* Let's Talk CTA */}
              <a
                  href="#contact"
                  className="hidden md:flex whitespace-nowrap items-center gap-1.5 rounded-2xl bg-neutral-950/80 px-3.5 py-2.5 border border-white/10 text-[11px] font-mono font-bold text-white hover:text-[#D9A441] hover:border-[#D9A441]/50 backdrop-blur-2xl transition-all duration-300"
              >
                <FiCommand size={13} className="text-[#D9A441] shrink-0" />
                <span>{t.nav.letsTalk}</span>
              </a>

              {/* Kinetic Menu Button */}
              <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="flex lg:hidden h-11 w-11 items-center justify-center rounded-2xl bg-[#D9A441] text-black hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(217,164,65,0.3)] hover:scale-105"
                  aria-label="Toggle navigation menu"
              >
                {isOpen ? <HiX size={22} /> : <HiOutlineMenuAlt3 size={22} />}
              </button>
            </div>
          </div>
        </header>

        {/* Fullscreen Interactive Overlay Menu */}
        <div
            className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-3xl transition-all duration-700 flex flex-col justify-between p-8 md:p-16 ${
                isOpen
                    ? "opacity-100 pointer-events-auto translate-y-0"
                    : "opacity-0 pointer-events-none -translate-y-8"
            }`}
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

          <div className="pt-16" />

          {/* Overlay Navigation */}
          <div className="relative z-10 mx-auto max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                  <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="group flex items-center gap-6 py-2 text-3xl sm:text-5xl font-black tracking-tight text-neutral-500 hover:text-white transition-all duration-300"
                  >
                <span className="font-mono text-sm text-[#D9A441] opacity-60 group-hover:opacity-100 group-hover:translate-x-2 transition-all">
                  {item.number}
                </span>
                    <span className="group-hover:translate-x-4 transition-transform duration-300">
                  {item.label}
                </span>
                  </a>
              ))}
            </nav>

            <div className="flex flex-col gap-8 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-12">
              {/* Language Selector in Mobile */}
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#D9A441] mb-3">
                  {t.mobileMenu.languageTitle}
                </p>
                <LanguageToggle variant="mobile" />
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#D9A441] mb-2">
                  {t.mobileMenu.directContact}
                </p>
                <a
                    href="#contact"
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-bold text-white hover:underline"
                >
                  takirida72@gmail.com
                </a>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#D9A441] mb-4">
                  {t.mobileMenu.socialChannels}
                </p>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                      <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-mono text-gray-300 hover:border-[#D9A441] hover:text-[#D9A441] hover:bg-[#D9A441]/10 transition-all"
                      >
                        {social.icon}
                        <span>{social.label}</span>
                        <FiArrowUpRight size={12} />
                      </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mx-auto max-w-5xl w-full flex justify-between items-center text-xs font-mono text-gray-500 border-t border-white/10 pt-6">
            <span>{t.mobileMenu.credit}</span>
            <span className="hidden sm:inline">{t.mobileMenu.location}</span>
          </div>
        </div>
      </>
  );
}

export default function Home() {
  useEffect(() => {
    if (typeof window !== "undefined" && (window.location.pathname === "/" || window.location.pathname === "")) {
      window.location.replace("/index.html");
    }
  }, []);
  const { t, lang } = useLanguage();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const tr = (fr: string, en: string) => (lang === "fr" ? fr : en);

  const projects: ProjectItem[] = [
    {
      id: "healthcare",
      name: "HealthCare+",
      domain: tr("Système Médical & Santé", "Healthcare & Medical Systems"),
      subtitle: tr("Plateforme Hospitalière Full-Stack Sécurisée", "Secure Full-Stack Hospital Platform"),
      description:
        tr("Solution complète de gestion médicale permettant l'administration centralisée des patients, médecins, consultations et dossiers médicaux, articulée autour d'une API REST Spring Boot robuste et d'un client React dynamique.", "End-to-end medical management solution for centrally administering patients, doctors, consultations and medical records, built around a robust Spring Boot REST API and a dynamic React client."),
      specs: [
        { label: "Architecture", value: tr("API RESTful découplée", "Decoupled RESTful API") },
        { label: tr("Sécurité", "Security"), value: "Spring Security & JWT" },
        { label: tr("Base de données", "Database"), value: "MySQL & Hibernate ORM" },
        { label: tr("Déploiement", "Deployment"), value: tr("Docker & Environnement isolé", "Docker & isolated environments") },
      ],
      highlights: [
        tr("Authentification sécurisée par token JWT et gestion granulaire des rôles (Médecin, Patient, Admin).", "Secure JWT token authentication with fine-grained roles (Doctor, Patient, Admin)."),
        tr("Gestion complète des dossiers médicaux électroniques et prise de rendez-vous en temps réel.", "Full electronic medical records management and real-time appointment booking."),
        tr("Tableaux de bord d'analyse avec requêtes optimisées et architecture prête pour la production.", "Analytics dashboards with optimized queries and a production-ready architecture."),
      ],
      tags: [
        "Java",
        "Spring Boot",
        "React",
        "Spring Security",
        "JWT",
        "Hibernate",
        "MySQL",
        "Docker",
        "Axios",
        "REST API",
      ],
      image: "/healthcare.png",
      githubBackend:
        "https://github.com/ENAA-School-Student/HealthCare-Syst-me-de-Gestion_M-dicale",
      githubFrontend:
        "https://github.com/Rida1019-taki/HealthCare-Frontend.git",
      accent: "#5a8fd4",
    },
    {
      id: "logitrack",
      name: "LogiTrack",
      domain: tr("Logistique & Supply Chain", "Logistics & Supply Chain"),
      subtitle: tr("Système de Gestion des Flux et Expéditions", "Shipment & Flow Management System"),
      description:
        tr("Plateforme d'entreprise dédiée au pilotage des opérations logistiques, du suivi des stocks et de la traçabilité des livraisons, dotée d'un contrôle d'accès multi-rôles strict et d'une interface utilisateur Material UI avancée.", "Enterprise platform for steering logistics operations, inventory tracking and delivery traceability, with strict multi-role access control and an advanced Material UI interface."),
      specs: [
        { label: "Architecture", value: tr("Client-Serveur modulaire", "Modular client-server") },
        { label: tr("Contrôle d'accès", "Access control"), value: "Role Guards (ADMIN, MANAGER, AGENT)" },
        { label: "Validation", value: "React Hook Form & Yup" },
        { label: tr("Données", "Data"), value: tr("MySQL, Pagination & Filtrage", "MySQL, pagination & filtering") },
      ],
      highlights: [
        tr("Sécurisation complète du routage (Protected Routes, Role Guards et intercepteurs Axios).", "Fully secured routing (Protected Routes, Role Guards and Axios interceptors)."),
        tr("Gestion en temps réel des commandes, produits et statuts d'expédition avec filtres avancés.", "Real-time management of orders, products and shipment statuses with advanced filters."),
        tr("Tableaux de bord statistiques interactifs avec pagination et requêtes API asynchrones.", "Interactive statistics dashboards with pagination and asynchronous API calls."),
      ],
      tags: [
        "Java",
        "Spring Boot",
        "React",
        "Vite",
        "Material UI",
        "Spring Security",
        "JWT",
        "MySQL",
        "Axios",
        "React Router",
      ],
      image: "/logitrack1.png",
      githubBackend: "https://github.com/Rida1019-taki/LogiTrack",
      githubFrontend: "https://github.com/Rida1019-taki/LogiTrack_FrontEnd",
      accent: "#e07040",
    },
    {
      id: "fleetflow",
      name: "FleetFlow",
      domain: tr("Gestion de Parc & DevOps", "Fleet Management & DevOps"),
      subtitle: tr("Plateforme de Flotte Automobile & Livraisons", "Vehicle Fleet & Delivery Platform"),
      description:
        tr("Solution d'ingénierie logicielle pour l'orchestration des flottes de véhicules, la gestion des conducteurs et l'automatisation des flux logistiques, intégrée dans une chaîne d'intégration continue CI/CD.", "Software solution for orchestrating vehicle fleets, managing drivers and automating logistics flows, integrated into a CI/CD pipeline."),
      specs: [
        { label: "Architecture", value: tr("Micro-services & Design Patterns", "Microservices & design patterns") },
        { label: "Documentation", value: "Swagger / OpenAPI 3.0" },
        { label: "DevOps & CI/CD", value: tr("Pipeline GitHub Actions", "GitHub Actions pipeline") },
        { label: tr("Persistance", "Persistence"), value: tr("MySQL & Transactions JPA", "MySQL & JPA transactions") },
      ],
      highlights: [
        tr("Architecture basée sur des DTOs stricts avec MapStruct pour des transferts de données optimisés.", "Strict DTO-based architecture with MapStruct for optimized data transfer."),
        tr("Pipeline CI/CD automatisé avec GitHub Actions pour les tests et la validation continue.", "Automated CI/CD pipeline with GitHub Actions for testing and continuous validation."),
        tr("Documentation interactive des endpoints API via Swagger UI facilitant l'intégration.", "Interactive API endpoint documentation with Swagger UI for easy integration."),
      ],
      tags: [
        "Java",
        "Spring Boot",
        "Docker",
        "GitHub Actions",
        "MapStruct",
        "Swagger",
        "MySQL",
        "JWT",
      ],
      image: "/fleetflow.png",
      github: "https://github.com/NihadHub/fleetFlow.git",
      accent: "#5ab88a",
    },
  ];

  const experiences: ExperienceItem[] = [
    {
      company: "Skaii service",
      role: tr("DÉVELOPPEUR INFORMATIQUE", "SOFTWARE DEVELOPER"),
      service: tr("DÉVELOPPEUR WEB", "WEB DEVELOPER"),
      period: "15/10/2026 — Present",
      status: "current",
      location: tr("Maroc", "Morocco"),
      description:
        "Design, development, and maintenance of modern high-performance web applications. Implementing robust software architectures, RESTful API design, and intuitive user interfaces.",
      responsibilities: [
        "Developing responsive, dynamic, and intuitive user interfaces.",
        "Designing, developing, and consuming secure RESTful APIs.",
        "Relational database modeling, schema management, and query optimization.",
        "Collaborating in agile teams (Scrum) following software quality best practices.",
      ],
      technologies: [
        "React",
        "Laravel",
        "Java",
        "Spring Boot",
        "REST API",
        "MySQL",
        "Git",
      ],
    },
  ];

  const education: EducationItem[] = [
    {
      institution: "École Numérique Ahmed Al Hansali",
      degree: "Full Stack Java / React",
      period: "12/01/2025 — 28/10/2026",
      status: "completed",
      location: tr("Béni Mellal, Maroc", "Béni Mellal, Morocco"),
    },
    {
      institution: "ISTA Oued Zem",
      degree: "Digital Development — Mobile Option",
      period: "2023 — 2025",
      status: "completed",
      location: tr("Oued Zem, Maroc", "Oued Zem, Morocco"),
    },
  ];


  const hackathonsShowcase: HackathonDetail[] = [
    {
      id: "foottech",
      title: t.hackathons.foottech.title,
      description: t.hackathons.foottech.desc,
      tag: t.hackathons.foottech.tag || "National Competition • Finalist",
      date: t.hackathons.foottech.date || "2026",
      role: t.hackathons.foottech.role || "Lead Full Stack & Mobile Architect",
      quote: t.hackathons.foottech.quote || "",
      roleDetails: t.hackathons.foottech.roleDetails || [],
      photoCaptions: t.hackathons.foottech.photoCaptions || [],
      images: [
        "/hackathons/foottech-1.jpg",
        "/hackathons/foottech-2.jpg",
        "/hackathons/foottech-3.jpg",
        "/hackathons/foottech.jpg",
      ],
      certificate: null,
      certificateLabel: t.hackathons.foottech.certificateLabel,
      tags: ["React", "Spring Boot", "Flutter", "MySQL", "Sports Tech"],
    },
    {
      id: "hacktoberfest",
      title: t.hackathons.hacktoberfest.title,
      description: t.hackathons.hacktoberfest.desc,
      tag: t.hackathons.hacktoberfest.tag || "Open Source & AI Summit",
      date: t.hackathons.hacktoberfest.date || "28 Oct 2026",
      role: t.hackathons.hacktoberfest.role || "Full Stack Developer & Open Source Contributor",
      quote: t.hackathons.hacktoberfest.quote || "",
      roleDetails: t.hackathons.hacktoberfest.roleDetails || [],
      photoCaptions: t.hackathons.hacktoberfest.photoCaptions || [],
      images: [
        "/hackathons/hacktoberfest-1.jpg",
        "/hackathons/hacktoberfest-2.jpg",
        "/hackathons/hacktoberfest-3.jpg",
        "/hackathons/hacktoberfest-cert.png",
      ],
      certificate: "/hackathons/hacktoberfest-cert.png",
      certificateLabel: t.hackathons.hacktoberfest.certificateLabel,
      tags: ["Hacktoberfest", "Open Source", "Java", "Spring Boot", "React", "AI & Robotics"],
    },
    {
      id: "rally",
      title: t.hackathons.rally.title,
      description: t.hackathons.rally.desc,
      tag: t.hackathons.rally.tag || "AI & Innovation Challenge",
      date: t.hackathons.rally.date || "2026",
      role: t.hackathons.rally.role || "Algorithm & Backend Developer",
      quote: t.hackathons.rally.quote || "",
      roleDetails: t.hackathons.rally.roleDetails || [],
      photoCaptions: t.hackathons.rally.photoCaptions || [],
      images: ["/hackathons/rally-ai1.jpeg"],
      certificate: null,
      tags: ["Python", "FastAPI", "React", "Docker", "Machine Learning"],
    },
  ];

  const tickerItems = t.tickerItems || [
    "Clean Architecture",
    "RESTful APIs Design",
    "Spring Boot Ecosystem",
    "Microservices Ready",
    "SOLID Principles",
    "CI/CD Automation",
    "Dockerized Containers",
    "Database Optimization",
    "JWT Security & Auth",
    "High Performance & Scalability",
  ];

  // Section states managed inside respective showcase components

  const [isPastAbout, setIsPastAbout] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById("about");
      if (aboutSection) {
        const rect = aboutSection.getBoundingClientRect();
        setIsPastAbout(rect.bottom < window.innerHeight / 2);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 1. Title scroll visibility
  const [isTitleVisible, setIsTitleVisible] = useState(true);
  const titleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
          setIsTitleVisible(entry.isIntersecting);
        },
        { threshold: 0.1 }
    );

    if (titleRef.current) {
      observer.observe(titleRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // 2. Bio scroll visibility
  const [isBioVisible, setIsBioVisible] = useState(true);
  const bioRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
          setIsBioVisible(entry.isIntersecting);
        },
        { threshold: 0.1 }
    );

    if (bioRef.current) {
      observer.observe(bioRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
      <div className="min-h-screen text-[var(--foreground)] relative">
        {/* Header / Navbar Component */}
        <Header />

        {/* Background Video */}
        <div className="fixed inset-0 -z-20 overflow-hidden">
          <video
              className="video-bg w-full h-full object-cover rounded-none"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              style={{
                imageRendering: "crisp-edges",
                transform: "translateZ(0)",
              }}
          >
            <source src="/video/portfolio.webm" type="video/webm" />
            <source src="/video/portfolio.mp4" type="video/mp4" />
          </video>

          <div
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                  isPastAbout ? "backdrop-blur-md" : "backdrop-blur-none"
              }`}
              style={{
                  background: isPastAbout ? "var(--video-veil-scroll)" : "var(--video-veil-hero)",
              }}
          />
          {/* Cinematic vignette: keeps the video visible while making hero text readable */}
          <div className="video-vignette absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,transparent_0%,rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.85)_100%)] transition-opacity duration-700" />
          <div className="video-vignette absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent transition-opacity duration-700" />
        </div>

        <ParticleField />
        <MouseGlow />
        <CommandPalette />
        <ScrollProgress />
        <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
        <VimCommandBar onOpenBooking={() => setIsBookingOpen(true)} />

          <main className="relative z-10 pt-20">
            {/* HERO SECTION */}
            <section
                id="about"
                className="relative min-h-screen flex items-center justify-center overflow-hidden z-10 pt-32 pb-16"
            >
              {/* Ambient Subtle Glows */}
              <div className="hero-effects pointer-events-none">
                <div className="floating-grid opacity-30" />
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-[#D9A441]/15 via-emerald-500/5 to-transparent blur-[120px] rounded-full" />
                <div className="noise-layer opacity-40" />
              </div>

              <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8 w-full">
                <div className="space-y-12">

                  {/* 1. Status Bar / Micro Badges */}
                  <div className="reveal flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
                    <div className="flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
                      <span className="text-[11px] font-mono font-medium uppercase tracking-widest text-emerald-400">
            {t.hero.statusBadge}
          </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                      <MapPin size={14} className="text-[#D9A441]" />
                      <span>{t.hero.location}</span>
                      <span className="text-gray-600">|</span>
                      <span className="text-gray-500">UTC+1</span>
                    </div>
                  </div>

                  {/* 2. Main Hero Statement */}
                  <div
                      ref={titleRef}
                      className={`reveal reveal-d1 space-y-2 transition-all duration-700 ease-in-out ${
                          isTitleVisible
                              ? "opacity-100 translate-y-0"
                              : "opacity-0 -translate-y-4 pointer-events-none"
                      }`}
                  >
                    <h1 className="display text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold leading-[1.05] tracking-tight">
    <span className="text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
      {t.hero.line1}{" "}
    </span>
                      <br />
                      <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
      {t.hero.line2}{" "}
    </span>
                      <br />
                      <span className="bg-gradient-to-r from-[#F3C669] via-[#D9A441] to-[#B8860B] bg-clip-text text-transparent font-extrabold tracking-tight">
      {t.hero.line3}
    </span>
                    </h1>
                  </div>

                  {/* Subtitle / Typewriter - Tech Pill Badge */}
                  <div className="reveal reveal-d2 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-inner">
  <span className="relative flex h-2.5 w-2.5">
    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D9A441] opacity-75"></span>
    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D9A441]"></span>
  </span>
                    <div className="text-base sm:text-xl font-mono text-gray-200 tracking-wide">
                      <TypewriterText roles={t.hero.typewriterRoles} />
                    </div>
                  </div>

                  {/* 3. Content Grid: Official Profile Portrait & Bio */}
                  <div className="reveal reveal-d3 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">

                    {/* Official Profile Portrait Card (Featured Bio Column) */}
                    <div className="lg:col-span-4 relative group overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] via-white/[0.02] to-transparent p-2 backdrop-blur-2xl transition-all duration-500 hover:border-[#D9A441]/50 hover:shadow-[0_20px_50px_-15px_rgba(217,164,65,0.25)] flex flex-col justify-between">
                      {/* Ambient Gold Halo */}
                      <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#D9A441]/15 blur-3xl pointer-events-none group-hover:bg-[#D9A441]/25 transition-all" />

                      <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-black/85 p-5 sm:p-6 flex flex-col justify-between space-y-4">
                        {/* Top Micro-Bar */}
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[10px] font-mono font-semibold text-emerald-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span>{tr("Disponible", "Available")}</span>
                          </span>
                          <span className="text-[11px] font-mono text-[#D9A441] flex items-center gap-1">
                            <MapPin size={12} />
                            <span>Oued Zem</span>
                          </span>
                        </div>

                        {/* Portrait Image Frame */}
                        <div className="relative mx-auto w-full aspect-[4/4.4] overflow-hidden rounded-2xl border border-white/10 shadow-2xl group-hover:border-[#D9A441]/40 transition-all">
                          <Image
                            src="/rida-portrait.jpg"
                            alt={tr("Rida Taki - Développeur Full Stack", "Rida Taki - Full Stack Developer")}
                            fill
                            sizes="(max-width: 768px) 100vw, 400px"
                            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                            priority
                          />
                          <div className="keep-dark absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                          <div className="keep-dark absolute bottom-3 inset-x-3 text-left">
                            <div className="text-base font-extrabold text-white">Rida Taki</div>
                            <div className="text-xs font-mono text-[#D9A441]">Full Stack Developer</div>
                          </div>
                        </div>

                        {/* Bottom Tagline */}
                        <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs font-mono text-gray-400">
                          <span className="flex items-center gap-1 text-white/60">
                            <span className="text-[#D9A441]">{"//"}</span> {tr("Profil Officiel", "Official Profile")}
                          </span>
                          <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-semibold">{tr("Vérifié", "Verified")}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bio & Metrics Column */}
                    <div className="lg:col-span-8 flex flex-col justify-between gap-6">

                      {/* Bio Narrative Card */}
                      <div
                        ref={bioRef}
                        className={`flex flex-col justify-between p-8 rounded-3xl border border-white/10 bg-gradient-to-br from-black/80 via-black/50 to-[#D9A441]/10 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative overflow-hidden transition-all duration-700 ease-in-out hover:border-[#D9A441]/30 ${
                          isBioVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 -translate-y-4 pointer-events-none"
                        }`}
                      >
                        {/* Ambient Glows */}
                        <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#D9A441]/15 blur-3xl pointer-events-none" />
                        <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#F3C669] via-[#D9A441] to-transparent opacity-80" />

                        <div className="space-y-4 relative z-10">
                          <div className="flex items-center justify-between border-b border-white/10 pb-3">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#D9A441] font-semibold">
                              {t.hero.aboutBadge}
                            </span>
                            <span className="text-xs font-mono text-white/40">{"//"} Full Stack Software Engineer</span>
                          </div>

                          <p className="text-base sm:text-lg leading-relaxed text-gray-200 font-normal">
                            {t.hero.aboutBio}
                          </p>
                        </div>

                        {/* Tech Pills Footer */}
                        <div className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-white/10 relative z-10">
                          {["Java 21", "Spring Boot", "React", "Kotlin", "Flutter", "Docker", "MySQL"].map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-gray-300 backdrop-blur-md hover:border-[#D9A441]/40 hover:text-white transition-all"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Metrics & Actions Panel */}
                      <div className="p-5 sm:p-8 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-6">
                        {/* Metrics Grid */}
                        <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center divide-x divide-white/10 w-full xl:w-auto">
                          <div className="pr-2 sm:pr-4">
                            <div className="text-2xl sm:text-3xl font-bold text-white font-mono">
                              <AnimatedNumber value={3} suffix="+" />
                            </div>
                            <div className="text-[9px] font-mono uppercase tracking-widest text-gray-400 mt-1">{t.hero.projectsMetric}</div>
                          </div>

                          <div className="px-2 sm:px-4">
                            <div className="text-2xl sm:text-3xl font-bold text-white font-mono">
                              <AnimatedNumber value={10} suffix="+" />
                            </div>
                            <div className="text-[9px] font-mono uppercase tracking-widest text-gray-400 mt-1">{t.hero.stackMetric}</div>
                          </div>

                          <div className="pl-2 sm:pl-4">
                            <div className="text-2xl sm:text-3xl font-bold text-white font-mono">
                              <AnimatedNumber value={3} />
                            </div>
                            <div className="text-[9px] font-mono uppercase tracking-widest text-gray-400 mt-1">{t.hero.certsMetric}</div>
                          </div>
                        </div>

                        {/* Call-to-Action Buttons */}
                        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 w-full xl:w-auto justify-center xl:justify-end">
                          <a
                            href="#work"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl px-5 sm:px-6 py-3.5 text-xs font-bold text-black transition-all duration-300 hover:scale-[1.02] shadow-[0_0_20px_rgba(201,160,99,0.3)] text-center"
                            style={{
                              background: "linear-gradient(135deg, var(--theme-accent-2), var(--theme-accent))",
                            }}
                          >
                            {t.hero.exploreBtn} <ArrowRight size={15} />
                          </a>

                          <button
                            type="button"
                            onClick={() => {
                              playClick();
                              setIsBookingOpen(true);
                            }}
                            className="w-full sm:w-auto group inline-flex items-center justify-center gap-2 rounded-2xl px-4 sm:px-5 py-3.5 text-xs font-bold font-mono text-black bg-[#D9A441] shadow-lg shadow-[#D9A441]/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(217,164,65,0.45)] cursor-pointer text-center"
                          >
                            <Calendar size={14} className="text-black shrink-0" />
                            <span>{lang === "fr" ? "Réserver un appel 15m" : "Book 15m Call"}</span>
                          </button>

                          <a
                            href="#contact"
                            className="w-full sm:w-auto group inline-flex items-center justify-center gap-2.5 rounded-2xl px-5 sm:px-6 py-3.5 text-xs font-semibold text-gray-200 bg-white/[0.04] border border-white/10 backdrop-blur-xl transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:text-white hover:scale-[1.02] active:scale-95 shadow-lg text-center"
                          >
                            <Mail
                              size={15}
                              className="text-[#D9A441] transition-transform duration-300 group-hover:scale-110 shrink-0"
                            />
                            <span>{"LET'S TALK"}</span>
                          </a>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>
              </div>
            </section>
  
            {/* ═══ LIVE TECH STACK MARQUEE ═══ */}
            <div className="mt-20 sm:mt-28">
              <TechMarquee />
            </div>

            {/* ═══ FEATURED PROJECTS (BENTO SHOWCASE) ═══ */}
            <section id="work" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
              <ScrollReveal>
                <div className="mb-14 max-w-2xl space-y-4">
                  <span className="section-label inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-[#D9A441] backdrop-blur-md">
                    <Rocket size={14} /> {t.work.badge}
                  </span>
                  <h2 className="section-title text-3xl sm:text-5xl font-extrabold tracking-tight">
                    <span className="gradient-text">{t.work.title1} </span>
                    <br />
                    <span className="brand-gradient-text font-extrabold tracking-tight">{t.work.title2}</span>
                  </h2>
                  <p className="text-base leading-relaxed text-[color:var(--muted)] sm:text-lg">
                    {t.work.desc}
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={120}>
                <WorkShowcase
                  projects={projects}
                  t={{
                    badge: t.work.badge,
                    title1: t.work.title1,
                    title2: t.work.title2,
                    desc: t.work.desc,
                    btnBackend: t.work.btnBackend,
                    btnFrontend: t.work.btnFrontend,
                    btnRepo: t.work.btnRepo,
                  }}
                />
              </ScrollReveal>
            </section>

            <div className="section-divider mx-auto max-w-7xl" />

            {/* ═══ EXPERIENCE ═══ */}
            <section id="experience" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
              <ScrollReveal delay={120}>
                <ExperienceShowcase experiences={experiences} t={t.experience} />
              </ScrollReveal>
            </section>

            <div className="section-divider mx-auto max-w-7xl" />

            {/* ═══ SKILLS SECTION ═══ */}
            <section id="skills" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
              <ScrollReveal>
                <div className="mb-14 max-w-2xl space-y-4">
      <span className="section-label inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-[#D9A441] backdrop-blur-md">
        <Code2 size={14} /> {t.skills.badge}
      </span>
                  <h2 className="section-title text-3xl sm:text-5xl font-extrabold tracking-tight">
                    <span className="gradient-text">{t.skills.title1} </span>
                    <br />
                    <span className="brand-gradient-text font-extrabold tracking-tight">{t.skills.title2}</span>
                  </h2>
                  <p className="text-base leading-relaxed text-[color:var(--muted)] sm:text-lg">
                    {t.skills.desc}
                  </p>
                </div>
              </ScrollReveal>

              {/* Interactive Technical Arsenal & Pillars Showcase */}
              <ScrollReveal delay={120}>
                <SkillsShowcase t={t.skills} />
              </ScrollReveal>
            </section>

            <div className="section-divider mx-auto max-w-7xl" />

            {/* ═══ ENGINEERING LAB (Architecture · API · Terminal · Bug Hunt) ═══ */}
            <section id="lab" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 overflow-hidden">
              <CodeWallBackdrop />
              <div className="relative z-10">
              <ScrollReveal>
                <EngineeringLab />
              </ScrollReveal>
              </div>
            </section>

            <div className="section-divider mx-auto max-w-7xl" />

            {/* ═══ EDUCATION ═══ */}
            <section id="education" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
              <ScrollReveal delay={120}>
                <EducationShowcase education={education} t={t.education} />
              </ScrollReveal>
            </section>

            <div className="section-divider mx-auto max-w-7xl" />

            {/* ═══ CERTIFICATIONS ═══ */}
            <section
              id="certifications"
              className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
            >
              <ScrollReveal>
                <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                  <div className="space-y-4 max-w-2xl">
                    <span className="section-label inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-[#D9A441] backdrop-blur-md">
                      <Award size={14} /> {t.certifications.badge}
                    </span>
                    <h2 className="section-title text-3xl sm:text-5xl font-extrabold tracking-tight">
                      <span className="gradient-text">{t.certifications.title1} </span>
                      <br />
                      <span className="brand-gradient-text font-extrabold tracking-tight">{t.certifications.title2}</span>
                    </h2>
                  </div>
                  <p className="max-w-md text-sm sm:text-base text-[color:var(--muted)] leading-relaxed">
                    {t.certifications.desc}
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={120}>
                <CertificationsShowcase t={t.certifications} />
              </ScrollReveal>
            </section>

            <div className="section-divider mx-auto max-w-7xl" />

            {/* ═══ HACKATHONS ═══ */}
            <section
                id="hackathons"
                className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
            >
              <ScrollReveal>
                <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                  <div className="space-y-4 max-w-2xl">
                <span className="section-label inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-[#D9A441] backdrop-blur-md">
                    <Rocket size={14} /> {t.hackathons.badge}
                </span>
                    <h2 className="section-title text-3xl sm:text-5xl font-extrabold tracking-tight">
                      <span className="gradient-text">{t.hackathons.title1} </span>
                      <br />
                      <span className="brand-gradient-text font-extrabold tracking-tight">{t.hackathons.title2}</span>
                    </h2>
                  </div>
                  <p className="max-w-md text-sm sm:text-base text-[color:var(--muted)] leading-relaxed">
                    {t.hackathons.desc}
                  </p>
                </div>
              </ScrollReveal>

              {/* New Heroic Spotlight Showcase highlighting Rida in the Arena */}
              <ScrollReveal delay={120}>
                <HackathonShowcase
                  hackathons={hackathonsShowcase}
                  t={{
                    badge: t.hackathons.badge,
                    title1: t.hackathons.title1,
                    title2: t.hackathons.title2,
                    desc: t.hackathons.desc,
                    roleLabel: t.hackathons.roleLabel,
                    impactLabel: t.hackathons.impactLabel,
                    photosLabel: t.hackathons.photosLabel,
                    activeBadge: t.hackathons.activeBadge,
                    inActionBadge: t.hackathons.inActionBadge,
                    viewAllPhotos: t.hackathons.viewAllPhotos,
                  }}
                />
              </ScrollReveal>
            </section>

            <div className="section-divider mx-auto max-w-7xl" />

            {/* ═══ GITHUB ACTIVITY & METRICS ═══ */}
            <section id="github-activity" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
              <ScrollReveal>
                <div className="mb-14 max-w-2xl space-y-4">
                  <span className="section-label inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-[#D9A441] backdrop-blur-md">
                    <FaGithub size={14} /> {lang === "fr" ? "Écosystème & Open Source" : "Ecosystem & Open Source"}
                  </span>
                  <h2 className="section-title text-3xl sm:text-5xl font-extrabold tracking-tight">
                    <span className="gradient-text">{lang === "fr" ? "Activité " : "Live "}</span>
                    <br />
                    <span className="brand-gradient-text font-extrabold tracking-tight">{lang === "fr" ? "GitHub & Commits" : "GitHub Activity & Commits"}</span>
                  </h2>
                  <p className="text-base leading-relaxed text-[color:var(--muted)] sm:text-lg">
                    {lang === "fr"
                      ? "Suivi en direct de ma fréquence de commits, distribution des langages de programmation et dépôts de code publics."
                      : "Live tracking of my commit cadence, programming language distribution, and public repositories."}
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={120}>
                <GitHubStats />
              </ScrollReveal>
            </section>

            <div className="section-divider mx-auto max-w-7xl" />

            {/* ═══ LIVE NOW & CODING VIBES SECTION ═══ */}
            <section id="now" className="relative mx-auto max-w-7xl px-5 pt-16 pb-12 sm:px-8">
              <ScrollReveal>
                <NowSection />
              </ScrollReveal>
            </section>

            <div className="section-divider mx-auto max-w-7xl" />

            {/* ═══ RESUME ═══ */}
            <section id="resume" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8">
              <ScrollReveal>
                <ResumeShowcase t={t.resume} />
              </ScrollReveal>
            </section>

            <div className="section-divider mx-auto max-w-7xl" />

              {/* ═══ CONTACT ═══ */}
            <section
              id="contact"
              className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
            >
              <ScrollReveal>
                <ContactShowcase t={t.contact} />
              </ScrollReveal>
            </section>
          </main>
  
            {/* ═══ FOOTER ═══ */}
            <footer className="relative z-10 border-t border-white/10 bg-black/40 backdrop-blur-xl">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-8 sm:flex-row sm:px-8">
                    {/* Brand Logo & Copyright */}
                    <div className="flex items-center gap-3">
                        <div className="flex flex-col">
                            <span className="text-sm font-semibold text-white">Rida Taki</span>
                            <span className="text-[11px] font-mono text-[color:var(--muted)]">
            © {new Date().getFullYear()} {t.footer.rights}
          </span>
                        </div>
                    </div>
  
                    {/* Center Text / Status */}
                    <div className="flex items-center gap-2 text-xs font-mono text-[color:var(--muted)]">
                        <span className="text-[#D9A441]">{"//"}</span>
                        <span>{t.footer.tagline}</span>
                    </div>
  
                    {/* Social Links */}
                    <div className="flex items-center gap-3">
                        {[
                            { icon: <FaGithub size={16} />, href: "https://github.com/Rida1019-taki", label: "GitHub" },
                            { icon: <FaLinkedin size={16} />, href: "https://www.linkedin.com/in/rida-taki-bb44a8350", label: "LinkedIn" },
                            { icon: <FaWhatsapp size={16} />, href: "https://wa.me/212649487957", label: "WhatsApp" },
                            { icon: <FaDiscord size={16} />, href: "https://discord.com/users/rida_taki", label: "Discord" },
                            { icon: <FaInstagram size={16} />, href: "https://www.instagram.com/rida_taki_10?igsh=OW5pZnI2Mjh2ejBv", label: "Instagram" },
                        ].map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.label}
                                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 hover:scale-110 hover:border-[#D9A441]/50 hover:bg-[#D9A441]/10 hover:text-[#D9A441]"
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </footer>
        </div>
    );
  }
