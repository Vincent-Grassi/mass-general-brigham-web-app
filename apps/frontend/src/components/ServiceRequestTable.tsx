"use client";
import { Link } from 'react-router-dom';
import { cn } from "@/lib/utils";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuPortal,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pagination, PaginationContent, PaginationItem } from "@/components/ui/pagination";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    ColumnDef,
    ColumnFiltersState,
    FilterFn,
    PaginationState,
    Row,
    SortingState,
    VisibilityState,
    flexRender,
    getCoreRowModel,
    getFacetedUniqueValues,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import {
    ChevronDown,
    ChevronFirst,
    ChevronLast,
    ChevronLeft,
    ChevronRight,
    ChevronUp,
    CircleAlert,
    CircleX,
    Columns3,
    Ellipsis,
    Filter,
    ListFilter,
    Plus,
    Trash,
} from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ServiceReq, fetchServiceReq } from "@/components/backend/serviceReqsTypes"

export type InterpreterRow = {
    id: string
    employeeName: string
    roomNumber: string
    language?: string
    requestTime: string
}

export const columns: ColumnDef<InterpreterRow>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && "indeterminate")
                }
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },

    // THESE ARE NOT PULLING FROM DATABASE ACCURATELY BECAUSE SOME FIELDS HAVE NOT BEEN CREATED IN THE DB YET (FIX)
    {
        accessorKey: "employeeName",
        header: "Request Type",
        cell: ({ row }) => row.getValue("employeeName"),
    },
    {
        accessorKey: "employeeName",
        header: "Employee",
        cell: ({ row }) => row.getValue("employeeName"),
    },
    {
        accessorKey: "language",
        header: "Priority",
        cell: ({ row }) => row.getValue("language"),
    },
    {
        accessorKey: "roomNumber",
        header: "Location",
        cell: ({ row }) => row.getValue("roomNumber"),
    },
    {
        accessorKey: "roomNumber",
        header: "Status",
        cell: ({ row }) => row.getValue("roomNumber"),
    },
    {
        accessorKey: "requestTime",
        header: "Request Time",
        cell: ({ row }) => row.getValue("requestTime"),
    },
]

export default function InterpreterDataTable() {
    const [data, setData] = useState<InterpreterRow[]>([])
    const [filter, setFilter] = useState<string>("")
    const [sorting, setSorting] = useState<SortingState>([])
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
    const [rowSelection, setRowSelection] = useState({})

    useEffect(() => {
        async function load() {
            try {
                const rawData = await fetchServiceReq()
                const formatted: InterpreterRow[] = rawData.map((item, index) => ({
                    id: String(index),
                    employeeName: item.employee?.firstName || "Unknown",
                    roomNumber: String(item.roomNum),
                    language: item.languageInterpreter?.language,
                    requestTime: new Date(item.requestTime).toLocaleString(),
                }))
                setData(formatted)
            } catch (err) {
                console.error("Error fetching data:", err)
            }
        }
        load()
    }, [])

    const table = useReactTable({
        data,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
        },
    })

    const handleDeleteRows = () => {
        const selectedRowIds = Object.keys(rowSelection);
        if (selectedRowIds.length > 0) {
            const updatedData = data.filter((item) => !selectedRowIds.includes(item.id));
            setData(updatedData); // Remove the selected rows from the data
            setRowSelection({}); // Clear row selection after deletion
        }
    };

    return (
        <div className="w-full flex justify-center">
            <div className="w-full max-w-6xl">
                <div className="flex items-center justify-between py-4">
                    {/* Filter and Status section */}
                    <div className="flex items-center space-x-3">
                        <Input
                            placeholder="Filter by employee..."
                            value={(table.getColumn("employeeName")?.getFilterValue() as string) ?? ""}
                            onChange={(event) =>
                                table.getColumn("employeeName")?.setFilterValue(event.target.value)
                            }
                            className="max-w-sm"
                        />
                        <DropdownMenu>
                            <DropdownMenuTrigger>
                                <Button variant="outline" className="flex items-center">
                                    View <ChevronDown />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                {/* Dynamically render columns for selection */}
                                {table
                                    .getAllColumns()
                                    .filter((column) => column.getCanHide())
                                    .map((column) => (
                                        <DropdownMenuCheckboxItem
                                            key={column.id}
                                            checked={column.getIsVisible()}
                                            onCheckedChange={(value) => column.toggleVisibility(!!value)}
                                        >
                                            {column.id}
                                        </DropdownMenuCheckboxItem>
                                    ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                        {/* Status button */}
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="outline">
                                    <Filter
                                        className="-ms-1 me-2 opacity-60"
                                        size={16}
                                        strokeWidth={2}
                                        aria-hidden="true"
                                    />
                                    Status
                                </Button>
                            </PopoverTrigger>
                        </Popover>
                    </div>

                    {/* Create Request Button  and delete aligned to the right */}
                    <div className="ml-auto">
                        {/* Delete button */}
                        {Object.keys(rowSelection).length > 0 && (
                            <Button
                                variant="outline"
                                onClick={handleDeleteRows}
                                className="ml-auto"
                            >
                                <Trash
                                    className="-ms-1 me-2 opacity-60"
                                    size={16}
                                    strokeWidth={2}
                                    aria-hidden="true"
                                />
                                Delete
                            </Button>
                        )}
                        <DropdownMenu>
                            <DropdownMenuTrigger>
                                <Button variant="outline" className="ml-auto">
                                    <Plus className="-ms-1 me-2 opacity-60" size={16} strokeWidth={2} aria-hidden="true" />
                                    Create Request
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <Link to="/form" className="inline-flex flex-col items-center">
                                    <DropdownMenuItem>Language Interpreter</DropdownMenuItem>
                                </Link>
                                <br />
                                <Link to="/maintenance-form" className="inline-flex flex-col items-center">
                                    <DropdownMenuItem>Maintenance</DropdownMenuItem>
                                </Link>
                                <br />
                                <Link to="/security-form" className="inline-flex flex-col items-center">
                                    <DropdownMenuItem>Security</DropdownMenuItem>
                                </Link>
                                <br />
                                <Link to="/sanitation-form" className="inline-flex flex-col items-center">
                                    <DropdownMenuItem>Sanitation</DropdownMenuItem>
                                </Link>
                                {/* Add more request types as needed */}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            {table.getHeaderGroups().map((headerGroup) => (
                                <TableRow key={headerGroup.id}>
                                    {headerGroup.headers.map((header) => (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    ))}
                                </TableRow>
                            ))}
                        </TableHeader>
                        <TableBody>
                            {table.getRowModel().rows?.length ? (
                                table.getRowModel().rows.map((row) => (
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
                                    <TableCell colSpan={columns.length} className="h-24 text-center">
                                        No results.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>

                <div className="flex items-center justify-end space-x-2 py-4">
                    <div className="flex-1 text-sm text-muted-foreground">
                        {table.getFilteredSelectedRowModel().rows.length} of {" "}
                        {table.getFilteredRowModel().rows.length} row(s) selected.
                    </div>
                    <div className="space-x-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                        >
                            Previous
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}