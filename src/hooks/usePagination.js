import { useState } from "react";

/**
 * Общая логика постраничной навигации.
 * Ранее ~30 строк с currentPage/handleNextPage/handlePrevPage
 * копировались минимум в четырёх компонентах.
 */
export function usePagination(items, itemsPerPage = 8) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage));
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * itemsPerPage;
    const currentItems = items.slice(startIndex, startIndex + itemsPerPage);

    const goToPage = (page) =>
        setCurrentPage(Math.min(Math.max(1, page), totalPages));
    const nextPage = () => goToPage(safePage + 1);
    const prevPage = () => goToPage(safePage - 1);

    return {
        currentPage: safePage,
        totalPages,
        currentItems,
        goToPage,
        nextPage,
        prevPage,
        setCurrentPage,
    };
}

export default usePagination;
