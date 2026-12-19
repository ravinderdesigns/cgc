"use client";

import React, { createContext, useContext } from "react";
import type { ModalMode } from "@/components/ApplicationModal";

interface ModalContextValue {
  openModal: (mode: Exclude<ModalMode, null>, program?: string) => void;
}

export const ModalContext = createContext<ModalContextValue>({
  openModal: () => {},
});

export function useApplicationModal() {
  return useContext(ModalContext);
}
