import { useState, useEffect, useRef } from "react";
import {
  Tag,
  CircleCheck,
  Ban,
  Plus,
  Search,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
  CloudUpload,
  Check,
  Keyboard,
  Mouse,
  Headphones,
  RectangleHorizontal,
  Monitor,
  Cable,
  Speaker,
  Camera,
} from "lucide-react";
import Swal from "sweetalert2";

const storageKey = "ptc-pos.categories.v1";
const pageSize = 6;
const icons = [
  Keyboard,
  Mouse,
  Headphones,
  RectangleHorizontal,
  Monitor,
  Cable,
  Speaker,
  Camera,
];
const codeFor = (n) => "CAT-" + String(n).padStart(3, "0");
const seed = [
  "Mechanical Keyboards",
  "Gaming Mice",
  "Headsets",
  "Mouse Pads",
  "Gaming Monitors",
  "Accessories",
  "Speakers",
  "Webcams",
].map((name, i) => ({
  id: i + 1,
  name,
  code: codeFor(i + 1),
  products: [32, 28, 20, 15, 12, 0, 7, 4][i],
  active: i !== 5,
  updated: "Dec 19, 2026",
  image: "",
  description: "",
}));
const panel =
  "rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800";
const field =
  "min-h-11 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-600 dark:bg-slate-900";
const primary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-50";
const button =
  "inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-600 dark:hover:bg-slate-700";
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved : seed;
  } catch {
    return seed;
  }
}

