import api from "./api";
import { dedupeRequest, invalidateRequests, requestKey } from "./requestDeduper";

export function mapProduct(product) {
  return {
    ...product,
    image: productImageUrl(product),
    categoryId: product.category_id,
    price: Number(product.selling_price ?? 0),
    stock: Number(product.stock_qty ?? 0),
    lowStockThreshold: Number(product.min_stock_qty ?? 0),
    updated: product.updated_at || product.created_at || null,
    active: product.status === "active" || product.status === 1 || product.status === true,
  };
}

function productImageUrl(product) {
  const value = product.image_url || product.image;
  if (!value) return "";
  if (/^(https?:|data:|blob:)/i.test(value)) return value;

  const apiOrigin = new URL(api.defaults.baseURL, window.location.origin).origin;
  const path = value.startsWith("/storage/")
    ? value
    : `/storage/${value.replace(/^\/?(?:storage\/)?/, "")}`;
  return new URL(path, apiOrigin).toString();
}

function rowsFrom(response) {
  const rows = response.data?.data?.data;
  return Array.isArray(rows) ? rows : [];
}

export function listProducts(params = {}) {
  const query = { per_page: 100, ...params };
  return dedupeRequest(requestKey("products", query), () => fetchProducts(query));
}

async function fetchProducts(query) {
  const first = await api.get("/products", { params: query });
  const paginator = first.data?.data;
  const rows = rowsFrom(first);
  const lastPage = Number(paginator?.last_page || 1);
  if (lastPage < 2) return rows.map(mapProduct);
  const rest = await Promise.all(
    Array.from({ length: lastPage - 1 }, (_, index) =>
      api.get("/products", { params: { ...query, page: index + 2 } }),
    ),
  );
  return [...rows, ...rest.flatMap(rowsFrom)].map(mapProduct);
}

export async function getProduct(id) {
  const response = await api.get(`/products/${id}`);
  return mapProduct(response.data?.data);
}

export async function createProduct(product) {
  if (!hasImageUpload(product)) {
    const response = await api.post("/products", toProductPayload(product));
    invalidateRequests("products");
    invalidateRequests("inventory");
    return mapProduct(response.data?.data);
  }
  const response = await api.post("/products", toProductFormData(product));
  invalidateRequests("products");
  invalidateRequests("inventory");
  return mapProduct(response.data?.data);
}

export async function updateProduct(id, product) {
  if (!hasImageUpload(product)) {
    const payload = toProductPayload(product);
    if (product.remove_image) payload.remove_image = true;
    const response = await api.put(`/products/${id}`, payload);
    invalidateRequests("products");
    invalidateRequests("inventory");
    return mapProduct(response.data?.data);
  }
  const formData = toProductFormData(product);
  formData.append("_method", "PUT");
  const response = await api.post(`/products/${id}`, formData);
  invalidateRequests("products");
  invalidateRequests("inventory");
  return mapProduct(response.data?.data);
}

function hasImageUpload(product) {
  return typeof File !== "undefined" && product.image instanceof File;
}

export async function deleteProduct(id) {
  const response = await api.delete(`/products/${id}`);
  invalidateRequests("products");
  invalidateRequests("inventory");
  return response;
}

export function toProductPayload(product) {
  const payload = {
    category_id: product.category_id ?? product.categoryId,
    name: product.name,
    sku: product.sku,
    barcode: product.barcode || null,
    brand: product.brand || null,
    description: product.description || null,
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

export function toProductFormData(product) {
  const payload = toProductPayload(product);
  const formData = new FormData();
  for (const [key, value] of Object.entries(payload)) {
    if (value == null) continue;
    formData.append(key, typeof value === "object" ? JSON.stringify(value) : String(value));
  }
  if (hasImageUpload(product)) {
    formData.append("image", product.image);
  }
  if (product.remove_image) formData.append("remove_image", "true");
  return formData;
}

export function apiErrorMessage(error, fallback = "Request failed. Please try again.") {
  if (error.response?.status === 401) return "Your session has expired. Please sign in again.";
  if (error.response?.status === 403) return "You do not have permission to perform this action.";
  const validation = error.response?.data?.errors;
  if (validation) return Object.values(validation).flat().join(" ");
  return error.response?.data?.message || error.message || fallback;
}
