"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

interface FormState {
  name: string;
  email: string;
  organisation: string;
  subject: string;
  message: string;
  website: string; // Honeypot field
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM_STATE: FormState = {
  name: "",
  email: "",
  organisation: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) {
      nextErrors.subject = "Please enter a subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitStatus(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          organisation: form.organisation,
          subject: form.subject,
          message: form.message,
          website: form.website,
        }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitStatus({
          type: "error",
          message:
            data.error ||
            "Unable to send your enquiry right now. Please try again later.",
        });
        return;
      }

      setSubmitStatus({
        type: "success",
        message:
          data.message ||
          "Thank you. Your enquiry has been sent to TRACEORIZON.",
      });
      setForm(INITIAL_FORM_STATE);
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Network error while sending your enquiry. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#D8BBAA]/60 bg-[#FFF9F0] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#710D28]">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#292326] sm:text-4xl">
              Start a Conversation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#292326]/80">
              Reach out to discuss engineering collaborations, technical
              enquiries, or future opportunities with TRACEORIZON.
            </p>

            <div className="mt-8 space-y-5 rounded-lg border border-[#D8BBAA]/80 bg-[#F5EBDD]/60 p-6">
              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#710D28]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#292326]/65">
                    Email
                  </p>
                  <a
                    href="mailto:traceorizon@gmail.com"
                    className="mt-0.5 block text-sm font-medium text-[#292326] hover:text-[#710D28] transition-colors"
                  >
                    traceorizon@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#710D28]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#292326]/65">
                    Philosophy
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#292326]">
                    Engineering Beyond Boundaries.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-[#D8BBAA]/80 bg-[#F5EBDD]/40 p-6 sm:p-8"
            >
              {/* Honeypot field for basic spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#292326]"
                  >
                    Name <span className="text-[#710D28]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    disabled={isSubmitting}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    className="mt-1.5 w-full rounded-md border border-[#D8BBAA] bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#292326] placeholder:text-[#292326]/45 focus:border-[#710D28] focus:outline-none focus:ring-1 focus:ring-[#710D28] disabled:opacity-60"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1 flex items-center gap-1 text-xs text-[#710D28]"
                    >
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#292326]"
                  >
                    Email <span className="text-[#710D28]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    disabled={isSubmitting}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@organisation.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    className="mt-1.5 w-full rounded-md border border-[#D8BBAA] bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#292326] placeholder:text-[#292326]/45 focus:border-[#710D28] focus:outline-none focus:ring-1 focus:ring-[#710D28] disabled:opacity-60"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1 flex items-center gap-1 text-xs text-[#710D28]"
                    >
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-organisation"
                    className="block text-sm font-semibold text-[#292326]"
                  >
                    Organisation
                  </label>
                  <input
                    id="contact-organisation"
                    name="organisation"
                    type="text"
                    maxLength={120}
                    disabled={isSubmitting}
                    value={form.organisation}
                    onChange={handleChange}
                    placeholder="Company or institution (optional)"
                    className="mt-1.5 w-full rounded-md border border-[#D8BBAA] bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#292326] placeholder:text-[#292326]/45 focus:border-[#710D28] focus:outline-none focus:ring-1 focus:ring-[#710D28] disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-semibold text-[#292326]"
                  >
                    Subject <span className="text-[#710D28]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={150}
                    disabled={isSubmitting}
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="How can we collaborate?"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "contact-subject-error" : undefined
                    }
                    className="mt-1.5 w-full rounded-md border border-[#D8BBAA] bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#292326] placeholder:text-[#292326]/45 focus:border-[#710D28] focus:outline-none focus:ring-1 focus:ring-[#710D28] disabled:opacity-60"
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1 flex items-center gap-1 text-xs text-[#710D28]"
                    >
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#292326]"
                >
                  Message <span className="text-[#710D28]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  maxLength={3000}
                  disabled={isSubmitting}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share details about your enquiry..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className="mt-1.5 w-full rounded-md border border-[#D8BBAA] bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#292326] placeholder:text-[#292326]/45 focus:border-[#710D28] focus:outline-none focus:ring-1 focus:ring-[#710D28] disabled:opacity-60"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1 flex items-center gap-1 text-xs text-[#710D28]"
                  >
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              {submitStatus && (
                <div
                  role={submitStatus.type === "error" ? "alert" : "status"}
                  className={`mt-5 flex items-start gap-2.5 rounded-md border p-3.5 text-xs leading-relaxed ${
                    submitStatus.type === "success"
                      ? "border-[#C69A50] bg-[#FFF9F0] text-[#292326]"
                      : "border-[#710D28] bg-[#710D28]/5 text-[#710D28]"
                  }`}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#710D28]"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#710D28]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{submitStatus.message}</span>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#710D28] px-6 py-3 text-sm font-semibold text-[#FFF9F0] transition-colors hover:bg-[#57091E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#710D28] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EBDD] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      Sending Enquiry...
                    </>
                  ) : (
                    <>
                      Send Enquiry
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
