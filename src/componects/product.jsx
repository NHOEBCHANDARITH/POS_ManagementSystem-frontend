import React, { useState, useMemo } from "react";

const INITIAL_CATEGORIES = [
  { id: 1, name: "Electronics" },
  { id: 2, name: "Accessories" },
  { id: 3, name: "Office Supplies" },
];

const INITIAL_PRODUCTS = [
  {
    id: 1,
    sku: "EL-001",
    name: "Wireless Mouse",
    categoryId: 1,
    price: 25.0,
    stock: 15,
    lowStockThreshold: 5,
  },
  {
    id: 2,
    sku: "AC-002",
    name: "USB-C Cable (2m)",
    categoryId: 2,
    price: 12.5,
    stock: 3,
    lowStockThreshold: 10,
  },
  {
    id: 3,
    sku: "OS-003",
    name: "A4 Copy Paper (Ream)",
    categoryId: 3,
    price: 5.0,
    stock: 0,
    lowStockThreshold: 8,
  },
];

export default function Product() {
  const [activeTab, setActiveTab] = useState("products");

  // Data state
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [showLowStockOnly, setShowLowStockOnly] = useState(false);

  // Product Form / Modal state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    sku: "",
    name: "",
    categoryId: "",
    price: "",
    stock: "",
    lowStockThreshold: 5,
  });

  // Stock In / Stock Out Modal state
  const [stockModal, setStockModal] = useState({
    open: false,
    product: null,
    type: "in", // "in" | "out"
    quantity: 1,
  });

  // Category Form state
  const [newCategoryName, setNewCategoryName] = useState("");
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [editingCategoryName, setEditingCategoryName] = useState("");

  // Derived data: Low stock count & Filtered products
  const lowStockProducts = useMemo(
    () => products.filter((p) => p.stock <= p.lowStockThreshold),
    [products]
  );

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        filterCategory === "all" || p.categoryId === Number(filterCategory);
      const matchesLowStock =
        !showLowStockOnly || p.stock <= p.lowStockThreshold;
      return matchesSearch && matchesCategory && matchesLowStock;
    });
  }, [products, searchQuery, filterCategory, showLowStockOnly]);

  const getCategoryName = (categoryId) => {
    const cat = categories.find((c) => c.id === categoryId);
    return cat ? cat.name : "Uncategorized";
  };

  // --- Product CRUD Handlers ---
  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      sku: "",
      name: "",
      categoryId: categories[0]?.id || "",
      price: "",
      stock: "",
      lowStockThreshold: 5,
    });
    setIsProductModalOpen(true);
  };

  const openEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      sku: product.sku,
      name: product.name,
      categoryId: product.categoryId,
      price: product.price,
      stock: product.stock,
      lowStockThreshold: product.lowStockThreshold,
    });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const payload = {
      sku: productForm.sku.trim(),
      name: productForm.name.trim(),
      categoryId: Number(productForm.categoryId),
      price: Number(productForm.price),
      stock: Number(productForm.stock),
      lowStockThreshold: Number(productForm.lowStockThreshold),
    };

    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) => (p.id === editingProduct.id ? { ...p, ...payload } : p))
      );
    } else {
      setProducts((prev) => [...prev, { id: Date.now(), ...payload }]);
    }
    setIsProductModalOpen(false);
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  // --- Stock In / Stock Out Handlers ---
  const openStockModal = (product, type) => {
    setStockModal({ open: true, product, type, quantity: 1 });
  };

  const handleStockUpdate = (e) => {
    e.preventDefault();
    const qty = Number(stockModal.quantity);
    if (qty <= 0) return;

    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== stockModal.product.id) return p;
        const newStock =
          stockModal.type === "in"
            ? p.stock + qty
            : Math.max(0, p.stock - qty);
        return { ...p, stock: newStock };
      })
    );
    setStockModal({ open: false, product: null, type: "in", quantity: 1 });
  };

  // --- Category CRUD Handlers ---
  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    setCategories((prev) => [
      ...prev,
      { id: Date.now(), name: newCategoryName.trim() },
    ]);
    setNewCategoryName("");
  };

  const handleSaveCategory = (id) => {
    if (!editingCategoryName.trim()) return;
    setCategories((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, name: editingCategoryName.trim() } : c
      )
    );
    setEditingCategoryId(null);
    setEditingCategoryName("");
  };

  const handleDeleteCategory = (id) => {
    const inUse = products.some((p) => p.categoryId === id);
    if (inUse) {
      alert("Cannot delete a category that still has products assigned to it.");
      return;
    }
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 text-gray-800">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Product & Inventory Management
            </h1>
            <p className="text-sm text-gray-500">
              Manage products, categories, stock levels, and low stock alerts.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("products")}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                activeTab === "products"
                  ? "bg-blue-600 text-white"
                  : "border bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              Products & Inventory
            </button>
            <button
              onClick={() => setActiveTab("categories")}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                activeTab === "categories"
                  ? "bg-blue-600 text-white"
                  : "border bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              Categories ({categories.length})
            </button>
          </div>
        </div>

        {/* Low Stock Alert Banner */}
        {lowStockProducts.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <div>
              <span className="font-semibold">Low Stock Alert:</span>{" "}
              {lowStockProducts.length} product(s) are at or below their
              minimum threshold (
              {lowStockProducts.map((p) => p.name).join(", ")}).
            </div>
            <button
              onClick={() => {
                setActiveTab("products");
                setShowLowStockOnly((prev) => !prev);
              }}
              className="font-medium underline hover:text-amber-700"
            >
              {showLowStockOnly ? "Show All Products" : "Filter Low Stock"}
            </button>
          </div>
        )}

        {/* TAB 1: PRODUCTS & INVENTORY TABLE */}
        {activeTab === "products" && (
          <div className="space-y-4">
            {/* Toolbar: Search, Filter, Add */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-white p-4">
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  placeholder="Search by name or SKU..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-60 rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                >
                  <option value="all">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={showLowStockOnly}
                    onChange={(e) => setShowLowStockOnly(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  Low Stock Only
                </label>
              </div>
              <button
                onClick={openAddProduct}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                + Add Product
              </button>
            </div>

            {/* Products Table */}
            <div className="overflow-x-auto rounded-lg border bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-gray-100 text-xs uppercase text-gray-600">
                  <tr>
                    <th className="px-4 py-3">SKU</th>
                    <th className="px-4 py-3">Product Name</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Stock</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td
                        colSpan="7"
                        className="px-4 py-8 text-center text-gray-500"
                      >
                        No products found.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((product) => {
                      const isOut = product.stock === 0;
                      const isLow =
                        product.stock > 0 &&
                        product.stock <= product.lowStockThreshold;
                      return (
                        <tr key={product.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-mono text-xs text-gray-600">
                            {product.sku}
                          </td>
                          <td className="px-4 py-3 font-medium text-gray-900">
                            {product.name}
                          </td>
                          <td className="px-4 py-3">
                            {getCategoryName(product.categoryId)}
                          </td>
                          <td className="px-4 py-3">
                            ${product.price.toFixed(2)}
                          </td>
                          <td className="px-4 py-3 font-semibold">
                            {product.stock}
                            <span className="ml-1 text-xs font-normal text-gray-400">
                              (min {product.lowStockThreshold})
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            {isOut ? (
                              <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700">
                                Out of Stock
                              </span>
                            ) : isLow ? (
                              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                                Low Stock
                              </span>
                            ) : (
                              <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
                                In Stock
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="flex justify-end gap-1.5">
                              <button
                                onClick={() => openStockModal(product, "in")}
                                className="rounded bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700 hover:bg-green-100"
                              >
                                + In
                              </button>
                              <button
                                onClick={() => openStockModal(product, "out")}
                                className="rounded bg-orange-50 px-2.5 py-1 text-xs font-medium text-orange-700 hover:bg-orange-100"
                              >
                                - Out
                              </button>
                              <button
                                onClick={() => openEditProduct(product)}
                                className="rounded bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product.id)}
                                className="rounded bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: CATEGORIES TABLE */}
        {activeTab === "categories" && (
          <div className="space-y-4">
            <form
              onSubmit={handleAddCategory}
              className="flex gap-3 rounded-lg border bg-white p-4"
            >
              <input
                type="text"
                placeholder="New category name..."
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                className="flex-1 rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                required
              />
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                + Add Category
              </button>
            </form>

            <div className="overflow-x-auto rounded-lg border bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-gray-100 text-xs uppercase text-gray-600">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Category Name</th>
                    <th className="px-4 py-3">Products Count</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {categories.map((cat) => {
                    const count = products.filter(
                      (p) => p.categoryId === cat.id
                    ).length;
                    return (
                      <tr key={cat.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-gray-500">#{cat.id}</td>
                        <td className="px-4 py-3 font-medium">
                          {editingCategoryId === cat.id ? (
                            <input
                              type="text"
                              value={editingCategoryName}
                              onChange={(e) =>
                                setEditingCategoryName(e.target.value)
                              }
                              className="rounded border px-2 py-1 text-sm"
                            />
                          ) : (
                            cat.name
                          )}
                        </td>
                        <td className="px-4 py-3">{count}</td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex justify-end gap-2">
                            {editingCategoryId === cat.id ? (
                              <>
                                <button
                                  onClick={() => handleSaveCategory(cat.id)}
                                  className="rounded bg-green-600 px-2.5 py-1 text-xs font-medium text-white"
                                >
                                  Save
                                </button>
                                <button
                                  onClick={() => setEditingCategoryId(null)}
                                  className="rounded bg-gray-200 px-2.5 py-1 text-xs font-medium"
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => {
                                    setEditingCategoryId(cat.id);
                                    setEditingCategoryName(cat.name);
                                  }}
                                  className="rounded bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDeleteCategory(cat.id)}
                                  className="rounded bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
                                >
                                  Delete
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* PRODUCT CREATE / EDIT MODAL */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h2 className="mb-4 text-lg font-bold">
              {editingProduct ? "Edit Product" : "Add New Product"}
            </h2>
            <form onSubmit={handleSaveProduct} className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-600">
                  SKU
                </label>
                <input
                  type="text"
                  required
                  value={productForm.sku}
                  onChange={(e) =>
                    setProductForm({ ...productForm, sku: e.target.value })
                  }
                  className="w-full rounded-lg border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-600">
                  Product Name
                </label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) =>
                    setProductForm({ ...productForm, name: e.target.value })
                  }
                  className="w-full rounded-lg border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-600">
                  Category
                </label>
                <select
                  required
                  value={productForm.categoryId}
                  onChange={(e) =>
                    setProductForm({
                      ...productForm,
                      categoryId: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border px-3 py-2 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-600">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={productForm.price}
                    onChange={(e) =>
                      setProductForm({ ...productForm, price: e.target.value })
                    }
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-600">
                    Stock
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={productForm.stock}
                    onChange={(e) =>
                      setProductForm({ ...productForm, stock: e.target.value })
                    }
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-600">
                    Low Alert
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={productForm.lowStockThreshold}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        lowStockThreshold: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* STOCK IN / STOCK OUT MODAL */}
      {stockModal.open && stockModal.product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
            <h2 className="mb-1 text-lg font-bold">
              {stockModal.type === "in" ? "Stock In" : "Stock Out"}
            </h2>
            <p className="mb-4 text-sm text-gray-500">
              {stockModal.product.name} (Current stock:{" "}
              {stockModal.product.stock})
            </p>
            <form onSubmit={handleStockUpdate} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-600">
                  Quantity
                </label>
                <input
                  type="number"
                  min="1"
                  max={
                    stockModal.type === "out"
                      ? stockModal.product.stock
                      : undefined
                  }
                  required
                  value={stockModal.quantity}
                  onChange={(e) =>
                    setStockModal({ ...stockModal, quantity: e.target.value })
                  }
                  className="w-full rounded-lg border px-3 py-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setStockModal({
                      open: false,
                      product: null,
                      type: "in",
                      quantity: 1,
                    })
                  }
                  className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`rounded-lg px-4 py-2 text-sm font-medium text-white ${
                    stockModal.type === "in"
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-orange-600 hover:bg-orange-700"
                  }`}
                >
                  Confirm {stockModal.type === "in" ? "Stock In" : "Stock Out"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
