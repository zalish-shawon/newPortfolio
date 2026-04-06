import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
const education = [
{
  id: 1,
  degree: 'Bachelor of Computer Science',
  institution: 'University of Technology',
  period: '2018 - 2022',
  description:
  'Graduated with honors. Specialized in Software Engineering and Web Technologies. Completed capstone project on distributed systems.'
},
{
  id: 2,
  degree: 'Full Stack Web Development Bootcamp',
  institution: 'Online Academy',
  period: '2020',
  description:
  'Intensive 6-month program focusing on modern web development stack including React, Node.js, and database management.'
}];

export function EducationSection() {
  return (
    <section
      id="education"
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
          <GraduationCap size={14} />
          <span>Education</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text)]">
          Academic Background
        </h2>
      </motion.div>

      <div className="relative border-l-2 border-[var(--border)] ml-3 sm:ml-0">
        {education.map((edu, index) =>
        <motion.div
          key={edu.id}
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
          className="mb-10 ml-8 sm:ml-12 relative">
          
            {/* Timeline Dot */}
            <div className="absolute -left-[41px] sm:-left-[57px] top-2 w-4 h-4 rounded-full bg-[var(--timeline-dot-bg)] border-2 border-[var(--text-muted)]"></div>

            <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                <div>
                  <h3 className="text-xl font-bold text-[var(--text)]">
                    {edu.degree}
                  </h3>
                  <div className="text-[var(--text-secondary)] font-medium mt-1">
                    {edu.institution}
                  </div>
                </div>
                <div className="text-sm text-[var(--text-muted)] bg-[var(--bg-tag)] border border-[var(--border)] px-3 py-1 rounded-full w-fit">
                  {edu.period}
                </div>
              </div>

              <p className="text-[var(--text-secondary)] leading-relaxed">
                {edu.description}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>);

}