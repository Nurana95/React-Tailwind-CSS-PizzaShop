import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import type { PaginationProps } from "../../../utils/Types";
import { usePagination } from "../../../utils/hooks/Pagination";


export default function Pagination({
  currentPage,
  totalPages,
  goToPage,
  nextPage,
  prevPage,
}: PaginationProps) {
  const { getPaginationRange } = usePagination()
  const paginationRange = getPaginationRange(currentPage);
  return (
    <div className="flex items-center gap-[30px] mt-[85px]">
      {/* Prev button */}
      <button onClick={prevPage}
        disabled={currentPage === 1} className="bg-[#2B1B06] d-flexCenter text-white rounded-[15px] w-[55px] h-[55px]">
        <BsChevronLeft size={30} />
      </button>

      {/* Page numbers */}
      {paginationRange.map((page, index) => {
        if (page === "...") {
    return <span key={`dots-${index}`} className="px-2">...</span>;
        }

        return (
          <button
            key={page}
            onClick={() => goToPage(Number(page))}
            className={`rounded-[15px] w-[55px] h-[55px] font-semibold ${currentPage === page
                ? "bg-[#2B1B06] text-white"
                : "bg-primaryLight text-primary"
              }`}
          >
            {page}
          </button>
        );
      })}

      {/* Next button */}
      <button onClick={nextPage}
        disabled={currentPage === totalPages || totalPages === 0}
        className="bg-[#2B1B06] d-flexCenter text-white  rounded-[15px] w-[55px] h-[55px]">
        <BsChevronRight size={30} />
      </button>
    </div>
  );
};

