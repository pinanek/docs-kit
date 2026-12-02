"use client";

import { Button } from "@base-ui/react/button";
import Check from "lucide-react/icons/check";
import Copy from "lucide-react/icons/copy";
import TriangleAlert from "lucide-react/icons/triangle-alert";
import { useEffect, useRef, useState } from "react";
import { copyText } from "../lib/clipboard.js";

export function CopyPageButton({ href }: { href: string }): import("react").JSX.Element {
  const [state, setState] = useState<"idle" | "copying" | "copied" | "error">("idle");
  const request = useRef<AbortController | undefined>(undefined);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(
    () => () => {
      request.current?.abort();
      clearTimeout(timer.current);
    },
    [],
  );

  const copy = async () => {
    clearTimeout(timer.current);
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setState("copying");

    try {
      const markdown = (async () => {
        const response = await fetch(href, { signal: controller.signal });
        if (!response.ok) throw new Error("Markdown is unavailable");
        return response.text();
      })();
      await copyText(markdown);
      if (controller.signal.aborted) return;
      setState("copied");
    } catch {
      if (controller.signal.aborted) return;
      setState("error");
    }
    timer.current = setTimeout(() => setState("idle"), 2500);
  };

  const Icon = state === "copied" ? Check : state === "error" ? TriangleAlert : Copy;
  const label =
    state === "copying"
      ? "Copying…"
      : state === "copied"
        ? "Copied"
        : state === "error"
          ? "Try again"
          : "Copy page";

  return (
    <>
      <Button
        type="button"
        onClick={copy}
        disabled={state === "copying"}
        aria-label={state === "error" ? "Copy failed. Try copying the page again" : label}
      >
        <Icon size={14} aria-hidden="true" />
        {label}
      </Button>
      <output className="docskit-page-actions-status">
        {state === "copied"
          ? "Page copied as Markdown"
          : state === "error"
            ? "Could not copy the page. Use the Markdown link to read or download it."
            : ""}
      </output>
    </>
  );
}
