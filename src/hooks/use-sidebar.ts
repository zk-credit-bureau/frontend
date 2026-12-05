"use client";

import { useState, useCallback } from "react";

interface UseSidebarReturn {
  isOpen: boolean;
  isCollapsed: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  toggleCollapse: () => void;
}

function useSidebar(defaultCollapsed = false): UseSidebarReturn {
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);
  const toggleCollapse = useCallback(() => setIsCollapsed((prev) => !prev), []);

  return { isOpen, isCollapsed, open, close, toggle, toggleCollapse };
}

export { useSidebar, type UseSidebarReturn };