export default function CategoriesPage() {
  const [items, setItems] = useState(load);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const active = items.filter((item) => item.active).length;
  const stats = [
    ["Total Categories", items.length, Tag, "bg-blue-100 text-blue-600"],
    [
      "Active Categories",
      active,
      CircleCheck,
      "bg-emerald-100 text-emerald-700",
    ],
    [
      "Inactive Categories",
      items.length - active,
      Ban,
      "bg-slate-100 text-slate-600",
    ],
  ];
  const filtered = items.filter(
    (item) =>
      (status === "all" || item.active === (status === "active")) &&
      [item.name, item.code].some((value) =>
        value.toLowerCase().includes(search.trim().toLowerCase()),
      ),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages);
  const start = (current - 1) * pageSize;
  const rows = filtered.slice(start, start + pageSize);
  function persist(next) {
    localStorage.setItem(storageKey, JSON.stringify(next));
    setItems(next);
  }
  function save(item) {
    const other = items.filter((row) => row.id !== item.id);
    if (other.some((row) => row.code.toUpperCase() === item.code.toUpperCase()))
      return "This category code is already in use.";
    if (other.some((row) => row.name.toLowerCase() === item.name.toLowerCase()))
      return "This category name is already in use.";
    const updated = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    try {
      persist([{ ...item, updated }, ...other]);
    } catch {
      return "Could not save in this browser. Check storage or try a smaller image.";
    }
    setSearch("");
    setStatus("all");
    setPage(1);
    setEditing(null);
  }
  async function remove(item) {
    const dark = document.documentElement.classList.contains("dark");
    const colors = {
      background: dark ? "#1e293b" : "#fff",
      color: dark ? "#fff" : "#0f172a",
    };
    if (item.products > 0) {
      await Swal.fire({
        ...colors,
        icon: "info",
        title: "Category in use",
        text: "Move the products to another category first, or mark this category inactive.",
      });
      return;
    }
    const result = await Swal.fire({
      ...colors,
      title: "Delete category?",
      text: item.name + " will be removed.",
      icon: "warning",
      showCancelButton: true,
      focusCancel: true,
      confirmButtonText: "Delete",
      confirmButtonColor: "#dc2626",
    });
    if (result.isConfirmed) {
      try {
        persist(items.filter((row) => row.id !== item.id));
        setPage(
          Math.min(
            current,
            Math.max(1, Math.ceil((filtered.length - 1) / pageSize)),
          ),
        );
      } catch {
        await Swal.fire({
          ...colors,
          icon: "error",
          title: "Unable to save changes",
        });
      }
    }
  }
  function create() {
    let n =
      Math.max(
        0,
        ...items.map(
          (item) => Number(/^CAT-(\d+)$/i.exec(item.code)?.[1]) || 0,
        ),
      ) + 1;
    while (items.some((row) => row.code === codeFor(n))) n++;
    setEditing({
      id: crypto.randomUUID?.() ?? String(Date.now()),
      name: "",
      description: "",
      image: "",
      code: codeFor(n),
      active: true,
      products: 0,
    });
  }
  return (
    <section className="min-w-0 space-y-5 text-slate-900 dark:text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Categories
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage your product categories.
          </p>
        </div>
        <button onClick={create} className={primary}>
          <Plus size={19} />
          New Category
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {stats.map(([label, count, Icon, color]) => (
          <div
            key={label}
            className={
              panel +
              " flex flex-col gap-2 p-3 sm:flex-row sm:items-center sm:gap-4 sm:p-5"
            }
          >
            <span
              className={
                "grid size-9 shrink-0 place-items-center rounded-xl sm:size-12 " +
                color
              }
            >
              <Icon />
            </span>
            <div>
              <p className="text-xs text-slate-600 sm:text-sm dark:text-slate-300">
                {label}
              </p>
              <strong className="text-2xl sm:text-3xl">{count}</strong>
            </div>
          </div>
        ))}
      </div>
      <div className={panel + " overflow-hidden"}>
        <div className="flex flex-wrap items-center gap-3 p-4 sm:p-5">
          <h2 className="mr-auto w-full text-lg font-bold md:w-auto">
            Category List
          </h2>
          <div className="relative min-w-36 flex-1 md:max-w-xs">
            <Search
              size={18}
              className="absolute top-3 left-3 text-slate-400"
            />
            <input
              type="search"
              aria-label="Search categories"
              className={field + " pl-10"}
              placeholder="Search categories..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <select
            className={field + " w-auto!"}
            aria-label="Filter by status"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div className="overflow-x-auto px-4">
          <table className="w-full min-w-[790px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                {[
                  "Category",
                  "Code",
                  "Products",
                  "Status",
                  "Last updated",
                  "Actions",
                ].map((title) => (
                  <th
                    key={title}
                    className="px-3 py-3 font-semibold last:text-right"
                  >
                    {title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {rows.map((item) => {
                const Icon = icons[item.id - 1] || Tag;
                return (
                  <tr
                    key={item.id}
                    className="hover:bg-blue-50/50 dark:hover:bg-slate-700/50"
                  >
                    <th scope="row" className="px-3 py-3 font-semibold">
                      <div className="flex items-center gap-3">
                        {item.image ? (
                          <img
                            className="h-10 w-12 rounded-lg object-contain"
                            src={item.image}
                            alt=""
                          />
                        ) : (
                          <span className="grid h-10 w-12 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                            <Icon size={23} />
                          </span>
                        )}
                        <span className="max-w-56 break-words">
                          {item.name}
                        </span>
                      </div>
                    </th>
                    <td className="max-w-36 break-words px-3">{item.code}</td>
                    <td className="px-3">{item.products} products</td>
                    <td className="px-3">
                      <span
                        className={
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium " +
                          (item.active
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-600")
                        }
                      >
                        <span className="size-1.5 rounded-full bg-current" />
                        {item.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-3 whitespace-nowrap">{item.updated}</td>
                    <td className="px-3">
                      <div className="flex justify-end gap-2">
                        <button
                          aria-label={"Edit " + item.name}
                          onClick={() => setEditing(item)}
                          className={
                            button + " text-blue-600 dark:text-blue-400"
                          }
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          aria-label={"Delete " + item.name}
                          onClick={() => remove(item)}
                          className={button + " text-red-500"}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {!rows.length && (
          <p className="py-12 text-center text-sm">No categories found.</p>
        )}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 p-4 text-sm dark:border-slate-700">
          <span>
            Showing {rows.length ? start + 1 : 0}–{start + rows.length} of{" "}
            {filtered.length}
          </span>
          <div className="flex gap-2">
            <button
              className={button}
              aria-label="Previous page"
              disabled={current === 1}
              onClick={() => setPage(current - 1)}
            >
              <ChevronLeft size={17} />
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1)
              .filter((n) => Math.abs(n - current) <= 2)
              .map((n) => (
                <button
                  key={n}
                  aria-current={n === current ? "page" : undefined}
                  onClick={() => setPage(n)}
                  className={
                    n === current
                      ? "size-9 rounded-lg bg-blue-600 text-white"
                      : button
                  }
                >
                  {n}
                </button>
              ))}
            <button
              className={button}
              aria-label="Next page"
              disabled={current === pages}
              onClick={() => setPage(current + 1)}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </footer>
      </div>
      {editing && (
        <CategoryModal
          item={editing}
          onClose={() => setEditing(null)}
          onSave={save}
        />
      )}
    </section>
  );
}

function CategoryModal({ item, onClose, onSave }) {
  const dialog = useRef(null);
  const picker = useRef(null);
  const [image, setImage] = useState(item.image);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const creating = !item.updated;
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    node.querySelector('[name="name"]').focus();
    return () => node.close();
  }, []);
  async function upload(file) {
    if (!file || busy) return;
    setError("");
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 5 * 1024 * 1024
    ) {
      setError("Choose a PNG, JPG or WEBP image up to 5 MB.");
      return;
    }
    setBusy(true);
    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 400 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      canvas
        .getContext("2d")
        .drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      setImage(canvas.toDataURL("image/webp", 0.86));
    } catch {
      setError("Could not read the image. Try another file.");
    } finally {
      setBusy(false);
    }
  }
  function submit(e) {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    const name = data.get("name").trim();
    const code = data.get("code").trim().toUpperCase();
    if (!name || !code) {
      setError("Enter a category name and code.");
      return;
    }
    if (!/^[A-Z0-9_-]+$/.test(code)) {
      setError("Use letters A–Z, digits, hyphens or underscores for the code.");
      return;
    }
    const message = onSave({
      ...item,
      name,
      code,
      description: data.get("description").trim(),
      image,
      active: data.get("status") === "active",
    });
    if (message) setError(message);
  }
  return (
    <dialog
      ref={dialog}
      onCancel={onClose}
      aria-labelledby="category-title"
      className="m-auto max-h-[92dvh] w-[calc(100%_-_2rem)] max-w-xl rounded-2xl bg-white text-slate-900 shadow-2xl backdrop:bg-slate-950/35 backdrop:backdrop-blur-sm dark:bg-slate-800 dark:text-white"
    >
      <form onSubmit={submit} className="space-y-4 p-5 text-sm sm:p-6">
        <div className="flex items-center gap-3 border-b border-slate-200 pb-4 dark:border-slate-700">
          <span className="grid size-10 place-items-center rounded-xl bg-blue-100 text-blue-600">
            {creating ? <Plus /> : <Pencil size={20} />}
          </span>
          <h2 id="category-title" className="flex-1 text-xl font-bold">
            {creating ? "New Category" : "Edit Category"}
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={21} />
          </button>
        </div>
        <label className="block space-y-1.5 font-semibold">
          <span className="block">Category Name *</span>
          <input
            className={field}
            required
            name="name"
            defaultValue={item.name}
            maxLength={70}
            placeholder="e.g. Gaming Keyboards"
          />
        </label>
        <label className="block space-y-1.5 font-semibold">
          <span className="block">Category Code *</span>
          <input
            className={field}
            required
            name="code"
            defaultValue={item.code}
            maxLength={24}
            placeholder="CAT-009"
          />
        </label>
        <label className="block space-y-1.5 font-semibold">
          <span className="block">Description</span>
          <textarea
            className={field}
            name="description"
            rows={3}
            maxLength={500}
            placeholder="Enter category description..."
            defaultValue={item.description}
          />
        </label>
        <div>
          <p className="mb-2 font-semibold">Category Image (optional)</p>
          <input
            type="file"
            hidden
            ref={picker}
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => {
              upload(e.target.files[0]);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            disabled={busy}
            onClick={() => picker.current.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              upload(e.dataTransfer.files[0]);
            }}
            className="flex w-full flex-col items-center gap-1.5 rounded-xl border border-dashed border-blue-400 bg-blue-50/40 p-4 hover:bg-blue-50 dark:bg-blue-950/40"
          >
            {image ? (
              <img
                src={image}
                alt="Category preview"
                className="h-16 max-w-full object-contain"
              />
            ) : (
              <CloudUpload className="text-slate-500" size={28} />
            )}
            <span>
              <strong className="text-blue-600 dark:text-blue-400">
                {busy ? "Processing..." : "Browse files"}
              </strong>{" "}
              or drag and drop
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              PNG, JPG, WEBP · Up to 5 MB
            </span>
          </button>
          {image && (
            <button
              type="button"
              disabled={busy}
              className="mt-2 text-red-500"
              onClick={() => setImage("")}
            >
              Remove image
            </button>
          )}
        </div>
        <fieldset>
          <legend className="mb-2 font-semibold">Status</legend>
          {["Active", "Inactive"].map((label) => (
            <label key={label} className="mr-6 inline-flex items-center gap-2">
              <input
                type="radio"
                className="size-4 accent-blue-600"
                name="status"
                value={label.toLowerCase()}
                defaultChecked={item.active === (label === "Active")}
              />
              {label}
            </label>
          ))}
        </fieldset>
        {error && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-700">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-700">
          <button
            type="button"
            className={button + " px-4 font-semibold"}
            onClick={onClose}
          >
            Cancel
          </button>
          <button type="submit" className={primary} disabled={busy}>
            <Check size={17} />
            {creating ? "Save Category" : "Save Changes"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
