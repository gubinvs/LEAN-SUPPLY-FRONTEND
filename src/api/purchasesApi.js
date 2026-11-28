import { apiRequest, apiPost } from "./apiClient.js";

// Спецификации (закупки), счета и заказы

export const fetchPurchasesByUser = (guidIdCollaborator) =>
    apiRequest(`/api/ReturnListPurchase/${guidIdCollaborator}`);
export const saveSupplyPurchase = (payload) => apiPost("/api/SaveSupplyPurchase", payload);
export const updateSupplyPurchase = (guidIdPurchase, payload) =>
    apiPost(`/api/SaveSupplyPurchase/${guidIdPurchase}`, payload);
export const savePurchaseName = (payload) => apiPost("/api/SaveNewDataPurchaseName", payload);
export const sharePurchase = (payload) => apiPost("/api/SharePurchase", payload);
export const requestInvoice = (payload) => apiPost("/api/RequestInvoice", payload);

export const fetchOrdersByUser = (guidIdCollaborator) =>
    apiRequest(`/api/ReturnOrderList/${guidIdCollaborator}`);
export const editInvoice = (payload) => apiPost("/api/EditInvoice", payload);
