import React, { useEffect, useMemo, useState } from "react";
import Table from "../components/Table";
import Pagination from "../components/Pagination";
import type { Comment, SortOrder } from "../types/user";
import { sortArray } from "../utils";
import { ChevronsDownUp, Search } from "lucide-react";

const COMMENTS_URL = "https://jsonplaceholder.typicode.com/comments";

const LS = {
  search: "dash_search",
  page: "dash_page",
  pageSize: "dash_pageSize",
  sortKey: "dash_sortKey",
  sortOrder: "dash_sortOrder",
};

const Dashboard: React.FC = () => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState<string>(
    () => localStorage.getItem(LS.search) || ""
  );
  const [pageSize, setPageSize] = useState<number>(
    () => Number(localStorage.getItem(LS.pageSize)) || 10
  );
  const [page, setPage] = useState<number>(
    () => Number(localStorage.getItem(LS.page)) || 1
  );
  const [sortKey, setSortKey] = useState<keyof Comment | null>(() => {
    const k = localStorage.getItem(LS.sortKey);
    return k ? (k as keyof Comment) : null;
  });
  const [sortOrder, setSortOrder] = useState<SortOrder>(() => {
    const o = localStorage.getItem(LS.sortOrder);
    return o === "asc" || o === "desc" ? (o as SortOrder) : null;
  });

  useEffect(() => {
    setLoading(true);
    fetch(COMMENTS_URL)
      .then((r) => r.json())
      .then((data: Comment[]) => {
        setComments(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);
  useEffect(() => {
    localStorage.setItem(LS.search, search);
    localStorage.setItem(LS.pageSize, String(pageSize));
    localStorage.setItem(LS.page, String(page));
    localStorage.setItem(LS.sortKey, sortKey || "");
    localStorage.setItem(LS.sortOrder, sortOrder || "");
  }, [search, pageSize, page, sortKey, sortOrder]);

  const handleSort = (key: keyof Comment) => {
    if (sortKey !== key) {
      setSortKey(key);
      setSortOrder("asc");
    } else if (sortOrder === "asc") {
      setSortOrder("desc");
    } else if (sortOrder === "desc") {
      setSortKey(null);
      setSortOrder(null);
    } else {
      setSortOrder("asc");
    }
  };
  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    if (!s) return comments;
    return comments.filter(
      (c) =>
        c.name.toLowerCase().includes(s) ||
        c.email.toLowerCase().includes(s) ||
        String(c.postId).includes(s)
    );
  }, [comments, search]);

  const sorted = useMemo(
    () => sortArray(filtered, sortKey, sortOrder),
    [filtered, sortKey, sortOrder]
  );
  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [totalPages, page]);

  const current = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, page, pageSize]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mt-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
          <div className="flex items-center gap-4 flex-wrap">
            {["id", "name", "email"].map((key) => (
              <button
                key={key}
                onClick={() => handleSort(key as keyof Comment)}
                className="flex items-center    shadow-md   gap-1 px-3 py-1 bg-white  font-medium text-sm  text-gray-700   rounded"
              >
                {key.toUpperCase()}
                <ChevronsDownUp
                  size={16}
                  className={
                    sortKey === key
                      ? sortOrder === "asc"
                        ? "text-green-400"
                        : "text-red-400"
                      : "text-gray-300"
                  }
                />
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search name, email, post id..."
              className="w-full pl-10 pr-4 py-2 rounded shadow-md focus:outline-none text-black"
            />
          </div>
        </div>
        <div className="bg-white rounded shadow border overflow-x-auto">
          {loading ? (
            <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
              <svg
                className="animate-spin h-12 w-12 text-blue-500"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            </div>
          ) : (
            <Table
              data={current}
              onSort={handleSort}
              sortKey={sortKey}
              sortOrder={sortOrder}
            />
          )}
        </div>

        <div className="mt-4">
          <Pagination
            total={total}
            pageSize={pageSize}
            setPageSize={setPageSize}
            currentPage={page}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
