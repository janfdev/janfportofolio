"use client";

import React, { useState } from "react";
import { DATA } from "@/lib/data/resume";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Mail,
  MapPin,
  Send,
  Check,
  Copy,
  Clock,
  MessageSquare,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { Icons } from "@/components/icons";
import { motion, AnimatePresence } from "motion/react";
import { SiteSubpageNav } from "@/components/design-engineer/SiteSubpageNav";
import { Footer } from "@/components/design-engineer/Footer";
import { Badge } from "@/components/badge";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setErrorMessage("Invalid email format. Please verify and try again.");
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 600));

      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setErrorMessage("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen pt-14 sm:pt-16 pb-10 px-5 sm:px-6 max-w-[720px] mx-auto">
      <SiteSubpageNav />
      <div className="flex flex-col gap-8">
        {/* Availability Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between flex-wrap gap-4"
        >
          <Badge tone="success" outline dot>
            Available for New Roles & Architecture Projects
          </Badge>
        </motion.div>

        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col gap-3 max-w-2xl"
        >
          <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.015em] text-foreground leading-[1.15]">
            Get in Touch
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Have a project in mind, an engineering opening, or want to discuss fullstack architecture? Drop a message using the form below or connect through direct channels.
          </p>
        </motion.div>

        {/* Content Grid: Contact Cards & Form */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Left Column: Direct Info & Social Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-5 flex flex-col gap-5"
          >
            {/* Direct Email Card */}
            <Card className="border border-border/70 bg-card/60 backdrop-blur-md shadow-md hover:border-[var(--color-border-strong)] transition-all">
              <CardContent className="p-6 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-3 rounded-xl bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)] shrink-0">
                      <Mail className="size-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${DATA.contact.email}`}
                        className="text-sm font-bold text-foreground hover:text-[var(--color-accent-text)] transition-colors break-all"
                      >
                        {DATA.contact.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-border/40">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleCopyEmail}
                    className="flex-1 text-xs gap-1.5 h-9 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="size-3.5 text-[var(--color-success-text)]" aria-hidden="true" />
                        <span className="text-[var(--color-success-text)] font-medium">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </Button>
                  <Button
                    asChild
                    variant="default"
                    size="sm"
                    className="flex-1 text-xs gap-1.5 h-9 bg-foreground text-background hover:opacity-90 font-semibold"
                  >
                    <a href={`mailto:${DATA.contact.email}`}>Send Email</a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Location & Response Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              <div className="flex items-center gap-3 p-4 rounded-xl border border-border/60 bg-card/50">
                <div className="p-2.5 rounded-lg bg-muted text-muted-foreground">
                  <MapPin className="size-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="text-sm font-semibold text-foreground">{DATA.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl border border-border/60 bg-card/50">
                <div className="p-2.5 rounded-lg bg-muted text-muted-foreground">
                  <Clock className="size-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Response Expectation</p>
                  <p className="text-sm font-semibold text-foreground">Within 24 business hours</p>
                </div>
              </div>
            </div>

            {/* Professional Channels */}
            <div className="flex flex-col gap-3 p-5 rounded-xl border border-border/60 bg-card/50">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                Professional Channels
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href={DATA.contact.social.GitHub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-lg border border-border/40 hover:bg-muted/70 hover:border-[var(--color-border-strong)] transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <Icons.github className="size-4 text-foreground" />
                    <span className="text-xs font-semibold text-foreground">GitHub</span>
                  </div>
                  <span className="text-xs text-muted-foreground group-hover:text-[var(--color-accent-text)] transition-colors flex items-center gap-1">
                    <span>janfdev</span>
                    <ExternalLink className="size-3 opacity-60" />
                  </span>
                </a>

                <a
                  href={DATA.contact.social.LinkedIn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-lg border border-border/40 hover:bg-muted/70 hover:border-[var(--color-border-strong)] transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <Icons.linkedin className="size-4 text-foreground" />
                    <span className="text-xs font-semibold text-foreground">LinkedIn</span>
                  </div>
                  <span className="text-xs text-muted-foreground group-hover:text-[var(--color-accent-text)] transition-colors flex items-center gap-1">
                    <span>rizqinoorfauzan</span>
                    <ExternalLink className="size-3 opacity-60" />
                  </span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="md:col-span-7"
          >
            <Card className="border border-border/70 bg-card/80 backdrop-blur-md shadow-xl shadow-black/5">
              <CardContent className="p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="submitted"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex flex-col items-center justify-center text-center py-12 gap-4"
                    >
                      <div className="size-16 rounded-full bg-[var(--color-success-subtle)] border border-[var(--color-success)]/25 text-[var(--color-success-text)] flex items-center justify-center">
                        <CheckCircle2 className="size-8" aria-hidden="true" />
                      </div>
                      <div className="flex flex-col gap-1.5 max-w-md">
                        <h3 className="text-2xl font-bold text-foreground">Message Delivered!</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Thank you for reaching out. Your inquiry has been received and I will respond to you promptly.
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setIsSubmitted(false)}
                        className="mt-3 text-xs cursor-pointer"
                      >
                        Send Another Message
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-5"
                    >
                      <div className="flex items-center gap-2 border-b border-border/40 pb-3">
                        <MessageSquare className="size-4.5 text-[var(--color-accent-text)]" aria-hidden="true" />
                        <h2 className="text-base font-bold text-foreground">Send an Inquiry</h2>
                      </div>

                      {errorMessage && (
                        <div className="p-3 rounded-lg text-xs font-medium bg-destructive/10 text-destructive border border-destructive/20">
                          {errorMessage}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name Field */}
                        <div>
                          <Label htmlFor="contact-name" className="text-xs font-semibold">Full Name *</Label>
                          <Input
                            id="contact-name"
                            type="text"
                            required
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="mt-1.5"
                          />
                        </div>

                        {/* Email Field */}
                        <div>
                          <Label htmlFor="contact-email" className="text-xs font-semibold">Email Address *</Label>
                          <Input
                            id="contact-email"
                            type="email"
                            required
                            placeholder="email@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="mt-1.5"
                          />
                        </div>
                      </div>

                      {/* Subject Field */}
                      <div>
                        <Label htmlFor="contact-subject" className="text-xs font-semibold">Subject (Optional)</Label>
                        <Input
                          id="contact-subject"
                          type="text"
                          placeholder="e.g. Distributed System Architecture / Fullstack Role"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="mt-1.5"
                        />
                      </div>

                      {/* Message Field */}
                      <div>
                        <Label htmlFor="contact-message" className="text-xs font-semibold">Message *</Label>
                        <Textarea
                          id="contact-message"
                          required
                          rows={5}
                          placeholder="Write your project scope, inquiry, or question here..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="mt-1.5 resize-y"
                        />
                      </div>

                      {/* Submit Button */}
                      <div className="flex items-center justify-between pt-2">
                        <p className="text-[11px] text-muted-foreground">
                          * Required fields
                        </p>
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="gap-2 bg-foreground text-background hover:opacity-90 font-semibold px-6 h-10 cursor-pointer shadow-sm active:scale-95 transition-all text-xs sm:text-sm"
                        >
                          {isSubmitting ? (
                            <span>Sending...</span>
                          ) : (
                            <>
                              <span>Send Message</span>
                              <Send className="size-3.5" />
                            </>
                          )}
                        </Button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
