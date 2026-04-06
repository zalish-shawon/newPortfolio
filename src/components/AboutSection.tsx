import React from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, Languages, Heart } from 'lucide-react';
export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 py-20 sm:py-28">
      
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: true,
          margin: '-100px'
        }}
        className="flex flex-col items-center mb-16">
        
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#7c6aef]/10 border border-[#7c6aef]/20 text-xs font-medium text-[#7c6aef] mb-4">
          <User size={14} />
          <span>About Me</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text)]">
          Get To Know Me
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        {/* Left Column - Bio */}
        <motion.div
          initial={{
            opacity: 0,
            x: -30
          }}
          whileInView={{
            opacity: 1,
            x: 0
          }}
          viewport={{
            once: true,
            margin: '-100px'
          }}
          transition={{
            duration: 0.6
          }}
          className="lg:col-span-3 space-y-6 text-[var(--text-secondary)] leading-relaxed text-lg">
          
          <p>
            Hello! I'm Abdalla, a passionate Full Stack Developer with a keen
            eye for creating engaging and highly functional web experiences. My
            journey in web development started back in 2018, and since then,
            I've been obsessed with turning complex problems into elegant,
            user-friendly solutions.
          </p>
          <p>
            I specialize in building robust applications using modern
            technologies like React, Next.js, and Node.js. I believe that great
            software is not just about writing clean code, but about
            understanding the user's needs and delivering a seamless experience.
          </p>
          <p>
            When I'm not coding, you can find me exploring new technologies,
            contributing to open-source projects, or enjoying a good cup of
            coffee while reading about UI/UX design trends.
          </p>

          <div className="pt-4">
            <div className="p-6 rounded-2xl bg-[#7c6aef]/5 border border-[#7c6aef]/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#7c6aef]"></div>
              <p className="text-[var(--text)] font-medium italic">
                "Building digital products that make a difference, one line of
                code at a time."
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Info Cards */}
        <motion.div
          initial={{
            opacity: 0,
            x: 30
          }}
          whileInView={{
            opacity: 1,
            x: 0
          }}
          viewport={{
            once: true,
            margin: '-100px'
          }}
          transition={{
            duration: 0.6,
            delay: 0.2
          }}
          className="lg:col-span-2 space-y-4">
          
          <div className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center gap-4 hover:border-[var(--border-hover)] transition-colors">
            <div className="p-3 rounded-xl bg-[#7c6aef]/10 text-[#7c6aef]">
              <User size={20} />
            </div>
            <div>
              <div className="text-sm text-[var(--text-muted)] mb-0.5">
                Name
              </div>
              <div className="text-[var(--text)] font-medium">
                Abdalla Ahmed
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center gap-4 hover:border-[var(--border-hover)] transition-colors">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500">
              <MapPin size={20} />
            </div>
            <div>
              <div className="text-sm text-[var(--text-muted)] mb-0.5">
                Location
              </div>
              <div className="text-[var(--text)] font-medium">
                Remote / Worldwide
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center gap-4 hover:border-[var(--border-hover)] transition-colors">
            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
              <Languages size={20} />
            </div>
            <div>
              <div className="text-sm text-[var(--text-muted)] mb-0.5">
                Languages
              </div>
              <div className="text-[var(--text)] font-medium">
                Arabic, English
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center gap-4 hover:border-[var(--border-hover)] transition-colors">
            <div className="p-3 rounded-xl bg-pink-500/10 text-pink-500">
              <Heart size={20} />
            </div>
            <div>
              <div className="text-sm text-[var(--text-muted)] mb-0.5">
                Interests
              </div>
              <div className="text-[var(--text)] font-medium">
                Web Dev, UI/UX, Open Source
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

}