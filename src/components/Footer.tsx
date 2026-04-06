import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--bg)] pt-16 pb-8 mt-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Left Column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-[var(--text)]">
              Abdalla Ahmed
            </h3>
            <p className="text-[var(--text-secondary)] max-w-xs">
              A Full Stack Developer passionate about turning ideas into
              realistic and practical applications.
            </p>
          </div>

          {/* Center Column */}
          <div>
            <h4 className="text-[var(--text)] font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#projects"
                  className="text-[var(--text-secondary)] hover:text-[#7c6aef] transition-colors">
                  
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className="text-[var(--text-secondary)] hover:text-[#7c6aef] transition-colors">
                  
                  Skills
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-[var(--text-secondary)] hover:text-[#7c6aef] transition-colors">
                  
                  About
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  className="text-[var(--text-secondary)] hover:text-[#7c6aef] transition-colors">
                  
                  Experience
                </a>
              </li>
            </ul>
          </div>

          {/* Right Column */}
          <div>
            <h4 className="text-[var(--text)] font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2.5 rounded-full bg-[var(--bg-tag)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-white hover:bg-[#7c6aef] hover:border-[#7c6aef] transition-all duration-300">
                
                <Github size={20} />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-full bg-[var(--bg-tag)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-white hover:bg-[#0077b5] hover:border-[#0077b5] transition-all duration-300">
                
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-full bg-[var(--bg-tag)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-white hover:bg-[#1DA1F2] hover:border-[#1DA1F2] transition-all duration-300">
                
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-full bg-[var(--bg-tag)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-white hover:bg-emerald-500 hover:border-emerald-500 transition-all duration-300">
                
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[var(--text-muted)] text-sm">
            &copy; {new Date().getFullYear()} Abdalla Ahmed. All rights
            reserved.
          </p>
          <div className="text-[var(--text-muted)] text-sm flex gap-4">
            <a href="#" className="hover:text-[var(--text)] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[var(--text)] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>);

}