import api from "./api";
import { mapProduct } from "./productService";

function rowsFrom(response) {
  const rows = response.data?.data?.data;
  return Array.isArray(rows) ? rows : [];
}

export async function listInventory(params = {}) {
  const first = await api.get("/inventory", { params: { per_page: 100, ...params } });
  const lastPage = Number(first.data?.data?.last_page || 1);
  const rows = rowsFrom(first);
  if (lastPage < 2) return rows.map(mapProduct);
  const rest = await Promise.all(
    Array.from({ length: lastPage - 1 }, (_, index) =>
      api.get("/inventory", { params: { per_page: 100, page: index + 2, ...params } }),
    ),
  );
  return [...rows, ...rest.flatMap(rowsFrom)].map(mapProduct);
}

export async function adjustInventory({ product_id, quantity, reason, notes = "" }) {
  const response = await api.post("/inventory/adjust", {
    product_id,
    quantity: Number(quantity),
    reason,
    notes,
  });
  return response.data?.data;
}

export async function listMovements(params = {}) {
  const first = await api.get("/inventory/movements", { params: { per_page: 100, ...params } });
  const lastPage = Number(first.data?.data?.last_page || 1);
  const rows = rowsFrom(first);
  if (lastPage < 2) return rows;
  const rest = await Promise.all(
    Array.from({ length: lastPage - 1 }, (_, index) =>
      api.get("/inventory/movements", { params: { per_page: 100, page: index + 2, ...params } }),
    ),
  );
  return [...rows, ...rest.flatMap(rowsFrom)];
}
