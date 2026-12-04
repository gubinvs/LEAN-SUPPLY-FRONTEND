import { apiRequest, apiPost } from "./apiClient.js";

// Пользователи, компании и авторизация

export const registration = (payload) => apiPost("/api/Registration", payload);
export const autorization = (payload) => apiPost("/api/Autorization", payload);
export const activationEmail = (payload) => apiPost("/api/ActivationEmail", payload);
export const updatePassword = (payload) => apiPost("/api/UpdatePassword", payload);

export const fetchCompanies = () => apiRequest("/api/ReturnListCompany");
export const addInformationCompany = (payload) => apiPost("/api/AddInformationCompany", payload);
export const editInformationCollaborator = (payload) =>
    apiPost("/api/EditInformationCollaborator", payload);
export const fetchDataInfoPanel = (guidIdCollaborator) =>
    apiRequest(`/api/DataInfoPanel/${guidIdCollaborator}`);
