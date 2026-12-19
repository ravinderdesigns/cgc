"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ModalContext } from "@/components/ModalContext";
import { ApplicationModal, type ModalMode } from "@/components/ApplicationModal";

export function PageShell({ children }: { children: React.ReactNode }) {
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [defaultProgram, setDefaultProgram] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let booted = false;
    let cleanup: (() => void) | undefined;

    const boot = () => {
      if (booted || cancelled) return;
      booted = true;
      window.removeEventListener("scroll", boot);
      window.removeEventListener("pointerdown", boot);
      import("@/lib/animations")
        .then(({ initScrollChoreography }) => initScrollChoreography(rootRef.current))
        .then((fn) => {
          if (cancelled) fn();
          else cleanup = fn;
        })
        .catch(() => {});
    };

    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const scheduleIdle = () => {
      if (w.requestIdleCallback) {
        idleId = w.requestIdleCallback(boot, { timeout: 2800 });
      } else {
        timerId = setTimeout(boot, 1600);
      }
    };

    window.addEventListener("scroll", boot, { passive: true, once: true });
    window.addEventListener("pointerdown", boot, { passive: true, once: true });
    if (document.readyState === "complete") {
      scheduleIdle();
    } else {
      window.addEventListener("load", scheduleIdle, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", boot);
      window.removeEventListener("pointerdown", boot);
      window.removeEventListener("load", scheduleIdle);
      if (idleId !== undefined && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      if (timerId !== undefined) clearTimeout(timerId);
      cleanup?.();
    };
  }, []);

  const openModal = useCallback((mode: Exclude<ModalMode, null>, program?: string) => {
    if (program) setDefaultProgram(program);
    setModalMode(mode);
  }, []);

  return (
    <ModalContext.Provider value={{ openModal }}>
      <div ref={rootRef} className="min-h-screen bg-[#F7F6F2] text-[#111C29]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#F8CD42] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#111C29]"
        >
          Skip to main content
        </a>

        {children}

        {modalMode && (
          <ApplicationModal
            mode={modalMode}
            onClose={() => setModalMode(null)}
            defaultProgram={defaultProgram}
          />
        )}
      </div>
    </ModalContext.Provider>
  );
}
