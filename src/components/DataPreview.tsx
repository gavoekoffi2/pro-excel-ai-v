"use client";

import { useState } from "react";
import {
  TableCellsIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import type { FileData } from "@/types";

interface DataPreviewProps {
  data: FileData;
}

const ROWS_PER_PAGE = 10;

export default function DataPreview({ data }: DataPreviewProps) {
  const [currentPage, setCurrentPage] = useState(0);

  const columns = data.columns || [];
  const rows = data.rows || [];
  const totalPages = Math.ceil(rows.length / ROWS_PER_PAGE);
  const paginatedRows = rows.slice(
    currentPage * ROWS_PER_PAGE,
    (currentPage + 1) * ROWS_PER_PAGE
  );

  return (
    <div className="space-y-4">
      {/* Statistics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-blue-50 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-blue-700">{data.total_rows}</p>
          <p className="text-xs text-blue-600">Lignes</p>
        </div>
        <div className="bg-green-50 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-green-700">
            {data.total_columns}
          </p>
          <p className="text-xs text-green-600">Colonnes</p>
        </div>
        <div className="bg-purple-50 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-purple-700">
            {columns.filter((c) => c.type === "number").length}
          </p>
          <p className="text-xs text-purple-600">Numériques</p>
        </div>
        <div className="bg-orange-50 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-orange-700">
            {columns.filter((c) => c.type === "string" || c.type === "text")
              .length}
          </p>
          <p className="text-xs text-orange-600">Textuelles</p>
        </div>
      </div>

      {/* Column types */}
      <div className="flex flex-wrap gap-2">
        {columns.map((col) => (
          <span
            key={col.name}
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
          >
            <TableCellsIcon className="h-3 w-3 mr-1" />
            {col.name}
            <span className="ml-1 text-gray-400">({col.type})</span>
          </span>
        ))}
      </div>

      {/* Data table */}
      {rows.length > 0 && (
        <div className="overflow-x-auto border rounded-lg">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  #
                </th>
                {columns.map((col) => (
                  <th
                    key={col.name}
                    className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase whitespace-nowrap"
                  >
                    {col.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedRows.map((row, idx) => (
                <tr
                  key={idx}
                  className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="px-3 py-2 text-gray-400 text-xs">
                    {currentPage * ROWS_PER_PAGE + idx + 1}
                  </td>
                  {columns.map((col) => (
                    <td
                      key={col.name}
                      className="px-3 py-2 whitespace-nowrap text-gray-700 max-w-[200px] truncate"
                    >
                      {row[col.name] != null
                        ? String(row[col.name])
                        : "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Page {currentPage + 1} sur {totalPages}
          </p>
          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
              disabled={currentPage === 0}
              className="p-1 rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages - 1, p + 1))
              }
              disabled={currentPage === totalPages - 1}
              className="p-1 rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
