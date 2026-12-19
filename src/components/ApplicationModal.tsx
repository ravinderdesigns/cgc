"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { CGC_CONTACT, PROGRAM_CATEGORIES } from "@/data/cgcData";

export type ModalMode = "apply" | "brochure" | null;

interface ApplicationModalProps {
  mode: ModalMode;
  onClose: () => void;
  defaultProgram?: string;
}

export function ApplicationModal({
  mode,
  onClose,
  defaultProgram = "",
}: ApplicationModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState(defaultProgram || "Engineering");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (defaultProgram) setProgram(defaultProgram);
  }, [defaultProgram]);

  useEffect(() => {
    if (!mode) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    setSubmitted(false);
    setError("");
    const timer = setTimeout(() => closeBtnRef.current?.focus(), 60);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      openerRef.current?.focus?.();
    };
  }, [mode, onClose]);

  if (!mode) return null;

  const isBrochure = mode === "brochure";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || phone.replace(/\D/g, "").length < 10) {
      setError("Please enter your full name, a valid email, and a 10-digit mobile number.");
      return;
    }
    setError("");
    // Prototype safeguard: intentionally does NOT transmit personal data to live admission CRM.
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111C29]/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cgc-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl border border-[#111C29]/15 bg-[#F7F6F2] p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#111C29]/10 pb-4">
          <div>
            <span className="inline-block bg-[#F8CD42] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#111C29]">
              {isBrochure ? "Official Prospectus" : "Admissions Open 2027"}
            </span>
            <h2
              id="cgc-modal-title"
              className="mt-2 font-display text-2xl font-bold text-[#111C29] sm:text-3xl"
            >
              {isBrochure ? "Download CGC Landran Brochure" : "Start Your Application"}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#111C29]/20 bg-white text-[#111C29] transition-colors duration-200 hover:bg-[#111C29] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 border border-[#0755DB]/20 bg-white p-6">
            <div className="flex items-center gap-3 text-[#0755DB]">
              <CheckCircle2 className="h-7 w-7 shrink-0" />
              <h3 className="font-display text-xl font-bold text-[#111C29]">
                {isBrochure ? "Brochure Preview Ready" : "Demo Enquiry Recorded Locally"}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Thank you, <strong className="text-[#111C29]">{name}</strong>. Your interest in{" "}
              <strong className="text-[#111C29]">{program}</strong> has been previewed in this
              prototype without sending personal information. Proceed to the official CGC Landran
              admissions portal to submit your live application.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={CGC_CONTACT.portalUrls.applyPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 bg-[#0755DB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#043BA3]"
              >
                Open Official Portal <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="min-h-11 border border-[#111C29]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#111C29] hover:bg-[#111C29]/5"
              >
                Return to Homepage
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label htmlFor="cgc-name" className="block text-xs font-semibold uppercase tracking-wider text-[#111C29]">
                Full Name *
              </label>
              <input
                id="cgc-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter student full name"
                className="mt-1.5 min-h-11 w-full border border-[#111C29]/20 bg-white px-3.5 py-2.5 text-sm text-[#111C29] placeholder:text-[#475569]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cgc-email" className="block text-xs font-semibold uppercase tracking-wider text-[#111C29]">
                  Email Address *
                </label>
                <input
                  id="cgc-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="mt-1.5 min-h-11 w-full border border-[#111C29]/20 bg-white px-3.5 py-2.5 text-sm text-[#111C29] placeholder:text-[#475569]"
                />
              </div>
              <div>
                <label htmlFor="cgc-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#111C29]">
                  Mobile Number *
                </label>
                <input
                  id="cgc-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-1.5 min-h-11 w-full border border-[#111C29]/20 bg-white px-3.5 py-2.5 text-sm text-[#111C29] placeholder:text-[#475569]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="cgc-program" className="block text-xs font-semibold uppercase tracking-wider text-[#111C29]">
                Program Discipline
              </label>
              <select
                id="cgc-program"
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="mt-1.5 min-h-11 w-full border border-[#111C29]/20 bg-white px-3.5 py-2.5 text-sm text-[#111C29]"
              >
                {PROGRAM_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.title}>
                    {cat.title}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                className="bg-electric-gradient inline-flex min-h-11 items-center gap-2 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
              >
                {isBrochure ? "Preview Brochure Request" : "Continue Demo Enquiry"}
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                <a
                  href={CGC_CONTACT.portalUrls.applyPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#0755DB] underline underline-offset-4 hover:text-[#111C29]"
                >
                  Official Apply Portal <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={CGC_CONTACT.portalUrls.applicantLogin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111C29] underline underline-offset-4 hover:text-[#0755DB]"
                >
                  Existing Applicant Login
                </a>
              </div>
            </div>
          </form>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#111C29]/10 pt-4 text-xs text-[#475569]">
          <span className="inline-flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 text-[#0755DB]" />
            Toll-Free Helpline:{" "}
            <a href={CGC_CONTACT.tollFreeTel} className="font-semibold text-[#111C29]">
              {CGC_CONTACT.tollFree}
            </a>
          </span>
          <span>admissions@cgc.edu.in</span>
        </div>
      </div>
    </div>
  );
}
