import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Code,
  Briefcase,
  GraduationCap,
  Folder,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import Banner from "./components/banner";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setScrolled(window.scrollY > 50);

      const sections = ["home", "about", "experience", "projects", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const skills = {
    languages: ["JavaScript (ES6+)", "TypeScript"],
    frameworks: ["React", "Next.js", "Node.js", "Express.js"],
    tools: ["HTML", "CSS", "Git", "Tailwind", "Webpack", "npm", "Postman"],
    platforms: ["VS Code", "GitHub", "Vercel"],
  };

  const experience = [
    {
      title: "Frontend Developer",
      company: "Realiti.io",
      period: "Oct 2023 – Present",
      achievements: [
        "Improved page load speed by 25% and reduced bundle size through optimized React/Next.js components",
        "Built reusable UI components using Tailwind CSS, increasing team development speed by 30%",
        "Integrated REST APIs with enhanced error handling, lowering UI bug frequency by 40%",
        "Implemented SSR/SSG techniques improving SEO and First Contentful Paint performance",
        "Reduced LCP by 18% using component-level optimization",
      ],
    },
    {
      title: "Frontend Developer Intern",
      company: "Cornerstonh Solutions",
      period: "Apr 2023 – Jun 2023",
      achievements: [
        "Integrated API endpoints with optimized rendering improving performance and stability",
        "Migrated legacy code to modern React architecture reducing technical debt",
        "Improved accessibility and fixed UI issues across multiple modules",
      ],
    },
  ];

  const projects = [
    {
      name: "Real Estate Platform",
      tech: "Next.js, Tailwind, REST APIs",
      description:
        "Developed dynamic SSR/SSG pages, reusable UI components, and optimized Lighthouse performance.",
    },
    {
      name: "Chat Application UI",
      tech: "React, Context API",
      description:
        "Designed responsive chat interface with real-time message updates and global state logic.",
    },
    {
      name: "E-commerce Frontend",
      tech: "React, Redux Toolkit",
      description:
        "Built product listing, filters, cart system, and responsive UI with optimized component architecture.",
    },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div
          className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-black"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        />
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        >
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl" />
          <div className="absolute top-40 right-10 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl" />
        </div>
      </div>

      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-black/80 backdrop-blur-md shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
            SURIYAPRAKASH
          </h1>

          <div className="hidden md:flex gap-8">
            {["home", "about", "experience", "projects", "contact"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize hover:text-purple-400 transition-all duration-300 relative group ${
                    activeSection === item ? "text-purple-400" : ""
                  }`}
                >
                  {item}
                  <span
                    className={`absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transform origin-left transition-transform duration-300 ${
                      activeSection === item
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </button>
              )
            )}
          </div>

          <button
            className="md:hidden z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-md border-t border-gray-800">
            <div className="flex flex-col gap-4 px-6 py-6">
              {["home", "about", "experience", "projects", "contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="capitalize text-left hover:text-purple-400 transition-colors py-2"
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-6 pt-20"
      >
        <div
          className="absolute inset-0 z-0"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
          <div
            className="absolute top-1/3 right-1/4 w-1 h-1 bg-pink-400 rounded-full animate-pulse"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <div
          className="text-center max-w-4xl mx-auto relative z-10"
          style={{ transform: `translateY(${scrollY * -0.2}px)` }}
        >
          <div className="mb-6 opacity-0 animate-fade-in">
            <span className="text-purple-400 text-lg tracking-widest">
              HELLO, I'M
            </span>
          </div>
          <h1
            className="text-6xl md:text-8xl font-bold mb-6 opacity-0 animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
              SURIYAPRAKASH
            </span>
          </h1>
          <p
            className="text-2xl md:text-3xl text-gray-300 mb-8 opacity-0 animate-slide-up"
            style={{ animationDelay: "0.4s" }}
          >
            Frontend Developer
          </p>
          <p
            className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto opacity-0 animate-fade-in leading-relaxed"
            style={{ animationDelay: "0.6s" }}
          >
            Crafting scalable, high-performance web applications with React,
            Next.js, and modern technologies. Passionate about pixel-perfect,
            user-focused interfaces.
          </p>

          <div
            className="flex flex-wrap justify-center gap-4 mb-16 opacity-0 animate-slide-up"
            style={{ animationDelay: "0.8s" }}
          >
            <a
              href="mailto:msprakash237@gmail.com"
              className="group flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-8 py-4 rounded-full transition-all hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50"
            >
              <Mail size={20} />
              <span>Get In Touch</span>
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="https://github.com/suriyaprakashmurugan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gray-800/50 backdrop-blur-sm hover:bg-gray-700/50 px-8 py-4 rounded-full transition-all hover:scale-105 border border-gray-700 hover:border-purple-500"
            >
              <Github size={20} />
              <span>View Work</span>
            </a>
          </div>

          <button
            onClick={() => scrollToSection("about")}
            className="animate-bounce-slow"
          >
            <ChevronDown size={40} className="text-purple-400" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative min-h-screen py-32 px-6">
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-md p-8 rounded-3xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-3">
                <div className="p-2 bg-purple-600/20 rounded-lg">
                  <Code className="text-purple-400" size={28} />
                </div>
                Summary
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Frontend Developer with 2+ years of experience building
                scalable, high-performance applications using React, Next.js,
                and Tailwind CSS. Strong in UI optimization, component
                architecture, SSR/SSG, API integrations, and improving web
                performance.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-md p-8 rounded-3xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-3">
                <div className="p-2 bg-purple-600/20 rounded-lg">
                  <MapPin className="text-purple-400" size={28} />
                </div>
                Contact Info
              </h3>
              <div className="space-y-3 text-gray-300">
                <p className="flex items-center gap-3 hover:text-purple-400 transition-colors">
                  <Phone size={18} className="text-purple-400" />
                  +91 6379035018
                </p>
                <p className="flex items-center gap-3 hover:text-purple-400 transition-colors">
                  <Mail size={18} className="text-purple-400" />
                  msprakash237@gmail.com
                </p>
                <p className="flex items-center gap-3 hover:text-purple-400 transition-colors">
                  <MapPin size={18} className="text-purple-400" />
                  Coimbatore, India
                </p>
                <p className="text-gray-400 mt-4">
                  <strong className="text-purple-400">Languages:</strong>{" "}
                  English, Tamil
                </p>
              </div>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="mt-20">
            <h3 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Technical Skills
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Object.entries(skills).map(([category, items], index) => (
                <div
                  key={category}
                  className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-md p-6 rounded-2xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
                >
                  <h4 className="text-lg font-semibold mb-4 text-purple-400 capitalize">
                    {category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="bg-gray-700/50 hover:bg-purple-600/30 px-3 py-1.5 rounded-full text-sm transition-all duration-300 hover:scale-110 cursor-default border border-gray-600/50 hover:border-purple-500/50"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* <Banner /> */}
      </section>

      {/* Experience Section */}
      <section id="experience" className="relative min-h-screen py-32 px-6">
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Work Experience
            </span>
          </h2>

          <div className="space-y-12">
            {experience.map((job, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-md p-8 md:p-10 rounded-3xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20"
              >
                <div className="flex items-start gap-6 mb-6">
                  <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-4 rounded-xl shadow-lg">
                    <Briefcase size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-semibold mb-2">{job.title}</h3>
                    <p className="text-purple-400 text-xl font-medium">
                      {job.company}
                    </p>
                    <p className="text-gray-400 mt-1">{job.period}</p>
                  </div>
                </div>
                <ul className="space-y-4 ml-20">
                  {job.achievements.map((achievement, i) => (
                    <li
                      key={i}
                      className="text-gray-300 flex gap-4 hover:text-white transition-colors group"
                    >
                      <span className="text-purple-400 mt-1 group-hover:scale-125 transition-transform">
                        ▹
                      </span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative min-h-screen py-32 px-6">
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-md p-8 rounded-3xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-purple-600/20 rounded-lg group-hover:bg-purple-600/40 transition-colors">
                    <Folder size={28} className="text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-purple-400 transition-colors">
                    {project.name}
                  </h3>
                </div>
                <p className="text-sm text-purple-400 mb-4 font-medium">
                  {project.tech}
                </p>
                <p className="text-gray-300 leading-relaxed">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative min-h-screen py-32 px-6">
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Let's Connect
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-md p-10 rounded-3xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-purple-600/20 rounded-xl">
                  <GraduationCap size={36} className="text-purple-400" />
                </div>
                <h3 className="text-3xl font-semibold">Education</h3>
              </div>
              <div className="space-y-6">
                <div className="group">
                  <h4 className="text-lg font-semibold text-purple-400 group-hover:text-pink-400 transition-colors">
                    Bachelor of Electrical & Electronics Engineering
                  </h4>
                  <p className="text-gray-300 mt-1">
                    Builders Engineering College
                  </p>
                  <p className="text-gray-400">2017 – 2020</p>
                </div>
                <div className="group">
                  <h4 className="text-lg font-semibold text-purple-400 group-hover:text-pink-400 transition-colors">
                    Diploma in Electrical & Electronics Engineering
                  </h4>
                  <p className="text-gray-300 mt-1">
                    Bhavani Polytechnic College
                  </p>
                  <p className="text-gray-400">2014 – 2016</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-md p-10 rounded-3xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
              <h3 className="text-3xl font-semibold mb-6">Get In Touch</h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or
                opportunities to be part of your vision.
              </p>
              <div className="space-y-4">
                <a
                  href="mailto:msprakash237@gmail.com"
                  className="flex items-center gap-3 text-purple-400 hover:text-pink-400 transition-all group"
                >
                  <Mail
                    size={22}
                    className="group-hover:scale-110 transition-transform"
                  />
                  <span>msprakash237@gmail.com</span>
                </a>
                <a
                  href="tel:+916379035018"
                  className="flex items-center gap-3 text-purple-400 hover:text-pink-400 transition-all group"
                >
                  <Phone
                    size={22}
                    className="group-hover:scale-110 transition-transform"
                  />
                  <span>+91 6379035018</span>
                </a>
                <a
                  href="https://github.com/suriyaprakashmurugan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-purple-400 hover:text-pink-400 transition-all group"
                >
                  <Github
                    size={22}
                    className="group-hover:scale-110 transition-transform"
                  />
                  <span>github.com/suriyaprakashmurugan</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/suriyaprakash-m"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-purple-400 hover:text-pink-400 transition-all group"
                >
                  <Linkedin
                    size={22}
                    className="group-hover:scale-110 transition-transform"
                  />
                  <span>linkedin.com/in/suriyaprakash-m</span>
                </a>
              </div>
            </div>
          </div>

          <div className="text-center text-gray-400 pt-12 border-t border-gray-800">
            <p className="text-lg">
              © 2024 Suriyaprakash. Crafted with React & Tailwind CSS
            </p>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(10px);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        .animate-slide-up {
          animation: slide-up 1s ease-out forwards;
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
