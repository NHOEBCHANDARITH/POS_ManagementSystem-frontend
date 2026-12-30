import api from "./api";
import { dedupeRequest, invalidateRequests, requestKey } from "./requestDeduper";

export function mapCategory(category) {
  return {
    ...category,
    image: categoryImageUrl(category),
    code: category.code || "",
    active: category.status === "active" || category.status === 1 || category.status === true,
    products: Number(category.products_count ?? category.products ?? 0),
    updated: category.updated_at || category.created_at || null,
  };
}

function categoryImageUrl(category) {
  const value = category.image_url || category.image;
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

export function listCategories(params = {}) {
  const query = { per_page: 100, ...params };
  return dedupeRequest(requestKey("categories", query), () => fetchCategories(query));
}

async function fetchCategories(query) {
  const first = await api.get("/categories", { params: query });
  const lastPage = Number(first.data?.data?.last_page || 1);
  const rows = rowsFrom(first);
  if (lastPage < 2) return rows.map(mapCategory);
  const rest = await Promise.all(
    Array.from({ length: lastPage - 1 }, (_, index) =>
      api.get("/categories", { params: { ...query, page: index + 2 } }),
    ),
  );
  return [...rows, ...rest.flatMap(rowsFrom)].map(mapCategory);
}

export async function getCategory(id) {
  const response = await api.get(`/categories/${id}`);
  return mapCategory(response.data?.data);
}

export async function createCategory(category) {
  if (!hasImageUpload(category)) {
    const response = await api.post("/categories", toCategoryPayload(category));
    invalidateRequests("categories");
    invalidateRequests("products");
    invalidateRequests("inventory");
    return mapCategory(response.data?.data);
  }
  const response = await api.post("/categories", toCategoryFormData(category));
  invalidateRequests("categories");
  invalidateRequests("products");
  invalidateRequests("inventory");
  return mapCategory(response.data?.data);
}

export async function updateCategory(id, category) {
  if (!hasImageUpload(category)) {
    const payload = toCategoryPayload(category);
    if (category.remove_image) payload.remove_image = true;
    const response = await api.put(`/categories/${id}`, payload);
    invalidateRequests("categories");
    invalidateRequests("products");
    invalidateRequests("inventory");
    return mapCategory(response.data?.data);
  }
  const formData = toCategoryFormData(category);
  formData.append("_method", "PUT");
  const response = await api.post(`/categories/${id}`, formData);
  invalidateRequests("categories");
  invalidateRequests("products");
  invalidateRequests("inventory");
  return mapCategory(response.data?.data);
}

function hasImageUpload(category) {
  return typeof File !== "undefined" && category.image instanceof File;
}

export async function deleteCategory(id) {
  const response = await api.delete(`/categories/${id}`);
  invalidateRequests("categories");
  invalidateRequests("products");
  invalidateRequests("inventory");
  return response;
}

export function toCategoryPayload(category) {
  return {
    code: category.code,
    name: category.name,
    description: category.description || null,
    status: typeof category.active === "boolean"
      ? category.active
      : (category.status === false || category.status === 0 ? false : true),
  };
}

export function toCategoryFormData(category) {
  const formData = new FormData();
  for (const [key, value] of Object.entries(toCategoryPayload(category))) {
    if (value == null) continue;
    formData.append(key, String(value));
  }
  if (hasImageUpload(category)) formData.append("image", category.image);
  if (category.remove_image) formData.append("remove_image", "true");
  return formData;
}
