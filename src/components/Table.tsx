import React from "react";
import type { Comment } from "../types/user";
import type { SortOrder } from "../types/user";

interface Props {
  data: Comment[];
  onSort: (key: keyof Comment) => void;
  sortKey: keyof Comment | null;
  sortOrder: SortOrder;
}

const Table: React.FC<Props> = ({ data }) => {
  const header = (label: string, key?: keyof Comment) => (
    <th
      className={`cursor-pointer text-left py-3 px-4 select-none ${
        key ? "hover:text-brand" : ""
      }`}
    >
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
      </div>
    </th>
  );

  return (
    <div className="rounded-lg p-0">
      <table className="w-full min-w-[720px] border-collapse">
        <thead>
          <tr className="bg-gray-300 rounded-t-md">
            {header("Post ID", "postId")}
            {header("Name", "name")}
            {header("Email", "email")}
            {header("Comment")}
          </tr>
        </thead>
        <tbody>
          {data.map((c) => (
            <tr key={c.id} className="bg-white border-b hover:bg-gray-50">
              <td className="py-3 px-4 text-sm text-gray-700 w-24 min-w-[6rem]">
                {c.postId}
              </td>

              <td className="py-3 px-4 text-sm text-gray-800">{c.name}</td>
              <td className="py-3 px-4 text-sm text-gray-600">{c.email}</td>
              <td className="py-3 px-4 text-sm text-gray-700">
                {c.body.slice(0, 40)}
                {c.body.length > 40 && "..."}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
