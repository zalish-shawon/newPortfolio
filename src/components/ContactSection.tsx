import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Twitter } from
'lucide-react';
export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  function handleChange(
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)
  {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  }
  const inputClasses =
  'w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-xl px-4 py-3 text-[var(--input-text)] placeholder-[var(--input-placeholder)] text-sm focus:outline-none focus:border-[#7c6aef]/50 focus:ring-1 focus:ring-[#7c6aef]/30 transition-colors duration-200';
  return (
    <section
      id="contact"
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
          <Mail size={14} />
          <span>Contact</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text)]">
          Get In Touch
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12">
        {/* Contact Form */}
        <motion.form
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
          onSubmit={handleSubmit}
          className="lg:col-span-3 p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] space-y-5">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm text-[var(--text-secondary)] mb-2 font-medium">
                
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
                className={inputClasses} />
              
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm text-[var(--text-secondary)] mb-2 font-medium">
                
                Your Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                className={inputClasses} />
              
            </div>
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block text-sm text-[var(--text-secondary)] mb-2 font-medium">
              
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              placeholder="Project Inquiry"
              value={formData.subject}
              onChange={handleChange}
              required
              className={inputClasses} />
            
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm text-[var(--text-secondary)] mb-2 font-medium">
              
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell me about your project..."
              value={formData.message}
              onChange={handleChange}
              required
              className={`${inputClasses} resize-none`} />
            
          </div>

          <button
            type="submit"
            className="group flex items-center justify-center gap-2 w-full bg-[#7c6aef] hover:bg-[#6b58e0] text-white px-6 py-3.5 rounded-xl font-semibold transition-all duration-200 shadow-lg shadow-[#7c6aef]/20 hover:shadow-[#7c6aef]/30">
            
            {submitted ?
            'Message Sent!' :

            <>
                Send Message
                <Send
                size={16}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              
              </>
            }
          </button>
        </motion.form>

        {/* Contact Details */}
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
          className="lg:col-span-2 space-y-5">
          
          <div className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center gap-4 hover:border-[var(--border-hover)] transition-colors">
            <div className="p-3 rounded-xl bg-[#7c6aef]/10 text-[#7c6aef] flex-shrink-0">
              <Mail size={20} />
            </div>
            <div>
              <div className="text-sm text-[var(--text-muted)] mb-0.5">
                Email
              </div>
              <div className="text-[var(--text)] font-medium text-sm">
                contact@abdallaahmed.icu
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center gap-4 hover:border-[var(--border-hover)] transition-colors">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 flex-shrink-0">
              <Phone size={20} />
            </div>
            <div>
              <div className="text-sm text-[var(--text-muted)] mb-0.5">
                Phone
              </div>
              <div className="text-[var(--text)] font-medium text-sm">
                +20 123 456 7890
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center gap-4 hover:border-[var(--border-hover)] transition-colors">
            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 flex-shrink-0">
              <MapPin size={20} />
            </div>
            <div>
              <div className="text-sm text-[var(--text-muted)] mb-0.5">
                Location
              </div>
              <div className="text-[var(--text)] font-medium text-sm">
                Remote / Worldwide
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)]">
            <div className="text-sm text-[var(--text-muted)] mb-4">
              Follow Me
            </div>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2.5 rounded-xl bg-[var(--bg-tag)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-white hover:bg-[#7c6aef] hover:border-[#7c6aef] transition-all duration-300">
                
                <Github size={18} />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-xl bg-[var(--bg-tag)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-white hover:bg-[#0077b5] hover:border-[#0077b5] transition-all duration-300">
                
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-xl bg-[var(--bg-tag)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-white hover:bg-[#1DA1F2] hover:border-[#1DA1F2] transition-all duration-300">
                
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Availability Card */}
          <div className="p-5 rounded-2xl bg-[#7c6aef]/5 border border-[#7c6aef]/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#7c6aef]"></div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-emerald-500 text-xs font-medium">
                Available Now
              </span>
            </div>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              I'm currently available for freelance work and open to new
              opportunities. Let's build something great together!
            </p>
          </div>
        </motion.div>
      </div>
    </section>);

}