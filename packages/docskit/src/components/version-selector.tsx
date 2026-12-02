"use client";

import { site, versions } from "../site.js";
import { versionHref } from "../versions.js";
import { Select } from "@base-ui/react/select";
import Check from "lucide-react/icons/check";
import ChevronsUpDown from "lucide-react/icons/chevrons-up-down";
import styles from "./version-selector.module.css";

function controlValue(id: string | null): string {
  return id === null ? "current" : `archive:${id}`;
}

const items = versions.entries.map(({ id, label }) => ({ value: controlValue(id), label }));

export function VersionSelector(): import("react").JSX.Element | null {
  if (!versions.entries.length) return null;

  return (
    <div className={styles.field}>
      <Select.Root
        items={items}
        value={controlValue(versions.activeId)}
        onValueChange={(value) => {
          const target = versions.entries.find(({ id }) => controlValue(id) === value);
          if (!target || target.id === versions.activeId) return;

          const pathname = window.location.pathname.slice(site.basePath.length - 1);
          window.location.assign(
            versionHref(target, `${pathname}${window.location.search}${window.location.hash}`),
          );
        }}
      >
        <Select.Label className={styles.label}>Documentation version</Select.Label>
        <Select.Trigger className={styles.trigger} aria-label="Documentation version">
          <Select.Value className={styles.value} />
          <Select.Icon className={styles.icon}>
            <ChevronsUpDown size={16} aria-hidden="true" />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner
            className={styles.positioner}
            align="start"
            alignItemWithTrigger={false}
            sideOffset={6}
            collisionPadding={12}
          >
            <Select.Popup className={styles.popup}>
              <Select.List className={styles.list}>
                {items.map(({ value, label }) => (
                  <Select.Item key={value} value={value} className={styles.item}>
                    <Select.ItemIndicator className={styles.indicator}>
                      <Check size={16} aria-hidden="true" />
                    </Select.ItemIndicator>
                    <Select.ItemText className={styles.itemText}>{label}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
