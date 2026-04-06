import React from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ExternalLink, ArrowRight } from 'lucide-react';
const projects = [
{
  id: 1,
  title: 'E-Commerce Platform',
  description:
  'Full-stack shopping experience with real-time inventory, secure payments, and admin dashboard.',
  tech: ['React', 'Node.js', 'Stripe', 'PostgreSQL'],
  gradient: 'from-purple-500/20 to-blue-500/20'
},
{
  id: 2,
  title: 'Task Management App',
  description:
  'Collaborative project management tool with real-time updates, kanban boards, and team roles.',
  tech: ['Next.js', 'TypeScript', 'MongoDB', 'Socket.io'],
  gradient: 'from-emerald-500/20 to-teal-500/20'
},
{
  id: 3,
  title: 'AI Chat Dashboard',
  description:
  'Real-time AI conversation analytics platform with sentiment analysis and custom reporting.',
  tech: ['React', 'Python', 'WebSocket', 'Tailwind'],
  gradient: 'from-orange-500/20 to-red-500/20'
},
{
  id: 4,
  title: 'Portfolio Builder',
  description:
  'Drag-and-drop portfolio creator for developers with customizable themes and export options.',
  tech: ['React', 'Tailwind', 'Firebase', 'Framer Motion'],
  gradient: 'from-pink-500/20 to-purple-500/20'
}];

export function ProjectsSection() {
  return (
    <section
      id="projects"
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
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
        
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#7c6aef]/10 border border-[#7c6aef]/20 text-xs font-medium text-[#7c6aef] mb-4">
            <FolderGit2 size={14} />
            <span>Projects</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text)]">
            Featured Work
          </h2>
        </div>
        <button className="flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors group">
          View All Projects
          <ArrowRight
            size={16}
            className="group-hover:translate-x-1 transition-transform" />
          
        </button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {projects.map((project, index) =>
        <motion.div
          key={project.id}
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
            delay: index * 0.1
          }}
          className="group rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-all duration-300 overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-[var(--shadow-color)]">
          
            {/* Image Placeholder Gradient */}
            <div
            className={`h-48 w-full bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
            
              <div className="absolute inset-0 bg-[var(--bg)]/40 group-hover:bg-transparent transition-colors duration-500"></div>
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/20">
                <ExternalLink size={18} className="text-white" />
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[var(--text)] mb-3 group-hover:text-[#7c6aef] transition-colors">
                {project.title}
              </h3>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) =>
              <span
                key={tech}
                className="text-xs font-medium text-[var(--text-muted)] bg-[var(--bg-tag)] px-2.5 py-1 rounded-md border border-[var(--border)]">
                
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