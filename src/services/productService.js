import api from "./api";

export function mapProduct(product) {
  const payload = {
    ...product,
    categoryId: product.category_id,
    price: Number(product.selling_price ?? 0),
    stock: Number(product.stock_qty ?? 0),
    lowStockThreshold: Number(product.min_stock_qty ?? 0),
    updated: product.updated_at || product.created_at || null,
    active: product.status === "active" || product.status === 1 || product.status === true,
  };
}

function rowsFrom(response) {
  const rows = response.data?.data?.data;
  return Array.isArray(rows) ? rows : [];
}

export async function listProducts(params = {}) {
  const first = await api.get("/products", { params: { per_page: 100, ...params } });
  const paginator = first.data?.data;
  const rows = rowsFrom(first);
  const lastPage = Number(paginator?.last_page || 1);
  if (lastPage < 2) return rows.map(mapProduct);
  const rest = await Promise.all(
    Array.from({ length: lastPage - 1 }, (_, index) =>
      api.get("/products", { params: { per_page: 100, page: index + 2, ...params } }),
    ),
  );
  return [...rows, ...rest.flatMap(rowsFrom)].map(mapProduct);
}

export async function getProduct(id) {
  const response = await api.get(`/products/${id}`);
  return mapProduct(response.data?.data);
}

export async function createProduct(product) {
  const response = await api.post("/products", toProductPayload(product));
  return mapProduct(response.data?.data);
}

export async function updateProduct(id, product) {
  const response = await api.put(`/products/${id}`, toProductPayload(product));
  return mapProduct(response.data?.data);
}

export async function deleteProduct(id) {
  return api.delete(`/products/${id}`);
}

export function toProductPayload(product) {
  return {
    category_id: product.category_id ?? product.categoryId,
    name: product.name,
    sku: product.sku,
    barcode: product.barcode || null,
    brand: product.brand || null,
    description: product.description || null,
    image: product.image || null,
    cost_price: Number(product.cost_price ?? product.costPrice ?? 0),
    selling_price: Number(product.selling_price ?? product.price ?? 0),
    min_stock_qty: Number(product.min_stock_qty ?? product.lowStockThreshold ?? 0),
    warranty_months: Number(product.warranty_months ?? product.warrantyMonths ?? 0),
    specifications: product.specifications ?? null,
    status: typeof product.active === "boolean"
      ? product.active
      : (product.status === false || product.status === 0 ? false : true),
  };
  if (Object.hasOwn(product, "stock_qty") || Object.hasOwn(product, "stock")) {
    payload.stock_qty = Number(product.stock_qty ?? product.stock);
  }
  return payload;
}

export function apiErrorMessage(error, fallback = "Request failed. Please try again.") {
  if (error.response?.status === 401) return "Your session has expired. Please sign in again.";
  if (error.response?.status === 403) return "You do not have permission to perform this action.";
  const validation = error.response?.data?.errors;
  if (validation) return Object.values(validation).flat().join(" ");
  return error.response?.data?.message || error.message || fallback;
}
