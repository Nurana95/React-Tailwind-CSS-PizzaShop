import { useEffect, useMemo, useState } from "react";
import { useCategoryFilterContext } from "../../Context/Filter/useContext";
import type { ProductsProps } from "../../Types";

export function usePagination() {
  const [currentPage, setCurrentPage] = useState(1);
  const { filteredProducts } = useCategoryFilterContext();
  const itemsPerPage = 6;

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;


  useEffect(() => {
    setCurrentPage(1);
  }, [filteredProducts.length]);

  const currentItems: ProductsProps[] = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const nextPage = () => goToPage(currentPage + 1);
  const prevPage = () => goToPage(currentPage - 1);


  function getPaginationRange(currentPage: number): (number | string)[] {
    return [
      1,

      ...(currentPage > 2 ? ['...'] : []),

      ...(currentPage === 3
        ? [3, 4]
        : currentPage === 4 || currentPage === 5
          ? [4, 5]
          : [2, 3]
      ),

      ...(currentPage < 3 ? ['...'] : []),
    ];
  }


  return {
    getPaginationRange,
    currentItems,
    currentPage,
    totalPages,
    goToPage,
    nextPage,
    prevPage,
  };
}
