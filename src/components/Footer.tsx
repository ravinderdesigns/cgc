"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { CGC_CONTACT, FOOTER_COLUMNS, SOCIAL_LINKS } from "@/data/cgcData";
import { useApplicationModal } from "@/components/ModalContext";

export function Footer() {
  const { openModal: onOpenModal } = useApplicationModal();
  const [language, setLanguage] = useState("English");
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 260);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="bg-[#0B1420] pb-24 pt-14 text-white sm:pb-14 sm:pt-16 lg:pt-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 border-b border-white/12 pb-12 lg:grid-cols-12">
            {/* Brand & Verified Contact Column */}
            <div className="lg:col-span-4 lg:border-r lg:border-white/10 lg:pr-8">
              <Image
                src="/assets/cgc/cgclogo_white.png"
                alt="Chandigarh Group of Colleges, Landran NAAC A+ White Logo"
                width={230}
                height={62}
                className="h-14 w-auto object-contain"
              />

              <div className="mt-6 space-y-3 text-sm text-white/80">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F8CD42]" />
                  <span>{CGC_CONTACT.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#F8CD42]" />
                  <span>
                    Toll Free:{" "}
                    <a
                      href={CGC_CONTACT.tollFreeTel}
                      className="font-semibold text-white hover:text-[#F8CD42]"
                    >
                      {CGC_CONTACT.tollFree}
                    </a>
                  </span>
                </p>
                <div className="pl-6 text-xs text-white/75 space-y-1">
                  <p className="font-semibold text-white/90">Admission Help Numbers:</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {CGC_CONTACT.helplines.map((h) => (
                      <a key={h.label} href={h.href} className="hover:text-[#F8CD42]">
                        {h.label}
                      </a>
                    ))}
                  </div>
                </div>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#F8CD42]" />
                  <a
                    href={`mailto:${CGC_CONTACT.emails.general}`}
                    className="hover:text-[#F8CD42]"
                  >
                    {CGC_CONTACT.emails.general}
                  </a>
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-[#F8CD42] hover:text-[#F8CD42]"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Programs */}
            <div className="sm:col-span-6 lg:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F8CD42]">
                Programs
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {FOOTER_COLUMNS.programs.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Useful Links & Statutory Compliance */}
            <div className="sm:col-span-6 lg:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F8CD42]">
                Useful Links &amp; Disclosures
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {FOOTER_COLUMNS.usefulLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links & Language Selector */}
            <div className="sm:col-span-6 lg:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F8CD42]">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {FOOTER_COLUMNS.quickLinks.map((link) => (
                  <li key={link.label}>
                    {link.href === "#brochure" ? (
                      <button
                        type="button"
                        onClick={() => onOpenModal("brochure")}
                        className="transition-colors hover:text-white"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <label
                  htmlFor="footer-language"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/70"
                >
                  <Globe className="h-3.5 w-3.5 text-[#F8CD42]" />
                  Select Language
                </label>
                <select
                  id="footer-language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="mt-2 min-h-11 w-full max-w-[200px] border border-white/20 bg-[#111C29] px-3 py-2 text-sm text-white"
                >
                  <option value="English">English</option>
                  <option value="Hindi">हिन्दी (Hindi)</option>
                  <option value="Punjabi">ਪੰਜਾਬੀ (Punjabi)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/65 sm:flex-row sm:items-center">
            <p>{CGC_CONTACT.copyright}</p>
            <a
              href={CGC_CONTACT.portalUrls.applyPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#F8CD42] hover:underline"
            >
              Official Admissions Portal <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Action Bar (>= 44px touch targets, mounted after scrolling past Hero CTAs to avoid aria-hidden-focus and hero overlap) */}
      {showStickyBar && (
        <div
          className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-[#111C29]/15 bg-white p-2.5 shadow-[0_-8px_24px_rgba(17,28,41,0.12)] sm:hidden"
          role="region"
          aria-label="Quick admission actions"
        >
          <a
            href={CGC_CONTACT.tollFreeTel}
            className="flex min-h-11 flex-1 items-center justify-center gap-2 border border-[#111C29]/20 bg-[#F7F6F2] text-xs font-bold text-[#111C29]"
          >
            <Phone className="h-4 w-4 text-[#0755DB]" />
            <span>Enquire</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenModal("apply")}
            className="bg-electric-gradient flex min-h-11 flex-[1.5] items-center justify-center gap-1.5 text-xs font-bold text-white"
          >
            <span>Apply Now</span>
            <ArrowUpRight className="h-4 w-4 text-[#F8CD42]" />
          </button>
        </div>
      )}
    </>
  );
}
