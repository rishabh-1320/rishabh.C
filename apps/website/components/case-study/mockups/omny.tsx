import type { ReactNode } from "react";
import { MockBadge, MockButton, MockTable } from "./ui-kit";

/**
 * Omny mockups. Stand-ins until real screens are supplied — replace freely.
 *
 * Details come from the project record, not invention: "Add Account" became
 * "Add Workspace" and sits last in the button row (the most-triggered action,
 * at the extremity), settings is one entry point, and "account" is reserved
 * for Amazon connections. Brand and marketplace names are placeholders.
 *
 * Own shell rather than `MockWindow`, whose rail is hard-wired to Chestnut.
 */

function Annotation({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-ds-sm bg-ds-accent-soft px-2 py-0.5 font-ds-sans text-[10px] font-semibold text-ds-accent">
      <span className="text-ds-accent">◆</span>
      {children}
    </span>
  );
}

/* VISUAL 5 — the one thing that shipped: the new vocabulary in settings. */
export function OmnyWorkspaceSettingsMock() {
  return (
    <div className="grid grid-cols-[96px_minmax(0,1fr)] overflow-hidden rounded-ds-md border border-ds-border bg-ds-surface-raised">
      <aside className="flex flex-col gap-1 border-r border-ds-border bg-ds-surface-sunken p-2.5">
        <span className="mb-2 px-1 font-ds-sans text-ds-body-sm font-semibold text-ds-ink">Omny</span>
        <span className="truncate px-2 py-1 font-ds-sans text-[11px] text-ds-ink-muted">Brand A</span>
        <span className="rounded-ds-sm bg-ds-accent-soft px-2 py-1 font-ds-sans text-[11px] font-semibold text-ds-accent">
          Settings
        </span>
      </aside>

      <div className="flex min-w-0 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ds-border px-4 py-2.5">
          <span className="truncate font-ds-sans text-ds-body-sm font-semibold text-ds-ink">Workspace settings</span>
          <div className="flex flex-wrap items-center gap-2">
            <MockButton variant="secondary">Manage Workspaces</MockButton>
            <MockButton>Add Workspace</MockButton>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-3 p-4">
          <div className="flex flex-wrap gap-2">
            <Annotation>workspace — one client brand</Annotation>
            <Annotation>account — an Amazon connection, nothing else</Annotation>
          </div>

          <span className="font-ds-sans text-ds-caption font-semibold text-ds-ink">Amazon connections</span>
          <MockTable
            columns={["Amazon account", "Marketplace", "Status"]}
            rows={[
              ["Seller account", "Amazon.fr", <MockBadge tone="positive" key="s">Connected</MockBadge>],
              ["Vendor account", "Amazon.de", <MockBadge tone="positive" key="s">Connected</MockBadge>]
            ]}
          />
        </div>
      </div>
    </div>
  );
}
