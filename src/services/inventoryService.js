import api from "./api";
import { mapProduct } from "./productService";
import { dedupeRequest, invalidateRequests, requestKey } from "./requestDeduper";

function rowsFrom(response) {
  const rows = response.data?.data?.data;
  return Array.isArray(rows) ? rows : [];
}

export function listInventory(params = {}) {
  const query = { per_page: 100, ...params };
  return dedupeRequest(requestKey("inventory", query), () => fetchInventory(query));
}

async function fetchInventory(query) {
  const first = await api.get("/inventory", { params: query });
  const lastPage = Number(first.data?.data?.last_page || 1);
  const rows = rowsFrom(first);
  if (lastPage < 2) return rows.map(mapProduct);
  const rest = await Promise.all(
    Array.from({ length: lastPage - 1 }, (_, index) =>
      api.get("/inventory", { params: { ...query, page: index + 2 } }),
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
  invalidateRequests("inventory");
  invalidateRequests("inventory-movements");
  invalidateRequests("inventory-movements-page");
  invalidateRequests("products");
  return response.data?.data;
}

export function listMovements(params = {}) {
  const query = { per_page: 100, ...params };
  return dedupeRequest(requestKey("inventory-movements", query), () => fetchMovements(query));
}

export function listMovementPage(params = {}) {
  const query = { per_page: 15, ...params };
  return dedupeRequest(requestKey("inventory-movements-page", query), async () => {
    const response = await api.get("/inventory/movements", { params: query });
    const paginator = response.data?.data;
    return {
      rows: rowsFrom(response),
      currentPage: Number(paginator?.current_page || 1),
      lastPage: Number(paginator?.last_page || 1),
      total: Number(paginator?.total || 0),
    };
  });
}

async function fetchMovements(query) {
  const first = await api.get("/inventory/movements", { params: query });
  const lastPage = Number(first.data?.data?.last_page || 1);
  const rows = rowsFrom(first);
  if (lastPage < 2) return rows;
  const rest = await Promise.all(
    Array.from({ length: lastPage - 1 }, (_, index) =>
      api.get("/inventory/movements", { params: { ...query, page: index + 2 } }),
    ),
  );
  return [...rows, ...rest.flatMap(rowsFrom)];
}
