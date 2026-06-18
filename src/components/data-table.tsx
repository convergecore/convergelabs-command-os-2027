"use client";

import { flexRender, getCoreRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function DataTable<TData>({ data, columns, empty = "Sem registos mockados para este filtro." }: { data: TData[]; columns: ColumnDef<TData>[]; empty?: string }) {
  // TanStack Table deliberately returns callable table state; React Compiler must not memoize this hook.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <div className="overflow-hidden rounded-lg border border-white/[0.07]">
      <div className="overflow-x-auto">
        <Table className="min-w-[720px]">
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id} className="border-white/[0.07] bg-white/[0.025] hover:bg-white/[0.025]">
                {group.headers.map((header) => (
                  <TableHead key={header.id} className="h-9 px-3 text-[9px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} className="border-white/[0.055] hover:bg-white/[0.025]">
                {row.getVisibleCells().map((cell) => <TableCell key={cell.id} className="h-11 px-3 text-xs text-zinc-300">{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>)}
              </TableRow>
            )) : (
              <TableRow><TableCell colSpan={columns.length} className="h-32 text-center text-xs text-zinc-500">{empty}</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
