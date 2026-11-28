import { apiRequest, apiPost } from "./apiClient.js";

// Номенклатура (компоненты)
export const fetchAllComponents = () => apiRequest("/api/ReturnListDataComponent");
export const fetchComponentByArticle = (article) =>
    apiRequest(`/api/ReturnDataArticle/${encodeURIComponent(article)}`);
export const addComponent = (payload) => apiPost("/api/AddComponent", payload);
export const deleteComponent = (vendorCode) =>
    apiPost(`/api/AddComponent/${encodeURIComponent(vendorCode)}`, {});

// Цены поставщиков
export const fetchPricesByArticle = (article) =>
    apiRequest(`/api/ReturnPriceProviderArticle/${encodeURIComponent(article)}`);
export const fetchPricesByArticleList = (articles) =>
    apiPost("/api/ReturnPriceProviderListArticle", articles);
export const fetchBestPriceByArticleList = (articles) =>
    apiPost("/api/ReturnBestPriceProviderListArticle", articles);
export const fetchBestTimeByArticleList = (articles) =>
    apiPost("/api/ReturnBestTimeProviderListArticle", articles);
export const fetchEntryPurchasePrice = (payload) =>
    apiPost("/api/ReturnListEntryPurchasePrice", payload);
export const changePrice = (payload) => apiPost("/api/ChangePrice", payload);
