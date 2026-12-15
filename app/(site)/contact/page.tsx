"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { DATA } from "@/lib/data/resume";
import { SiteSubpageNav } from "@/components/design-engineer/SiteSubpageNav";
import { Footer } from "@/components/design-engineer/Footer";
import { Badge } from "@/components/badge";
import { SvglGitHub, SvglLinkedIn, SvglGmail } from "@/components/design-engineer/SvglIcons";
import { toast } from "@/components/toast-stack";

const inputClassName =
  "w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-3.5 py-2.5 text-base sm:text-sm text-[var(--color-fg)] placeholder:text-[var(--color-fg-secondary)] outline-none transition-colors focus:border-[var(--color-border-strong)] focus:bg-[var(--color-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]";

const labelClassName =
  "font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--color-fg-secondary)]";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [copied, setCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DATA.contact.email);
      toast.success("Email copied", { description: DATA.contact.email });
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable; the mailto link still works.
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setErrorMessage("That email format doesn’t look right. Please check it and try again.");
      return;
    }

    const subject = formData.subject.trim() || `Inquiry from ${formData.name.trim()}`;
    const body = `${formData.message.trim()}\n\n— ${formData.name.trim()} (${formData.email.trim()})`;
    window.location.href = `mailto:${DATA.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const channels = [
    {
      label: "GitHub",
      value: "janfdev",
      href: DATA.contact.social.GitHub.url,
      icon: <SvglGitHub className="size-4" />,
    },
    {
      label: "LinkedIn",
      value: "rizqinoorfauzan",
      href: DATA.contact.social.LinkedIn.url,
      icon: <SvglLinkedIn className="size-4" />,
    },
  ];

  return (
    <main className="min-h-screen pt-14 sm:pt-16 pb-10 px-5 sm:px-6 max-w-[720px] mx-auto">
      <SiteSubpageNav />

      <div className="space-y-12 sm:space-y-16">
        {/* Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--color-accent-text)]">
              Contact
            </p>
            <Badge tone="success" outline dot size="sm">
              Available for new roles &amp; projects
            </Badge>
          </div>
          <h1 className="font-serif text-[28px] sm:text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-[var(--color-fg)]">
            Get in touch
          </h1>
          <p className="max-w-xl text-[15px] leading-[1.7] text-[var(--color-fg-secondary)]">
            Have a project in mind, an engineering opening, or want to discuss
            fullstack architecture? Email me directly, connect on GitHub or
            LinkedIn, or use the form below. I usually reply within 24 business
            hours.
          </p>
        </header>

        {/* Direct channels */}
        <section aria-label="Direct channels">
          <dl className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            <div className="flex items-center justify-between gap-4 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <SvglGmail className="size-4 shrink-0" />
                <div className="min-w-0">
                  <dt className={labelClassName}>Email</dt>
                  <dd>
                    <a
                      href={`mailto:${DATA.contact.email}`}
                      className="break-all text-[14px] font-medium text-[var(--color-fg)] underline decoration-[var(--color-border-strong)] underline-offset-[3px] transition-colors hover:decoration-[var(--color-fg)]"
                    >
                      {DATA.contact.email}
                    </a>
                  </dd>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--color-border)] px-3.5 py-2 text-[12px] font-medium text-[var(--color-fg)] transition-colors hover:border-[var(--color-border-strong)] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-[var(--color-success-text)]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {channels.map((channel) => (
              <div key={channel.label} className="py-4">
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4"
                >
                  <span className="flex items-center gap-3">
                    {channel.icon}
                    <span>
                      <span className={`${labelClassName} block`}>{channel.label}</span>
                      <span className="text-[14px] font-medium text-[var(--color-fg)]">
                        {channel.value}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-[var(--color-fg-secondary)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            ))}

            <div className="grid grid-cols-2 gap-4 py-4">
              <div>
                <dt className={labelClassName}>Location</dt>
                <dd className="mt-0.5 text-[14px] font-medium text-[var(--color-fg)]">
                  {DATA.location}
                </dd>
              </div>
              <div>
                <dt className={labelClassName}>Response time</dt>
                <dd className="mt-0.5 text-[14px] font-medium text-[var(--color-fg)]">
                  Within 24 business hours
                </dd>
              </div>
            </div>
          </dl>
        </section>

        {/* Form */}
        <section aria-labelledby="contact-form-title" className="space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--color-accent-text)]">
              Message
            </p>
            <h2
              id="contact-form-title"
              className="font-serif text-2xl sm:text-3xl font-medium tracking-[-0.015em] text-[var(--color-fg)]"
            >
              Send an inquiry
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {errorMessage && (
              <p
                id="contact-form-error"
                role="alert"
                className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-[13px] font-medium text-destructive"
              >
                {errorMessage}
              </p>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="contact-name" className={labelClassName}>
                  Full name *
                </label>
                <input
                  id="contact-name"
                  aria-invalid={Boolean(errorMessage)}
                  aria-describedby={errorMessage ? "contact-form-error" : undefined}
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputClassName}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className={labelClassName}>
                  Email address *
                </label>
                <input
                  id="contact-email"
                  aria-invalid={Boolean(errorMessage)}
                  aria-describedby={errorMessage ? "contact-form-error" : undefined}
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClassName}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-subject" className={labelClassName}>
                Subject (optional)
              </label>
              <input
                id="contact-subject"
                type="text"
                placeholder="e.g. Fullstack role / project inquiry"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className={inputClassName}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-message" className={labelClassName}>
                Message *
              </label>
              <textarea
                id="contact-message"
                  aria-invalid={Boolean(errorMessage)}
                  aria-describedby={errorMessage ? "contact-form-error" : undefined}
                required
                rows={6}
                placeholder="Write your project scope, inquiry, or question here…"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`${inputClassName} resize-y leading-relaxed`}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-[12px] text-[var(--color-fg-secondary)]">
                Submitting opens your email app with the message prefilled.
              </p>
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-fg)] px-6 py-2.5 text-[13px] font-medium text-[var(--color-fg-inverse)] transition-opacity hover:opacity-90 cursor-pointer"
              >
                <span>Send message</span>
                <Send className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </form>
        </section>
      </div>

      <Footer />
    </main>
  );
}
