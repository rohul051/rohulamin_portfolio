'use client';

import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { GithubIcon } from '@/app/components/icons';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'rohul051@gmail.com',
    href: 'mailto:rohul051@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '01706829254',
    href: 'tel:+8801706829254',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Mirpur 1, Dhaka, Bangladesh',
    href: 'https://maps.google.com/?q=Mirpur+1+Dhaka+Bangladesh',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'github.com/rohul051',
    href: 'https://github.com/rohul051',
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-24 px-6">
      {/* Background orb */}
      <div className="orb w-80 h-80 bg-purple-500 bottom-0 left-1/2 -translate-x-1/2" style={{ animationDelay: '2s' }} />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">Let&apos;s Talk</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In Touch</h2>
          <div className="section-line mx-auto" />
          <p className="text-slate-500 text-sm mt-4 max-w-lg mx-auto">
            Have a project in mind or want to collaborate? I&apos;m always open to new opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact info */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg mb-6">Contact Information</h3>
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 glass-card p-4 hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-400/10 flex items-center justify-center shrink-0 group-hover:bg-cyan-400/20 transition-colors">
                  <Icon size={18} className="text-cyan-400" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs">{label}</p>
                  <p className="text-slate-200 text-sm font-medium">{value}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Contact form */}
          <div className="glass-card p-6">
            <h3 className="text-white font-semibold text-lg mb-6">Send a Message</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const name = (form.elements.namedItem('name') as HTMLInputElement).value;
                const email = (form.elements.namedItem('email') as HTMLInputElement).value;
                const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;
                const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
                const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
                window.location.href = `mailto:rohul051@gmail.com?subject=${subject}&body=${body}`;
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-500 text-xs mb-1.5 block">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-cyan-400/60 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-slate-500 text-xs mb-1.5 block">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-cyan-400/60 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-slate-500 text-xs mb-1.5 block">Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Project Inquiry"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-cyan-400/60 transition-colors"
                />
              </div>
              <div>
                <label className="text-slate-500 text-xs mb-1.5 block">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-cyan-400/60 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-purple-600 hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-cyan-500/25 hover:-translate-y-0.5"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
