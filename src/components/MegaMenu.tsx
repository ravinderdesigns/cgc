"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { MainNavItem, ModalMode } from "@/types/ui";

interface MegaMenuProps {
  item: MainNavItem;
  onClose: () => void;
  onOpenModal: (mode: Exclude<ModalMode, null>) => void;
}

export function MegaMenu({ item, onClose, onOpenModal }: MegaMenuProps) {
  const colCount = item.columns.length;
  const gridClass =
    colCount >= 3
      ? "grid-cols-3"
      : colCount === 2
      ? "grid-cols-2"
      : "grid-cols-1";

  return (
    <div
      className="absolute left-0 right-0 top-full z-40 border-b border-[#111C29]/15 bg-white shadow-[0_24px_48px_-16px_rgba(17,28,41,0.18)]"
      role="region"
      aria-label={`${item.label} submenu`}
    >
      <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-8 lg:grid-cols-12 lg:px-10">
        <div className={`grid gap-8 lg:col-span-8 ${gridClass}`}>
          {item.columns.map((col) => (
            <div key={col.heading}>
              <p className="border-b border-[#111C29]/10 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0755DB]">
                {col.heading}
              </p>
              <ul className="mt-3 space-y-1.5">
                {col.items.map((link) => {
                  if (link.action) {
                    return (
                      <li key={link.label}>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenModal(link.action!);
                          }}
                          className="group flex w-full items-center justify-between py-1 text-left text-sm font-medium text-[#111C29] transition-colors duration-150 hover:text-[#0755DB]"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                        </button>
                      </li>
                    );
                  }

                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        onClick={onClose}
                        className="group flex items-center justify-between py-1 text-sm font-medium text-[#111C29] transition-colors duration-150 hover:text-[#0755DB]"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {item.featured && (
          <div className="bg-cinematic-gradient flex flex-col justify-between p-6 text-white lg:col-span-4">
            <div>
              <span className="bg-golden-gradient inline-block px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#111C29]">
                {item.featured.eyebrow}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold leading-tight">
                {item.featured.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                {item.featured.description}
              </p>
            </div>
            <div className="mt-6">
              {item.featured.href === "#apply" ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenModal("apply");
                  }}
                  className="bg-golden-gradient inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#111C29] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {item.featured.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              ) : (
                <a
                  href={item.featured.href}
                  target={item.featured.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.featured.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  onClick={onClose}
                  className="bg-golden-gradient inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#111C29] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {item.featured.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
