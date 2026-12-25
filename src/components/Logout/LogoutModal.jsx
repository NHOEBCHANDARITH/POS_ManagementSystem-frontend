import { useEffect, useRef, useState } from "react";
import { LoaderCircle, LogOut } from "lucide-react";

export function Dialog({ title, onCancel, busy = false, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const trigger = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      aria-busy={busy}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl backdrop:bg-slate-950/50"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onCancel();
      }}
    >
      {children(title)}
    </dialog>
  );
}

export default function LogoutModal({ onCancel, onConfirm }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function confirm() {
    setError("");
    setBusy(true);
    try {
      await onConfirm();
    } catch {
      setError("Logout failed. You are still signed in. Please try again.");
      setBusy(false);
    }
  }
  return (
    <Dialog title="Confirm Logout" onCancel={onCancel} busy={busy}>
      {(title) => (
        <>
          <div className="mb-4 grid size-12 place-items-center rounded-xl bg-red-50 text-red-700">
            <LogOut size={23} aria-hidden="true" />
          </div>
          <h2 id="dialog-title" className="text-xl font-bold tracking-tight">
            {title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Are you sure you want to log out of your account?
          </p>
          {error && (
            <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">
              {error}
            </p>
          )}
          <div className="mt-6 flex flex-wrap justify-end gap-2">
            <button
              autoFocus
              disabled={busy}
              onClick={onCancel}
              className="min-h-11 rounded-lg border border-slate-200 px-4 text-sm font-semibold hover:bg-slate-50 disabled:cursor-wait"
            >
              Cancel
            </button>
            <button
              disabled={busy}
              onClick={confirm}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-red-700 px-4 text-sm font-semibold text-white hover:bg-red-800 disabled:cursor-wait"
            >
              {busy && (
                <LoaderCircle size={17} className="motion-safe:animate-spin" aria-hidden="true" />
              )}
              <span aria-live="polite">{busy ? "Logging out..." : "Confirm Logout"}</span>
            </button>
          </div>
        </>
      )}
    </Dialog>
  );
}
