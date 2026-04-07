"use client";

import { useToasts } from "@/lib/toast-store";
import { HiCheckCircle, HiExclamationCircle, HiX } from "react-icons/hi";

export function Toaster() {
  const { toasts, dismiss } = useToasts();
  return (
    <div className="fixed top-6 right-6 z-[100] flex flex-col gap-3 max-w-sm w-[calc(100vw-3rem)] sm:w-auto">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className="card card-hover px-4 py-3 flex items-start gap-3 animate-fade-up shadow-2xl"
        >
          <span className="mt-0.5 text-lg">
            {t.variant === "success" ? (
              <HiCheckCircle className="text-success" />
            ) : t.variant === "error" ? (
              <HiExclamationCircle className="text-danger" />
            ) : (
              <HiCheckCircle className="text-brand" />
            )}
          </span>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-ink text-sm">{t.title}</p>
            {t.description && (
              <p className="text-xs text-muted mt-0.5">{t.description}</p>
            )}
          </div>
          <button
            onClick={() => dismiss(t.id)}
            className="text-subtle hover:text-ink transition"
            aria-label="Dismiss"
          >
            <HiX />
          </button>
        </div>
      ))}
    </div>
  );
}
