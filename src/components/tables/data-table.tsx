"use client"

import * as React from "react"
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  ColumnDef,
  VisibilityState,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "../ui/button";

interface DataTableProps<TData> {
  columns: ColumnDef<TData>[];
  data: TData[];
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  columnVisibility?: VisibilityState;
  onColumnVisibilityChange?: (visibility: VisibilityState) => void;
  searchableColumns?: string[]; // Array of column IDs to search in
}

export default function DataTable<TData>({
  columns,
  data,
  searchValue = "",
  onSearchChange,
  columnVisibility,
  onColumnVisibilityChange,
  searchableColumns,
}: DataTableProps<TData>) {
  const [internalSearchValue, setInternalSearchValue] = React.useState(searchValue);
  const [internalColumnVisibility, setInternalColumnVisibility] = React.useState<VisibilityState>(
    columnVisibility || {}
  );

  // Use internal state if no external handlers provided
  const currentSearchValue = onSearchChange ? searchValue : internalSearchValue;
  const currentColumnVisibility = onColumnVisibilityChange ? columnVisibility || {} : internalColumnVisibility;

  const handleSearchChange = (value: string) => {
    if (onSearchChange) {
      onSearchChange(value);
    } else {
      setInternalSearchValue(value);
    }
  };

  const handleColumnVisibilityChange = (updaterOrValue: VisibilityState | ((old: VisibilityState) => VisibilityState)) => {
    const newVisibility = typeof updaterOrValue === 'function'
      ? updaterOrValue(currentColumnVisibility)
      : updaterOrValue;

    if (onColumnVisibilityChange) {
      onColumnVisibilityChange(newVisibility);
    } else {
      setInternalColumnVisibility(newVisibility);
    }
  };

  // Custom global filter function for specific columns
  const customGlobalFilterFn = React.useCallback((row: any, _columnId: string, value: string) => {
    if (!value) return true;

    if (!searchableColumns || searchableColumns.length === 0) {
      // If no searchable columns specified, search all columns (default behavior)
      const searchValue = String(value).toLowerCase();
      return columns.some((col: any) => {
        const cellValue = String(row.getValue(col.accessorKey || col.id || ''));
        return cellValue.toLowerCase().includes(searchValue);
      });
    }

    // Search only in specified columns
    const searchValue = String(value).toLowerCase();
    return searchableColumns.some((columnId) => {
      try {
        const cellValue = String(row.getValue(columnId));
        return cellValue.toLowerCase().includes(searchValue);
      } catch {
        return false;
      }
    });
  }, [searchableColumns, columns]);

  const tableInstance = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    globalFilterFn: customGlobalFilterFn,
    state: {
      globalFilter: currentSearchValue,
      columnVisibility: currentColumnVisibility,
    },
    onGlobalFilterChange: handleSearchChange,
    onColumnVisibilityChange: handleColumnVisibilityChange,
  });
  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {tableInstance.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} colSpan={header.colSpan} className="border">
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {tableInstance.getRowModel().rows?.length ? (
              tableInstance.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="text-muted-foreground flex-1 text-sm">
          Showing {tableInstance.getRowModel().rows.length} of{" "}
          {tableInstance.getFilteredRowModel().rows.length} row(s).
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => tableInstance.previousPage()}
            disabled={!tableInstance.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => tableInstance.nextPage()}
            disabled={!tableInstance.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
