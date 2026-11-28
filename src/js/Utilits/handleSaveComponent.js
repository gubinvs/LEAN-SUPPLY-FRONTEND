import { addComponent } from "../../api/componentsApi.js";

// Отправляем данные на сервер для редактирования базы данных
// selectedManufacturer наименование производителя
// manufacturer массив данных производителей
// unitMeasurement  массив с данными о единицах измерения

export const handleSaveComponent = async (
    vendorCode,
    name,
    selectedManufacturer,
    selectedUnit,
    manufacturer,
    unitMeasurement
) => {
    // Валидацию вынесли ПЕРЕД отправкой запроса и записью в localStorage
    if (vendorCode.includes("/")) {
        alert("Артикул не должен содержать символ '/'. Пожалуйста, используйте другой.");
        return;
    }

    const selectedManuf = manufacturer.find(item => item.nameManufacturer === selectedManufacturer);
    const guidIdManufact = selectedManuf ? selectedManuf.guidIdManufacturer : null;

    const selectedUn = unitMeasurement.find(item => item.nameUnitMeasurement === selectedUnit);
    const guidIdUnit = selectedUn ? selectedUn.guidIdUnitMeasurement : null;

    const requestBody = {
        vendorCodeComponent: vendorCode,
        nameComponent: name,
        guidIdManufacturer: guidIdManufact,
        guidIdUnitMeasurement: guidIdUnit
    };

    //Записываем последнее значение в браузер
    localStorage.setItem("handleSaveComponent", vendorCode);

    // Удаляем из браузера записи последних вводимых символов в поля артикул и наименование
    localStorage.removeItem("articlePreviousEntry");
    localStorage.removeItem("namePreviousEntry");
    localStorage.removeItem("selectedManufacturerPreviousEntry");
    localStorage.removeItem("selectedUnitPreviousEntry");

    try {
        await addComponent(requestBody);
        alert("Компонент успешно записан.");
        window.location.reload();
    } catch (error) {
        alert("Сетевая ошибка: " + error.message);
    }
};
