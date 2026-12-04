
// Удаляем роль пользователя в системе и токен, для повторной авторизации.
// Исправлено: у localStorage.clear() нет аргументов — он очищал ВСЕ хранилище.
function clearRoleId () {
    localStorage.removeItem("roleId");
    localStorage.removeItem("token");

    window.location = "/";
};


export default clearRoleId;
