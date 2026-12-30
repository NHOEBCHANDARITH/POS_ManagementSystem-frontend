import api from "./api";

export function mapCategory(category) {
  return {
    ...category,
    code: category.code || "",
    active: category.status === "active" || category.status === 1 || category.status === true,
    products: Number(category.products_count ?? category.products ?? 0),
    updated: category.updated_at || category.created_at || null,
  };
}

function rowsFrom(response) {
  const rows = response.data?.data?.data;
  return Array.isArray(rows) ? rows : [];
}

export async function listCategories(params = {}) {
  const first = await api.get("/categories", { params: { per_page: 100, ...params } });
  const lastPage = Number(first.data?.data?.last_page || 1);
  const rows = rowsFrom(first);
  if (lastPage < 2) return rows.map(mapCategory);
  const rest = await Promise.all(
    Array.from({ length: lastPage - 1 }, (_, index) =>
      api.get("/categories", { params: { per_page: 100, page: index + 2, ...params } }),
    ),
  );
  return [...rows, ...rest.flatMap(rowsFrom)].map(mapCategory);
}

export async function getCategory(id) {
  const response = await api.get(`/categories/${id}`);
  return mapCategory(response.data?.data);
}

export async function createCategory(category) {
  const response = await api.post("/categories", toCategoryPayload(category));
  return mapCategory(response.data?.data);
}

export async function updateCategory(id, category) {
  const response = await api.put(`/categories/${id}`, toCategoryPayload(category));
  return mapCategory(response.data?.data);
}

export async function deleteCategory(id) {
  return api.delete(`/categories/${id}`);
}

export function toCategoryPayload(category) {
  return {
    code: category.code,
    name: category.name,
    description: category.description || null,
    image: category.image || null,
    status: typeof category.active === "boolean"
      ? category.active
      : (category.status === false || category.status === 0 ? false : true),
  };
}
