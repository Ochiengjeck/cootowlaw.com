"use client";

import { useTransition } from "react";
import { ChevronUpIcon, ChevronDownIcon } from "@/lib/icons";

export function ReorderButtons({
  onMoveUp,
  onMoveDown,
  disableUp,
  disableDown,
  label,
}: {
  onMoveUp: () => Promise<void>;
  onMoveDown: () => Promise<void>;
  disableUp?: boolean;
  disableDown?: boolean;
  label: string;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="inline-flex flex-col">
      <button
        type="button"
        disabled={disableUp || pending}
        onClick={() => startTransition(onMoveUp)}
        aria-label={`Move ${label} up`}
        className="rounded p-0.5 text-slate transition-colors hover:bg-purple-50 hover:text-purple-600 disabled:pointer-events-none disabled:opacity-25"
      >
        <ChevronUpIcon className="h-4 w-4" />
      </button>
      <button
        type="button"
        disabled={disableDown || pending}
        onClick={() => startTransition(onMoveDown)}
        aria-label={`Move ${label} down`}
        className="rounded p-0.5 text-slate transition-colors hover:bg-purple-50 hover:text-purple-600 disabled:pointer-events-none disabled:opacity-25"
      >
        <ChevronDownIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
