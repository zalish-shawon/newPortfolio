import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Wrench } from 'lucide-react';
const skillCategories = [
{
  title: 'Frontend',
  icon: <Code2 size={20} className="text-[#4a8cf6]" />,
  color: 'bg-[#4a8cf6]/10 border-[#4a8cf6]/20',
  skills: [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'HTML5',
  'CSS3',
  'Tailwind CSS',
  'Framer Motion']

},
{
  title: 'Backend',
  icon: <Server size={20} className="text-[#22c55e]" />,
  color: 'bg-[#22c55e]/10 border-[#22c55e]/20',
  skills: [
  'Node.js',
  'Express',
  'Python',
  'Django',
  'PostgreSQL',
  'MongoDB',
  'REST APIs',
  'GraphQL']

},
{
  title: 'Tools & DevOps',
  icon: <Wrench size={20} className="text-[#a855f7]" />,
  color: 'bg-[#a855f7]/10 border-[#a855f7]/20',
  skills: [
  'Git',
  'Docker',
  'AWS',
  'Figma',
  'VS Code',
  'Linux',
  'CI/CD',
  'Jest']

}];

export function SkillsSection() {
  return (
    <section
      id="skills"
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
          <Code2 size={14} />
          <span>Skills</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text)]">
          Technical Expertise
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {skillCategories.map((category, index) =>
        <motion.div
          key={category.title}
          initial={{
            opacity: 0,
            y: 30
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true,
            margin: '-100px'
          }}
          transition={{
            duration: 0.5,
            delay: index * 0.15
          }}
          className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors duration-300 flex flex-col h-full">
          
            <div className="flex items-center gap-3 mb-6">
              <div className={`p-2.5 rounded-xl border ${category.color}`}>
                {category.icon}
              </div>
              <h3 className="text-lg font-bold text-[var(--text)]">
                {category.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2 mt-auto">
              {category.skills.map((skill) =>
            <span
              key={skill}
              className="text-sm font-medium text-[var(--text-secondary)] bg-[var(--bg-tag)] border border-[var(--border)] px-3 py-1.5 rounded-lg transition-colors cursor-default">
              
                  {skill}
                </span>
            )}
            </div>
          </motion.div>
        )}
      </div>
    </section>);

}