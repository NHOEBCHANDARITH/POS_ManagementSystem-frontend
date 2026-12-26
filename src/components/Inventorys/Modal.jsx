import { useEffect, useRef } from "react";
import { X } from "lucide-react";
export default function Modal({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={onClose}
      className="m-auto max-h-[92dvh] w-[min(94vw,520px)] rounded-2xl bg-white p-5 text-slate-900 shadow-2xl backdrop:bg-slate-950/40 backdrop:backdrop-blur-sm sm:p-6 dark:bg-slate-800 dark:text-white"
    >
      <header className="mb-5 flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-700">
        <h2 className="text-xl font-bold">{title}</h2>
        <button type="button" aria-label="Close" onClick={onClose}>
          <X size={20} />
        </button>
      </header>
      {children}
    </dialog>
  );
}
