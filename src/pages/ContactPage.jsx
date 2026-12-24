import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Container } from '../components/common/Container';
import { brandConfig } from '../config/brand.config';
import { useStore } from '../context/StoreContext';

export function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Message received by Kora Atelier Studio (Demo)');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-[#F5F6FA] min-h-screen py-12 sm:py-16">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono-spec text-xs uppercase tracking-widest text-[#6B35DB] mb-2">
                Get in Touch
              </p>
              <h1 className="font-display uppercase tracking-wide text-3xl sm:text-5xl text-[#101426]">
                Contact Studio
              </h1>
              <p className="text-sm sm:text-base text-[#667085] mt-3">
                Reach out for retail sizing help, showroom appointments, or B2B wholesale partnerships.
              </p>
            </div>

            <div className="space-y-4 pt-2 text-sm text-[#101426]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#6B35DB] shrink-0 mt-0.5" />
                <span>{brandConfig.contact.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#087CF0] shrink-0" />
                <span>{brandConfig.contact.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#F22A91] shrink-0" />
                <span>
                  Retail: {brandConfig.contact.email} • B2B: {brandConfig.contact.wholesaleEmail}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#6B35DB] shrink-0" />
                <span>{brandConfig.contact.hours}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white border border-[#DDD7CB] p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-display font-bold text-xl">Send a Studio Dispatch</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CB] text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CB] text-sm"
                />
              </div>
              <input
                type="text"
                required
                placeholder="Subject (Retail / B2B / Sizing) *"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CB] text-sm"
              />
              <textarea
                rows={4}
                required
                placeholder="Your message..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CB] text-sm"
              />
              <button
                type="submit"
                className="btn-brand-primary px-7 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </Container>
    </div>
  );
}
