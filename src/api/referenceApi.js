import { apiRequest, apiPost } from "./apiClient.js";

// Справочники: поставщики, производители, единицы измерения

export const fetchProviders = () => apiRequest("/api/ReturnListProvider");
export const fetchManufacturers = () => apiRequest("/api/ReturnListManufacturer");
export const fetchUnitMeasurements = () => apiRequest("/api/ReturnListUnitMeasurement");

export const addCompanyProvider = (payload) => apiPost("/api/AddCompanyProvider", payload);
export const addProviderManufacturer = (payload) =>
    apiPost("/v1/AddRecordProviderManufacturer", payload);
export const fetchProviderManufacturer = (payload) =>
    apiPost("/api/ReturnListProviderManufacturer", payload);
export const fetchInfoCollaboratorProvider = (guid) =>
    apiRequest(`/api/ReturnInfoCollaboratorProvider?guid=${encodeURIComponent(guid)}`);
