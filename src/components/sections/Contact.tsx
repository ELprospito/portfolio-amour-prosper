"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle, Copy, XCircle, Github, Linkedin, X } from "lucide-react";
import { useI18n } from "@/i18n/I18nContext";
import { MagneticButton } from "@/components/common/MagneticButton";
import { SectionHeader } from "@/components/common/SectionHeader";
import { site } from "@/config/site";
import { configuredSocials } from "@/config/site";

export function Contact() {
  const { dict } = useI18n();
  const t = dict;
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<{
    name: string;
    email: string;
    subject: string;
    message: string;
  }>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  }>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = t.contact.form.validation.nameRequired;
    if (!form.email.trim()) newErrors.email = t.contact.form.validation.emailRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = t.contact.form.validation.emailInvalid;
    if (!form.subject.trim()) newErrors.subject = t.contact.form.validation.subjectRequired;
    if (!form.message.trim() || form.message.trim().length < 20)
      newErrors.message = t.contact.form.validation.messageMin;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || sending) return;

    setSending(true);
    setSendError("");
    setSubmitted(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) throw new Error(result.error || "Échec de l'envoi.");

      setSubmitted(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 6000);
    } catch (error) {
      setSendError(error instanceof Error ? error.message : "Erreur lors de l'envoi.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative pb-24 lg:pb-32 scroll-mt-24">
      <SectionHeader id="contact" index="06" />
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="mb-8">
          <h3 className="text-2xl font-display font-semibold text-pearl mb-2">
            {t.contact.title}
          </h3>
          <p className="text-mist text-sm">{t.contact.subtitle}</p>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="mt-8 glass w-full max-w-xl mx-auto rounded-2xl p-5 sm:p-8 border border-white/10 space-y-7">
          {errors.name && <p className="text-red-dim text-xs">{errors.name}</p>}
          {errors.email && <p className="text-red-dim text-xs">{errors.email}</p>}
          {errors.subject && <p className="text-red-dim text-xs">{errors.subject}</p>}
          {errors.message && <p className="text-red-dim text-xs">{errors.message}</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm text-mist mb-2">
                {t.contact.form.name}
              </label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={t.contact.form.name}
                required
                className="block w-full min-w-0 rounded-lg border border-white/10 bg-carbon/60 px-4 py-3 text-pearl placeholder:text-dim focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-mist mb-2">
                {t.contact.form.email}
              </label>
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="votre@email.com"
                type="email"
                required
                className="block w-full min-w-0 rounded-lg border border-white/10 bg-carbon/60 px-4 py-3 text-pearl placeholder:text-dim focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-mist mb-2">
              {t.contact.form.subject}
            </label>
            <input
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder={t.contact.form.subject}
              required
              className="block w-full min-w-0 rounded-lg border border-white/10 bg-carbon/60 px-4 py-3 text-pearl placeholder:text-dim focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm text-mist mb-2">
              {t.contact.form.message}
            </label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder={t.contact.form.message}
              rows={4}
              required
              className="block w-full min-w-0 rounded-lg border border-white/10 bg-carbon/60 px-4 py-3 text-pearl placeholder:text-dim focus:outline-none focus:border-[#D4AF37] transition-colors resize-y min-h-36"
            />
          </div>

          {sendError && <p role="alert" className="text-red-dim text-sm">{sendError}</p>}
          <MagneticButton type="submit" className="w-full py-4 text-base font-semibold !bg-[#D4AF37] !text-[#080808] border border-[#D4AF37] shadow-[0_0_22px_rgba(212,175,55,0.22)] hover:!bg-[#E7C65A] hover:shadow-[0_0_30px_rgba(212,175,55,0.38)] transition-all duration-300 disabled:opacity-60">
            {sending ? "Envoi en cours..." : t.contact.form.send}
          </MagneticButton>
        </form>

        {/* Confirmation */}
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 rounded-2xl p-6 border border-violet-soft/30 bg-violet-soft/5 text-center"
          >
            <CheckCircle className="w-10 h-10 mx-auto text-violet-soft mb-3" strokeWidth={2} />
            <p className="text-pearl">{t.contact.form.success}</p>
          </motion.div>
        )}

        {/* Bouton WhatsApp - pas de téléphone en clair */}
        <div className="mt-8">
          <a
            href="https://wa.me/22872220532"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 rounded-lg border border-gold/50 bg-gold text-void text-base font-medium flex items-center justify-center gap-2 hover:bg-gold-soft hover:shadow-[0_0_20px_rgba(214,179,106,0.4)] transition-all"
            aria-label="Discuter sur WhatsApp"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17 2H7c-3.31 0-6 2.69-6 6v10c0 3.31 2.69 6 6 6s6-2.69 6-6V8c0-3.31-2.69-6-6-6zm16.06 4.61L13.1 3l-1.18 1.18L6 16l5.9 5.9L17 21.06l4.05-4.05zM12 4.17L15.12 7.3L12 10.45l-3.12 3.11L5.06 5.06L8.94 8.94L12 4.17z" />
            </svg>
            Me contacter sur WhatsApp
          </a>
        </div>

        {/* Adresse email */}
        <div className="mt-6">
          <a
            href="mailto:alagboprosper11@gmail.com"
            className="text-sm text-violet-soft hover:text-pearl transition-colors"
            aria-label="Envoyer un email"
          >
            alagboprosper11@gmail.com
          </a>
        </div>

        {/* Réseaux sociaux */}
        <div className="mt-8">
          <h4 className="text-sm font-display font-semibold uppercase tracking-wider text-dim mb-4">
            Réseaux sociaux
          </h4>
          <div className="flex gap-3">
            {configuredSocials.map((s) => {
              const Icon = {
                github: Github,
                linkedin: Linkedin,
                x: X,
              }[s.id];
              if (!Icon || !s.href) return null;
              return (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg border border-white/10 bg-carbon/80 flex items-center justify-center text-mist hover:text-violet-soft hover:border-violet-soft/60 transition-all glass"
                  aria-label={s.label}
                >
                  <Icon size={18} strokeWidth={1.6} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}



