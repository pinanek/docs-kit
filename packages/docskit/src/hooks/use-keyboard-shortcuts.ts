import { onSettled } from "solid-js";
import { defaultKeybindingsHandlerIgnore, type KeybindingsMap, tinykeys } from "tinykeys";

export function useKeyboardShortcuts(
  shortcuts: KeybindingsMap,
  { allowInInputs = false }: { allowInInputs?: boolean } = {},
): void {
  onSettled(() =>
    tinykeys(window, shortcuts, {
      ignore: (event) =>
        event.repeat ||
        event.isComposing ||
        (!allowInInputs && defaultKeybindingsHandlerIgnore(event)),
    }),
  );
}
