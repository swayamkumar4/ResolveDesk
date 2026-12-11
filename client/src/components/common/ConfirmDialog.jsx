import { useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle } from "lucide-react";

function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel = "Confirm",
  loadingLabel = "Working…",
  onCancel,
  onConfirm,
  isPending = false,
  errorMessage = "",
  fallbackFocusRef,
}) {
  const cancelButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const pendingRef = useRef(isPending);
  const cancelCallbackRef = useRef(onCancel);
  const wasPendingRef = useRef(false);
  pendingRef.current = isPending;
  cancelCallbackRef.current = onCancel;

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousFocus = document.activeElement;
    const appRoot = document.getElementById("root");
    const previousInert = appRoot?.inert ?? false;
    const previousOverflow = document.body.style.overflow;

    if (appRoot) appRoot.inert = true;
    document.body.style.overflow = "hidden";
    cancelButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (!pendingRef.current) cancelCallbackRef.current();
        return;
      }

      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      const focusableElements = dialog?.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!dialog || pendingRef.current || !focusableElements?.length) {
        event.preventDefault();
        dialog?.focus();
        return;
      }

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);

    const restoreFocus = () => {
      const canRestoreToTrigger =
        previousFocus?.isConnected &&
        typeof previousFocus.focus === "function" &&
        previousFocus.tabIndex >= 0 &&
        !previousFocus.matches?.(":disabled") &&
        !previousFocus.closest?.("[inert], [hidden]");
      if (canRestoreToTrigger) {
        previousFocus.focus();
      } else if (fallbackFocusRef?.current?.isConnected) {
        fallbackFocusRef.current.focus();
      }
    };

    return () => {
      document.removeEventListener("keydown", handleKeyDown, true);
      if (appRoot) appRoot.inert = previousInert;
      document.body.style.overflow = previousOverflow;
      restoreFocus();
    };
  }, [isOpen, fallbackFocusRef]);

  useLayoutEffect(() => {
    if (!isOpen) {
      wasPendingRef.current = false;
      return;
    }

    if (isPending) {
      dialogRef.current?.focus();
    } else if (wasPendingRef.current) {
      cancelButtonRef.current?.focus();
    }
    wasPendingRef.current = isPending;
  }, [isOpen, isPending]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isPending) onCancel();
      }}
    >
      <section
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-description"
        tabIndex={-1}
        className="my-auto w-full max-h-[calc(100dvh-2rem)] max-w-md overflow-y-auto rounded-xl border border-slate-200 bg-white p-5 shadow-xl focus:outline-none sm:p-6"
      >
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
            <AlertTriangle size={20} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2
              id="confirm-dialog-title"
              className="text-lg font-semibold text-slate-900"
            >
              {title}
            </h2>
            <p
              id="confirm-dialog-description"
              className="mt-2 break-words text-sm leading-6 text-slate-600"
            >
              {description}
            </p>
          </div>
        </div>

        {errorMessage && (
          <p
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
            role="alert"
          >
            {errorMessage}
          </p>
        )}

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            ref={cancelButtonRef}
            type="button"
            onClick={onCancel}
            disabled={isPending}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isPending}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending && (
              <span
                className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                aria-hidden="true"
              />
            )}
            {isPending ? loadingLabel : confirmLabel}
          </button>
        </div>
      </section>
    </div>,
    document.body,
  );
}

export default ConfirmDialog;
