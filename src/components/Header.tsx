"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Award,
  ChevronDown,
  CreditCard,
  FileDown,
  GraduationCap,
  Menu,
  Phone,
  Search,
  X,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";
import {
  CGC_CONTACT,
  MAIN_NAVIGATION,
  PROGRAM_CATEGORIES,
  SOCIAL_LINKS,
  UTILITY_NAV,
} from "@/data/cgcData";
import { MegaMenu } from "@/components/MegaMenu";
import { useApplicationModal } from "@/components/ModalContext";

export function Header() {
  const { openModal: onOpenModal } = useApplicationModal();
  const [compact, setCompact] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>("programs");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);
  const mobileMenuBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setCompact(window.scrollY > 44);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenuId(null);
        setSearchOpen(false);
        if (mobileOpen) {
          setMobileOpen(false);
          mobileMenuBtnRef.current?.focus();
        }
      }
    };
    const onPointerDownOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMenuId(null);
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDownOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDownOutside);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (mobileOpen) {
      setTimeout(() => mobileCloseBtnRef.current?.focus(), 50);
    }
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const activeItem = useMemo(
    () => MAIN_NAVIGATION.find((m) => m.id === activeMenuId) ?? null,
    [activeMenuId]
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results: { label: string; category: string; href: string }[] = [];
    PROGRAM_CATEGORIES.forEach((cat) => {
      if (cat.title.toLowerCase().includes(q)) {
        results.push({ label: `${cat.title} Programs`, category: "Discipline", href: cat.href });
      }
      cat.courses.forEach((course) => {
        if (course.name.toLowerCase().includes(q)) {
          results.push({ label: course.name, category: `${cat.title} • ${course.level}`, href: course.href });
        }
      });
    });
    MAIN_NAVIGATION.forEach((nav) => {
      nav.columns.forEach((col) => {
        col.items.forEach((item) => {
          if (item.label.toLowerCase().includes(q) && item.href !== "#brochure") {
            results.push({ label: item.label, category: nav.label, href: item.href });
          }
        });
      });
    });
    return results.slice(0, 8);
  }, [query]);

  const openMenu = (id: string) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveMenuId(id);
  };

  const scheduleClose = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMenuId(null);
    }, 120);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full transition-shadow duration-200"
      onMouseLeave={scheduleClose}
    >
      {/* Utility Top Bar — collapses cleanly on scroll */}
      <div
        className={`hidden border-b border-white/10 bg-[#111C29] text-white transition-all duration-200 lg:block ${
          compact ? "h-0 overflow-hidden border-none opacity-0" : "h-10 opacity-100"
        }`}
      >
        <div className="mx-auto flex h-10 max-w-[1440px] items-center justify-between px-6 text-xs lg:px-10">
          <div className="flex items-center gap-5">
            {UTILITY_NAV.map((item) => {
              const Icon =
                item.label === "Alumni Portal"
                  ? GraduationCap
                  : item.label === "Pay Fee Online"
                  ? CreditCard
                  : item.label === "Brochure"
                  ? FileDown
                  : Award;
              const isConvocation = item.label.toLowerCase().includes("convocation");

              return item.action ? (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onOpenModal(item.action!)}
                  className="inline-flex items-center gap-1.5 font-medium text-white/85 transition-colors hover:text-[#F8CD42]"
                >
                  <Icon className="h-3.5 w-3.5 text-[#F8CD42]" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={
                    isConvocation
                      ? "bg-golden-gradient inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-bold text-[#111C29] shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-105"
                      : "inline-flex items-center gap-1.5 font-medium text-white/85 transition-colors hover:text-[#F8CD42]"
                  }
                >
                  <Icon
                    className={`h-3.5 w-3.5 ${isConvocation ? "text-[#0755DB]" : "text-[#F8CD42]"}`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-5">
            <a
              href={CGC_CONTACT.tollFreeTel}
              className="inline-flex items-center gap-1.5 font-semibold text-[#F8CD42] hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Admission Helpline: {CGC_CONTACT.tollFree}</span>
            </a>
            <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`CGC Landran on ${s.label}`}
                  className="text-[11px] font-medium text-white/75 transition-colors hover:text-[#F8CD42]"
                >
                  {s.label === "X (Twitter)" ? "X" : s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div
        className={`relative border-b border-[#111C29]/10 bg-[#F7F6F2]/95 transition-all duration-200 ${
          compact ? "py-2 shadow-sm" : "py-3"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Brand Logo */}
          <a
            href="#top"
            className="flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755DB]"
            aria-label="Chandigarh Group of Colleges, Landran Home"
          >
            <Image
              src="/assets/cgc/cgclogo_blue.png"
              alt="Chandigarh Group of Colleges, Landran NAAC A+ Official Logo"
              width={210}
              height={54}
              priority
              className={`w-auto object-contain transition-all duration-200 ${
                compact ? "h-10 sm:h-11" : "h-11 sm:h-13"
              }`}
            />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
            {MAIN_NAVIGATION.map((item) => {
              const isOpen = activeMenuId === item.id;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => openMenu(item.id)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveMenuId(isOpen ? null : item.id)}
                    className={`inline-flex min-h-11 items-center gap-1 px-3 py-2 text-sm font-semibold transition-colors duration-150 ${
                      isOpen
                        ? "text-[#0755DB]"
                        : "text-[#111C29] hover:text-[#0755DB]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isOpen ? "rotate-180 text-[#0755DB]" : ""
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </nav>

          {/* Actions: Search, Apply Now, Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search programs and pages"
              aria-expanded={searchOpen}
              className="flex h-11 w-11 items-center justify-center border border-[#111C29]/15 bg-white text-[#111C29] transition-colors duration-150 hover:border-[#0755DB] hover:text-[#0755DB]"
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => onOpenModal("apply")}
              className="bg-electric-gradient hidden min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 sm:inline-flex"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="h-4 w-4 text-[#F8CD42]" />
            </button>

            <button
              ref={mobileMenuBtnRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-11 w-11 items-center justify-center border border-[#111C29]/15 bg-white text-[#111C29] xl:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Panel */}
        {activeItem && (
          <MegaMenu
            item={activeItem}
            onClose={() => setActiveMenuId(null)}
            onOpenModal={(mode) => onOpenModal(mode)}
          />
        )}

        {/* Inline Accessible Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#111C29]/10 bg-white">
            <div className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6 lg:px-10">
              <div className="flex items-center gap-3 border border-[#111C29]/20 bg-[#F7F6F2] px-4 focus-within:border-[#0755DB] focus-within:ring-2 focus-within:ring-[#0755DB]/30">
                <Search className="h-4 w-4 shrink-0 text-[#0755DB]" />
                <label htmlFor="header-search" className="sr-only">
                  Search programs, institutions, or admissions
                </label>
                <input
                  ref={searchInputRef}
                  id="header-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search B.Tech AI, MBA, B.Pharm, Scholarships, Placements..."
                  className="min-h-11 w-full bg-transparent text-sm text-[#111C29] placeholder:text-[#475569] focus:outline-none"
                />
              </div>

              {query.trim() && (
                <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {searchResults.length > 0 ? (
                    searchResults.map((res) => (
                      <a
                        key={`${res.category}-${res.label}`}
                        href={res.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setSearchOpen(false)}
                        className="flex flex-col justify-between border border-[#111C29]/10 bg-[#F7F6F2] p-3 transition-colors hover:border-[#0755DB] hover:bg-white"
                      >
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0755DB]">
                          {res.category}
                        </span>
                        <span className="mt-1 flex items-center justify-between gap-2 text-sm font-semibold text-[#111C29]">
                          <span className="line-clamp-2">{res.label}</span>
                          <ArrowUpRight className="h-4 w-4 shrink-0" />
                        </span>
                      </a>
                    ))
                  ) : (
                    <p className="col-span-full py-2 text-sm text-[#475569]">
                      No direct matches for &ldquo;{query}&rdquo;. Try{" "}
                      <a
                        href="#programs"
                        onClick={() => setSearchOpen(false)}
                        className="font-semibold text-[#0755DB] underline"
                      >
                        browsing all 8 academic categories
                      </a>
                      .
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile & Tablet Expandable Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#111C29]/70 xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
          onClick={() => setMobileOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col overflow-y-auto bg-[#F7F6F2] p-5"
          >
            <div className="flex items-center justify-between border-b border-[#111C29]/10 pb-4">
              <Image
                src="/assets/cgc/cgclogo_blue.png"
                alt="CGC Landran"
                width={170}
                height={44}
                className="h-10 w-auto object-contain"
              />
              <button
                ref={mobileCloseBtnRef}
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center border border-[#111C29]/15 bg-white text-[#111C29]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex-1 space-y-2">
              {MAIN_NAVIGATION.map((item) => {
                const expanded = expandedMobileId === item.id;
                return (
                  <div key={item.id} className="border border-[#111C29]/10 bg-white">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setExpandedMobileId(expanded ? null : item.id)}
                      className="flex min-h-12 w-full items-center justify-between px-4 py-3 text-left font-display text-base font-bold text-[#111C29]"
                    >
                      <span>{item.label}</span>
                      <ChevronRight
                        className={`h-4 w-4 transition-transform ${
                          expanded ? "rotate-90 text-[#0755DB]" : ""
                        }`}
                      />
                    </button>
                    {expanded && (
                      <div className="border-t border-[#111C29]/10 px-4 py-3 space-y-4">
                        {item.columns.map((col) => (
                          <div key={col.heading}>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0755DB]">
                              {col.heading}
                            </p>
                            <ul className="mt-2 space-y-1.5">
                              {col.items.map((link) => (
                                <li key={link.label}>
                                  {link.action ? (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setMobileOpen(false);
                                        onOpenModal(link.action!);
                                      }}
                                      className="flex min-h-11 w-full items-center justify-between py-1.5 text-left text-sm text-[#111C29]"
                                    >
                                      <span>{link.label}</span>
                                      <ArrowUpRight className="h-3.5 w-3.5 text-[#475569]" />
                                    </button>
                                  ) : (
                                    <a
                                      href={link.href}
                                      target={link.external ? "_blank" : undefined}
                                      rel={link.external ? "noopener noreferrer" : undefined}
                                      onClick={() => setMobileOpen(false)}
                                      className="flex min-h-11 items-center justify-between py-1.5 text-sm text-[#111C29]"
                                    >
                                      <span>{link.label}</span>
                                      <ArrowUpRight className="h-3.5 w-3.5 text-[#475569]" />
                                    </a>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Utility Links inside mobile drawer */}
              <div className="pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                  Quick Portals
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {UTILITY_NAV.map((u) =>
                    u.action ? (
                      <button
                        key={u.label}
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          onOpenModal(u.action!);
                        }}
                        className="min-h-11 border border-[#111C29]/15 bg-white px-3 py-2 text-left text-xs font-semibold text-[#111C29]"
                      >
                        {u.label}
                      </button>
                    ) : (
                      <a
                        key={u.label}
                        href={u.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-11 items-center border border-[#111C29]/15 bg-white px-3 py-2 text-xs font-semibold text-[#111C29]"
                      >
                        {u.label}
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-2 border-t border-[#111C29]/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal("apply");
                }}
                className="bg-electric-gradient flex min-h-12 w-full items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white"
              >
                Apply Now — Admissions 2027
                <ArrowUpRight className="h-4 w-4 text-[#F8CD42]" />
              </button>
              <a
                href={CGC_CONTACT.tollFreeTel}
                className="flex min-h-11 w-full items-center justify-center gap-2 border border-[#111C29]/20 bg-white text-sm font-semibold text-[#111C29]"
              >
                <Phone className="h-4 w-4 text-[#0755DB]" />
                Helpline: {CGC_CONTACT.tollFree}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
