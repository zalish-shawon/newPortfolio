import React, { useEffect, useState } from 'react';
import {
  MoonIcon,
  SunIcon,
  GlobeIcon,
  PhoneIcon,
  ChevronRightIcon,
  Code2Icon,
  CpuIcon,
  LayersIcon,
  AwardIcon,
  CalendarIcon,
  MessageCircleIcon } from
'lucide-react';
import { motion } from 'framer-motion';
import { ParticleBackground } from './components/ParticleBackground';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ThemeProvider, useTheme } from './components/ThemeContext';
function AnimatedCounter({
  target,
  suffix = '+'



}: {target: number;suffix?: string;}) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return (
    <span>
      {count}
      {suffix}
    </span>);

}
function PortfolioContent() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] relative overflow-hidden font-sans selection:bg-[#7c6aef]/30 transition-colors duration-300">
      <ParticleBackground />

      {/* Navigation */}
      <motion.nav
        initial={{
          y: -40,
          opacity: 0
        }}
        animate={{
          y: 0,
          opacity: 1
        }}
        transition={{
          duration: 0.6,
          ease: 'easeOut'
        }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 sm:gap-6 px-4 sm:px-6 py-3 bg-[var(--nav-bg)] backdrop-blur-xl border border-[var(--border)] rounded-full text-sm text-[var(--nav-text)] shadow-2xl transition-colors duration-300">
        
        <div className="hidden md:flex items-center gap-6">
          <a
            href="#projects"
            className="hover:text-[var(--text)] transition-colors duration-200">
            
            Projects
          </a>
          <a
            href="#skills"
            className="hover:text-[var(--text)] transition-colors duration-200">
            
            Skills
          </a>
          <a
            href="#experience"
            className="hover:text-[var(--text)] transition-colors duration-200">
            
            Experience
          </a>
          <a
            href="#education"
            className="hover:text-[var(--text)] transition-colors duration-200">
            
            Education
          </a>
          <a
            href="#about"
            className="hover:text-[var(--text)] transition-colors duration-200">
            
            About
          </a>
          <a
            href="#contact"
            className="hover:text-[var(--text)] transition-colors duration-200">
            
            Contact
          </a>
        </div>
        <div className="flex md:hidden items-center gap-4">
          <a
            href="#projects"
            className="hover:text-[var(--text)] transition-colors duration-200">
            
            Projects
          </a>
          <a
            href="#skills"
            className="hover:text-[var(--text)] transition-colors duration-200">
            
            Skills
          </a>
          <a
            href="#about"
            className="hover:text-[var(--text)] transition-colors duration-200">
            
            About
          </a>
        </div>
        <div className="w-px h-4 bg-[var(--border)]"></div>
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={toggleTheme}
            className="hover:text-[var(--text)] transition-colors duration-200">
            
            {theme === 'dark' ? <MoonIcon size={16} /> : <SunIcon size={16} />}
          </button>
          <button className="flex items-center gap-1.5 hover:text-[var(--text)] transition-colors duration-200">
            <GlobeIcon size={16} /> <span className="hidden sm:inline">EN</span>
          </button>
          <button className="bg-[#25D366] p-2 rounded-full text-white hover:bg-[#20bd5a] transition-colors duration-200">
            <PhoneIcon size={14} />
          </button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <main className="relative pt-36 sm:pt-40 pb-16 sm:pb-20 px-6 sm:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[85vh]">
        {/* Left Column */}
        <div className="space-y-7 z-10">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.2
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-elevated)] border border-emerald-500/20 text-xs font-medium text-emerald-500">
            
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            Available for Freelance
          </motion.div>

          <motion.h1
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.7,
              delay: 0.35
            }}
            className="text-[2.75rem] sm:text-5xl lg:text-[4.25rem] xl:text-7xl font-extrabold leading-[1.08] tracking-tight text-[var(--text)]">
            
            Crafting
            <br />
            Exceptional <span className="text-[#7c6aef]">Web</span>
            <br />
            Experiences
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.5
            }}
            className="text-[var(--text-secondary)] text-base sm:text-lg max-w-md leading-relaxed">
            
            A Full Stack Developer passionate about turning ideas into realistic
            and practical applications.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.65
            }}
            className="flex items-center gap-4 pt-2">
            
            <button className="group flex items-center gap-2 bg-[#7c6aef] hover:bg-[#6b58e0] text-white px-7 py-3.5 rounded-full font-semibold transition-all duration-200 shadow-lg shadow-[#7c6aef]/20 hover:shadow-[#7c6aef]/30">
              View Projects
              <ChevronRightIcon
                size={18}
                className="group-hover:translate-x-0.5 transition-transform duration-200" />
              
            </button>
            <button className="px-7 py-3.5 rounded-full font-semibold bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] border border-[var(--border)] hover:border-[var(--border-hover)] text-[var(--text)] transition-all duration-200">
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* Right Column */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: 0.8,
            delay: 0.3
          }}
          className="relative flex justify-center items-center z-10 mt-8 lg:mt-0">
          
          {/* Glow Effect */}
          <div className="absolute w-[350px] h-[350px] md:w-[450px] md:h-[450px] bg-[#7c6aef]/8 blur-[120px] rounded-full"></div>
          <div className="absolute w-[250px] h-[250px] md:w-[300px] md:h-[300px] bg-emerald-500/5 blur-[80px] rounded-full translate-x-10 translate-y-10"></div>

          {/* Image Container */}
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-[400px] md:h-[400px] rounded-full overflow-hidden animate-pulse-ring">
            <div className="absolute inset-0 rounded-full border-2 border-emerald-500/20"></div>
            <div className="absolute inset-[3px] rounded-full overflow-hidden bg-[var(--bg-elevated)]">
              <img
                src="https://www.abdallaahmed.icu/_next/image?url=%2Fimages%2Fprofile.png&w=640&q=75"
                alt="Abdalla Ahmed - Full Stack Developer"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }} />
              
            </div>
          </div>

          {/* Floating Icon 1 - Code */}
          <motion.div
            animate={{
              y: [0, -12, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute top-4 right-2 sm:top-6 sm:right-6 md:right-10 bg-[var(--bg-elevated)]/90 backdrop-blur-sm border border-[var(--border)] p-3.5 rounded-2xl shadow-xl">
            
            <Code2Icon className="text-[#7c6aef]" size={22} />
          </motion.div>

          {/* Floating Icon 2 - CPU */}
          <motion.div
            animate={{
              y: [0, 10, 0]
            }}
            transition={{
              duration: 3.5,
              delay: 0.5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute bottom-12 -left-2 sm:left-2 md:left-6 bg-[var(--bg-elevated)]/90 backdrop-blur-sm border border-[var(--border)] p-3.5 rounded-2xl shadow-xl">
            
            <CpuIcon className="text-emerald-500" size={22} />
          </motion.div>
        </motion.div>
      </main>

      {/* Stats Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 pb-24 sm:pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <motion.div
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.8
            }}
            className="flex items-center gap-5 p-5 sm:p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors duration-300">
            
            <div className="p-3.5 rounded-xl bg-[#4a8cf6]/10 text-[#4a8cf6] flex-shrink-0">
              <LayersIcon size={24} />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[var(--text)]">
                <AnimatedCounter target={85} />
              </div>
              <div className="text-sm text-[var(--text-muted)] font-medium">
                Projects
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.95
            }}
            className="flex items-center gap-5 p-5 sm:p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors duration-300">
            
            <div className="p-3.5 rounded-xl bg-[#22c55e]/10 text-[#22c55e] flex-shrink-0">
              <AwardIcon size={24} />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[var(--text)]">
                <AnimatedCounter target={15} />
              </div>
              <div className="text-sm text-[var(--text-muted)] font-medium">
                Certificates
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 1.1
            }}
            className="flex items-center gap-5 p-5 sm:p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors duration-300">
            
            <div className="p-3.5 rounded-xl bg-[#a855f7]/10 text-[#a855f7] flex-shrink-0">
              <CalendarIcon size={24} />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[var(--text)]">
                <AnimatedCounter target={5} />
              </div>
              <div className="text-sm text-[var(--text-muted)] font-medium">
                Years Experience
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <AboutSection />
      <EducationSection />
      <ContactSection />
      <Footer />

      {/* Floating Chat Button */}
      <motion.button
        initial={{
          scale: 0
        }}
        animate={{
          scale: 1
        }}
        transition={{
          duration: 0.4,
          delay: 1.2,
          type: 'spring'
        }}
        whileHover={{
          scale: 1.1
        }}
        whileTap={{
          scale: 0.95
        }}
        className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 p-4 bg-[#7c6aef] hover:bg-[#6b58e0] text-white rounded-full shadow-lg shadow-[#7c6aef]/30 z-50 transition-colors duration-200">
        
        <MessageCircleIcon size={24} />
      </motion.button>
    </div>);

}
export function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>);

}