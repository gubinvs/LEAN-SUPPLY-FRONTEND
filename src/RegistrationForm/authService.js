import { autorization } from "../api/usersApi.js";
import { ROLE_ADMIN, ROLE_PROVIDER } from "../js/roleMap.js";

// Маршрут главной страницы в зависимости от роли пользователя
const ROLE_HOME_PAGE = {
  [ROLE_ADMIN]: "/ApplicationPanelAdmin",
  [ROLE_PROVIDER]: "/ApplicationPanelProvider",
};

export const handleLoginSubmit = async (email, password, setMessage) => {
  try {
    const data = await autorization({ email, password });

    if (data.token !== undefined && data.roleId !== undefined) {
      // Запишем в хранилище токен пользователя
      localStorage.setItem("token", data.token);
      // Запишем в хранилище роль в системе пользователя
      localStorage.setItem("roleId", data.roleId);
      // Запишем в хранилище guidId пользователя
      localStorage.setItem("guidIdCollaborator", data.guidIdCollaborator);

      window.location.href =
        ROLE_HOME_PAGE[data.roleId.toLowerCase()] || "/ApplicationPanelCustomer";
    } else {
      setMessage(data.message || "Неизвестная ошибка.");
    }
  } catch (error) {
    console.error("Ошибка при авторизации:", error);
    setMessage("Ошибка соединения с сервером.");
  }
};

export const redirectToRegistration = () => {
  window.location.href = "/Registration";
};

export const redirectToPasswordRecovery = () => {
  window.location.href = "/UpdatePassword";
};
