import { useEffect, useState } from "react";
import {
    fetchProviders,
    fetchManufacturers,
    fetchUnitMeasurements,
} from "../api/referenceApi.js";

/**
 * Загрузка справочников (поставщики / производители / единицы измерения).
 * Один хук вместо трёх почти идентичных функций load*(),
 * дублировавшихся в AddComponentApplication, EditPriceComponent,
 * EditSupplyComponent, InformationPanel и др.
 */
export function useReferenceData({ providers = false, manufacturers = false, unitMeasurements = false } = {}) {
    const [providersList, setProvidersList] = useState([]);
    const [manufacturersList, setManufacturersList] = useState([]);
    const [unitMeasurementsList, setUnitMeasurementsList] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (providers) {
            fetchProviders()
                .then((result) => setProvidersList(result.providers || []))
                .catch(setError);
        }
        if (manufacturers) {
            fetchManufacturers()
                .then((result) => setManufacturersList(result.manufacturer || []))
                .catch(setError);
        }
        if (unitMeasurements) {
            fetchUnitMeasurements()
                .then((result) => setUnitMeasurementsList(result.unitMeasurement || []))
                .catch(setError);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [providers, manufacturers, unitMeasurements]);

    return {
        providers: providersList,
        manufacturers: manufacturersList,
        unitMeasurements: unitMeasurementsList,
        error,
    };
}

export default useReferenceData;
