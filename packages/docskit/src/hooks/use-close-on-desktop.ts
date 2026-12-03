import { createEffect } from "solid-js";

export function useCloseOnDesktop(open: () => boolean, onClose: () => void): void {
  createEffect(open, (isOpen) => {
    if (!isOpen) return;
    const desktop = window.matchMedia("(min-width: 56rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) onClose();
    };

    closeOnDesktop();
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  });
}
