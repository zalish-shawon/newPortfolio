import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
const experiences = [
{
  id: 1,
  role: 'Senior Full Stack Developer',
  company: 'TechCorp',
  period: '2023 - Present',
  description:
  'Led development of enterprise web apps, architecting scalable microservices. Improved application performance by 40% and established CI/CD pipelines.',
  tech: ['React', 'Node.js', 'AWS', 'TypeScript']
},
{
  id: 2,
  role: 'Full Stack Developer',
  company: 'Digital Agency',
  period: '2021 - 2023',
  description:
  'Built 30+ client websites and web applications. Collaborated closely with design teams to implement pixel-perfect, responsive UIs.',
  tech: ['Next.js', 'TypeScript', 'MongoDB', 'Tailwind']
},
{
  id: 3,
  role: 'Junior Developer',
  company: 'StartupXYZ',
  period: '2020 - 2021',
  description:
  'Developed RESTful APIs and interactive frontend components. Assisted in database design and optimization tasks.',
  tech: ['React', 'PostgreSQL', 'Express', 'JavaScript']
}];

export function ExperienceSection() {
  return (
    <section
      id="experience"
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
          <Briefcase size={14} />
          <span>Experience</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text)]">
          Work History
        </h2>
      </motion.div>

      <div className="relative border-l-2 border-[#7c6aef]/20 ml-3 sm:ml-0">
        {experiences.map((exp, index) =>
        <motion.div
          key={exp.id}
          initial={{
            opacity: 0,
            x: -20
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
            duration: 0.5,
            delay: index * 0.1
          }}
          className="mb-12 ml-8 sm:ml-12 relative">
          
            {/* Timeline Dot */}
            <div className="absolute -left-[41px] sm:-left-[57px] top-1.5 w-4 h-4 rounded-full bg-[var(--timeline-dot-bg)] border-2 border-[#7c6aef] shadow-[0_0_10px_rgba(124,106,239,0.5)]"></div>

            <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-[var(--text)]">
                    {exp.role}
                  </h3>
                  <div className="text-[#7c6aef] font-medium mt-1">
                    {exp.company}
                  </div>
                </div>
                <div className="text-sm text-[var(--text-muted)] bg-[var(--bg-tag)] px-3 py-1 rounded-full w-fit border border-[var(--border)]">
                  {exp.period}
                </div>
              </div>

              <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {exp.tech.map((tech) =>
              <span
                key={tech}
                className="text-xs font-medium text-[var(--text-secondary)] bg-[var(--bg-tag)] border border-[var(--border)] px-2.5 py-1 rounded-md">
                
                    {tech}
                  </span>
              )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>);

}