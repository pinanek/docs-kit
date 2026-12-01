export async function copyText(text: string | Promise<string>): Promise<void> {
  if (navigator.clipboard && globalThis.isSecureContext) {
    if (
      typeof text !== "string" &&
      typeof ClipboardItem !== "undefined" &&
      navigator.clipboard.write
    ) {
      // Start the clipboard write during the click, before the Markdown fetch completes.
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/plain": text.then((value) => new Blob([value], { type: "text/plain" })),
        }),
      ]);
    } else {
      await navigator.clipboard.writeText(typeof text === "string" ? text : await text);
    }
    return;
  }

  const previousFocus = document.activeElement;
  const textarea = document.createElement("textarea");
  textarea.value = typeof text === "string" ? text : await text;
  textarea.readOnly = true;
  textarea.tabIndex = -1;
  textarea.setAttribute("aria-hidden", "true");
  Object.assign(textarea.style, {
    position: "fixed",
    inset: "0",
    opacity: "0",
    pointerEvents: "none",
  });
  document.body.append(textarea);

  try {
    textarea.select();
    if (!document.execCommand("copy")) throw new Error("Unable to copy text");
  } finally {
    textarea.remove();
    if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
  }
}
