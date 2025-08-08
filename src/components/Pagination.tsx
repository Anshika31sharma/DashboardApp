import React from "react";

interface Props {
  total: number;
  pageSize: number;
  setPageSize?: (size: number) => void;
  currentPage: number;
  onPageChange: (p: number) => void;
  onPageSizeChange?: (size: number) => void;
}

const Pagination: React.FC<Props> = ({
  total,
  pageSize,
  setPageSize,
  currentPage,
  onPageChange,
  onPageSizeChange,
}) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const setPage = (page: number) => {
    onPageChange(page);
  };

  return (
    <div className="flex justify-end  items-center gap-4 text-sm mt-4">
      <div className="text-gray-600">
        {`${(currentPage - 1) * pageSize + 1}-${Math.min(
          total,
          currentPage * pageSize
        )} of ${total} items`}
      </div>
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="px-2 py-1 rounded border border-gray-300 bg-white disabled:opacity-50"
      >
        &lt;
      </button>
      {[...Array(totalPages)]
        .map((_, i) => i + 1)
        .slice(0, 2)
        .map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`px-2 py-1 rounded border border-gray-300 ${
              p === currentPage ? "bg-brand text-white" : "bg-white"
            }`}
          >
            {p}
          </button>
        ))}

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="px-2 py-1 rounded border border-gray-300 bg-white disabled:opacity-50"
      >
        &gt;
      </button>
      {onPageSizeChange && (
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="border border-gray-300 rounded px-2 py-1 bg-white"
        >
          {[10, 20, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size} / Page
            </option>
          ))}
        </select>
      )}
      <select
        value={pageSize}
        onChange={(e) => {
          if (setPageSize) {
            setPageSize(Number(e.target.value));
          }
          setPage(1);
        }}
        className="ml-2 px-2 py-2 rounded border text-black"
        aria-label="Select page size"
      >
        {[10, 25, 50, 100].map((size) => (
          <option key={size} value={size}>
            {size} / page
          </option>
        ))}
      </select>
    </div>
  );
};

export default Pagination;
