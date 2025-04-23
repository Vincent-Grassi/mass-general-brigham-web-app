"use client";
import { Link } from 'react-router-dom';

import { cn } from "@/lib/utils";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogFooter,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pagination, PaginationContent, PaginationItem } from "@/components/ui/pagination";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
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
    Columns3,
    Filter,
    Plus,
    Trash,
} from "lucide-react";
import { useEffect, useId, useMemo, useState } from "react";
import {
    fetchServiceReq,
    LanguageInterpreter,
    Security,
    Sanitation,
    Maintenance
} from "@/components/formPackage/FormInterfaces.ts"
import {API_ROUTES} from "common/src/constants.ts";
import axios from "axios";
import ProtectedRoutes from "./ProtectedRoutes";

export type InterpreterRow = {
    key: string;
    id: string
    employeeName: string
    roomNumber: string
    department: string
    hospital: string
    requestTime: string
    status: string
    priority: string
    languageInterpreter?: LanguageInterpreter
    security?: Security
    sanitation?: Sanitation
    maintenance?: Maintenance
}

const multiColumnFilterFn: FilterFn<InterpreterRow> = (row, columnId, filterValue) => {
    const searchableRowContent = `${row.original.employeeName} `.toLowerCase();
    const searchTerm = (filterValue ?? "").toLowerCase();
    return searchableRowContent.includes(searchTerm);
};

const statusFilterFn: FilterFn<InterpreterRow> = (row, columnId, filterValue: string[]) => {
    if (!filterValue?.length) return true;
    const status = row.getValue(columnId) as string;
    return filterValue.includes(status);
};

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
                className="translate-y-[2px]"

            />
        ),
        cell: ({ row }) => (
            <Checkbox

                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
                className="translate-y-[2px]"
            />

        ),
        size: 10,
        enableSorting: false,
        enableHiding: false,
    },

    {
        accessorKey: "requestType",
        header: "Request Type",
        cell: ({ row }) => {
            const { languageInterpreter, security, sanitation, maintenance} = row.original;

            if (languageInterpreter != null) {
                return <span>Language Interpreter</span>;
            } else if (security != null) {
                return <span>Security</span>;
             } else if (maintenance != null) {
                 return <span>Maintenance</span>;
             } else if (sanitation != null) {
                 return <span>Sanitation</span>;
            }
            else {
                return <span className="italic text-muted-foreground">Unknown</span>;
            }
        }
    },
    {
        accessorKey: "priority",
        header: "Priority",
        cell: ({ row }) => {
            const status = String(row.getValue("priority"));
            const bgClass =
                status === "Low"
                    ? "bg-green-500 text-white"
                    : status === "Emergency"
                        ? "bg-red-500 text-white"
                        : status === "Medium"
                            ? "bg-amber-400 text-white"
                            : status === "High"
                                ? "bg-orange-500 text-white"
                                : "bg-neutral-500 text-white";
            return (
                <Badge className={cn(bgClass, "px-2 py-1 rounded")}>
                    {status}
                </Badge>
            );
        },

    },
    {
        accessorKey: "employeeName",
        header: "Employee",
        cell: ({ row }) => row.getValue("employeeName"),
    },
    {
        accessorKey: "roomNumber",
        header: "Location",
        cell: ({ row }) => row.getValue("roomNumber"),
    },
    {
        accessorKey: "requestTime",
        header: "Request Time",
        cell: ({ row }) => row.getValue("requestTime"),
    },

    {
        header: "Status",
        accessorKey: "status",
        cell: ({ row }) => {
            const status = String(row.getValue("status"));
            const bgClass =
                status === "Assigned"
                    ? "bg-blue-400 text-white"
                    : status === "Unassigned"
                        ? "bg-blue-300 text-white"
                        : status === "Done"
                            ? "bg-blue-900 text-white"
                            : status === "Working"
                                ? "bg-blue-600 text-white"
                                : "bg-neutral-500 text-white";
            return (
                <Badge className={cn(bgClass, "px-2 py-1 rounded")}>
                    {status}
                </Badge>
            );
        },
        size: 100,
        filterFn: statusFilterFn,
    },

]

export default function InterpreterDataTable() {
    const id = useId();
    const [data, setData] = useState<InterpreterRow[]>([])
    const [filter, setFilter] = useState<string>("")
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0,
        pageSize: 10,
    });
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
    const [rowSelection, setRowSelection] = useState({})
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [sorting, setSorting] = useState<SortingState>([
        {
            id: "name",
            desc: false,
        },
    ]);

    useEffect(() => {
        async function load() {
            try {
                const rawData = await fetchServiceReq()
                const formatted: InterpreterRow[] = rawData.map((item, index) => ({
                    id: String(index),
                    key: String(item.id),
                    employeeName: item.employee?.firstName || "Unknown",
                    roomNumber: String(item.roomNum),
                    department: item.department,
                    requestTime: new Date(item.requestTime).toLocaleString(),
                    status: item.status,
                    priority: item.priority,
                    hospital: item.hospital,
                    languageInterpreter: item.languageInterpreter,
                    security: item.security,
                    sanitation: item.sanitation,
                    maintenance: item.maintenance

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
        onPaginationChange: setPagination,
        getSortedRowModel: getSortedRowModel(),
        enableSortingRemoval: false,
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        getFacetedUniqueValues: getFacetedUniqueValues(),
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
            pagination,
        },
    })


    // Get unique status values
    const uniqueStatusValues = useMemo(() => {
        const statusColumn = table.getColumn("status");

        if (!statusColumn) return [];

        const values = Array.from(statusColumn.getFacetedUniqueValues().keys());

        return values.sort();
    }, [table.getColumn("status")?.getFacetedUniqueValues()]);

    // Get counts for each status
    const statusCounts = useMemo(() => {
        const statusColumn = table.getColumn("status");
        if (!statusColumn) return new Map();
        return statusColumn.getFacetedUniqueValues();
    }, [table.getColumn("status")?.getFacetedUniqueValues()]);

    const selectedStatuses = useMemo(() => {
        const filterValue = table.getColumn("status")?.getFilterValue() as string[];
        return filterValue ?? [];
    }, [table.getColumn("status")?.getFilterValue()]);

    const handleStatusChange = (checked: boolean, value: string) => {
        const filterValue = table.getColumn("status")?.getFilterValue() as string[];
        const newFilterValue = filterValue ? [...filterValue] : [];

        if (checked) {
            newFilterValue.push(value);
        } else {
            const index = newFilterValue.indexOf(value);
            if (index > -1) {
                newFilterValue.splice(index, 1);
            }
        }

        table.getColumn("status")?.setFilterValue(newFilterValue.length ? newFilterValue : undefined);
    };

    const handleDeleteRows = async () => {
        const selectedID = Object.keys(rowSelection);
        const selectedDBID = selectedID
            .map(ID => {
                const row = data.find(item => item.id === ID);
                return row ? row.key : null;
            })
            .filter(Boolean);

        if (selectedDBID.length > 0) {
            try {
                await Promise.all(
                    selectedDBID.map(DBID =>
                        axios.delete(`http://localhost:3001/api/servicereqs/${DBID}`)
                    )
                );
                const updatedData = data.filter(item => !selectedDBID.includes(item.key));
                setData(updatedData);
                setRowSelection({});
                setShowDeleteConfirm(false);
            } catch (error) {
                console.error("Error deleting rows:", error);
            }
        }
    };

    return (
        <ProtectedRoutes>
            <div className="w-full flex justify-center">
                <div className="w-full max-w-6xl">
                    <div className="flex items-center justify-between py-4">
                        {/* filter and status */}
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
                                    <Button variant="outline" className="bg-[#033F73] flex items-center">
                                        <Columns3 className="ml-2" />View
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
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
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" className="bg-[#033F73] flex items-center">
                                        <Filter
                                            className="ml-2"
                                        />
                                        Status
                                        {selectedStatuses.length > 0 && (
                                            <span className="-me-1 ms-3 inline-flex h-5 max-h-full items-center rounded border border-border bg-background px-1 font-[inherit] text-[0.625rem] font-medium text-muted-foreground/70">{selectedStatuses.length}</span>
                                        )}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="min-w-36 p-3" align="start">
                                    <div className="space-y-3">
                                        <div className="text-xs font-medium text-muted-foreground">Filters</div>
                                        <div className="space-y-3">
                                            {uniqueStatusValues.map((value, i) => (
                                                <div key={value} className="flex items-center gap-2">
                                                    <Checkbox
                                                        id={`${id}-${i}`}
                                                        checked={selectedStatuses.includes(value)}
                                                        onCheckedChange={(checked: boolean) => handleStatusChange(checked, value)}
                                                    />
                                                    <Label
                                                        htmlFor={`${id}-${i}`}
                                                        className="flex grow justify-between gap-2 font-normal"
                                                    >
                                                        {value}{" "}
                                                        <span className="ms-2 text-xs text-muted-foreground">{statusCounts.get(value)}</span>
                                                    </Label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        </div>

                        {/* create request and delete button aligned to table on right */}
                        <div className="ml-auto">
                            {Object.keys(rowSelection).length > 0 && (
                                <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="outline" className="bg-[#033F73] flex items-center">
                                            <Trash size={16} className="mr-2 opacity-60" />
                                            Delete
                                            <span className="-me-1 ms-3 inline-flex h-5 items-center rounded border border-border bg-background px-1 font-medium text-muted-foreground/70">
                                            {Object.keys(rowSelection).length}
                                        </span>
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <div className="flex flex-col gap-2 max-sm:items-center sm:flex-row sm:gap-4">
                                            <div className="flex size-9 items-center justify-center rounded-full border border-border">
                                                <Trash className="opacity-80" size={16} strokeWidth={2} aria-hidden="true" />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <h3 className="font-semibold">Are you sure you want to delete {Object.keys(rowSelection).length} rows?</h3>
                                                <p>This action cannot be undone. This will permanently delete the selected rows. (lol, it just deleting locally for now, just delete and reload :))</p>
                                            </div>
                                        </div>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel onClick={() => setShowDeleteConfirm(false)}>Cancel</AlertDialogCancel>
                                            <AlertDialogAction onClick={handleDeleteRows}>Delete</AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            )}
                            <DropdownMenu>
                                <DropdownMenuTrigger>
                                    <Button variant="outline" className="bg-[#033F73] flex items-center">
                                        <Plus className="-ms-1 me-2 opacity-60" size={16} strokeWidth={2} aria-hidden="true" />
                                        Create Request
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <Link to="/lang-form" className="inline-flex flex-col items-center">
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
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                    <div className="w-full flex justify-center mt-8">
                        <div className="w-full max-w-6xl">
                            <div className="flex items-center justify-between py-4">
                                {/* filter and status */}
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
                                            <Button variant="outline" className="bg-[#033F73] flex items-center">
                                                <Columns3 className="ml-2" />View
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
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
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button variant="outline" className="bg-[#033F73] flex items-center">
                                                <Filter
                                                    className="ml-2"
                                                />
                                                Status
                                                {selectedStatuses.length > 0 && (
                                                    <span className="-me-1 ms-3 inline-flex h-5 max-h-full items-center rounded border border-border bg-background px-1 font-[inherit] text-[0.625rem] font-medium text-muted-foreground/70">{selectedStatuses.length}</span>
                                                )}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="min-w-36 p-3" align="start">
                                            <div className="space-y-3">
                                                <div className="text-xs font-medium text-muted-foreground">Filters</div>
                                                <div className="space-y-3">
                                                    {uniqueStatusValues.map((value, i) => (
                                                        <div key={value} className="flex items-center gap-2">
                                                            <Checkbox
                                                                id={`${id}-${i}`}
                                                                checked={selectedStatuses.includes(value)}
                                                                onCheckedChange={(checked: boolean) => handleStatusChange(checked, value)}
                                                            />
                                                            <Label
                                                                htmlFor={`${id}-${i}`}
                                                                className="flex grow justify-between gap-2 font-normal"
                                                            >
                                                                {value}{" "}
                                                                <span className="ms-2 text-xs text-muted-foreground">{statusCounts.get(value)}</span>
                                                            </Label>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </PopoverContent>
                                    </Popover>
                                </div>
                                {/* create request and delete button aligned to table on right */}
                                <div className="flex justify-end items-center gap-4">
                                    <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
                                        <AlertDialogTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className="bg-primary flex items-center"
                                                disabled={Object.keys(rowSelection).length === 0}
                                            >
                                                <Trash size={16} className="mr-2 opacity-60" />
                                                Delete
                                                <span className="-me-1 ms-3 inline-flex h-5 items-center rounded border border-border bg-background px-1 font-medium text-muted-foreground/70">
                                        {Object.keys(rowSelection).length}
                                    </span>
                                            </Button>
                                        </AlertDialogTrigger>

                                        <AlertDialogContent>
                                            <div className="flex flex-col gap-2 max-sm:items-center sm:flex-row sm:gap-4">
                                                <div className="flex size-9 items-center justify-center rounded-full border border-border">
                                                    <Trash className="opacity-80" size={16} strokeWidth={2} aria-hidden="true" />
                                                </div>
                                                <div className="flex flex-col gap-2">
                                                    <h3 className="font-semibold">Are you sure you want to delete {Object.keys(rowSelection).length} rows?</h3>
                                                    <p>This action cannot be undone. This will permanently delete the selected rows. (lol, it just deleting locally for now, just delete and reload :))</p>
                                                </div>
                                            </div>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel onClick={() => setShowDeleteConfirm(false)}>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={handleDeleteRows}>Delete</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>

                                    <DropdownMenu>
                                        <DropdownMenuTrigger>
                                            <Button variant="outline" className="bg-primary flex items-center">
                                                <Plus className="-ms-1 me-2 opacity-60" size={16} strokeWidth={2} aria-hidden="true" />
                                                Create Request
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <Link to="/lang-form" className="inline-flex flex-col items-center">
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
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </div>

                            <div className="rounded-md border-4 border-solid border-primary">
                                <Table className="bg-white">
                                    <TableHeader>
                                        {table.getHeaderGroups().map((headerGroup) => (
                                            <TableRow className="border-b-4 border-primary" key={headerGroup.id}>
                                                {headerGroup.headers.map((header) => (
                                                    <TableHead
                                                        key={header.id}
                                                        style={{ width: `${header.getSize()}px` }}
                                                        className="h-11"
                                                    >
                                                        {header.isPlaceholder ? null : header.column.getCanSort() ? (
                                                            <div
                                                                className={cn(
                                                                    header.column.getCanSort() &&
                                                                    "flex h-full cursor-pointer select-none items-center justify-between gap-2",
                                                                )}
                                                                onClick={header.column.getToggleSortingHandler()}
                                                                onKeyDown={(e) => {
                                                                    if (
                                                                        header.column.getCanSort() &&
                                                                        (e.key === "Enter" || e.key === " ")
                                                                    ) {
                                                                        e.preventDefault();
                                                                        header.column.getToggleSortingHandler()?.(e);
                                                                    }
                                                                }}
                                                                tabIndex={header.column.getCanSort() ? 0 : undefined}
                                                            >
                                                                {flexRender(header.column.columnDef.header, header.getContext())}
                                                                {{
                                                                    asc: (
                                                                        <ChevronUp
                                                                            className="shrink-0 opacity-60"
                                                                            size={16}
                                                                            strokeWidth={2}
                                                                            aria-hidden="true"
                                                                        />
                                                                    ),
                                                                    desc: (
                                                                        <ChevronDown
                                                                            className="shrink-0 opacity-60"
                                                                            size={16}
                                                                            strokeWidth={2}
                                                                            aria-hidden="true"
                                                                        />
                                                                    ),
                                                                }[header.column.getIsSorted() as string] ?? null}
                                                            </div>
                                                        ) : (
                                                            flexRender(header.column.columnDef.header, header.getContext())
                                                        )}
                                                    </TableHead>
                                                ))}
                                            </TableRow>
                                        ))}
                                    </TableHeader>
                                    <TableBody>
                                        {table.getRowModel().rows?.length ? (
                                            table.getRowModel().rows.map((row) => (
                                                <TableRow className=""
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
                                    {/* pagination buttons */}
                                    <div>
                                        <Pagination>
                                            <PaginationContent>
                                                {/* first page button */}
                                                <PaginationItem>
                                                    <Button
                                                        size="icon"
                                                        variant="outline"
                                                        className="bg-primary flex items-center disabled:pointer-events-none disabled:opacity-50"
                                                        onClick={() => table.firstPage()}
                                                        disabled={!table.getCanPreviousPage()}
                                                        aria-label="Go to first page"
                                                    >
                                                        <ChevronFirst size={16} strokeWidth={2} aria-hidden="true" />
                                                    </Button>
                                                </PaginationItem>
                                                {/* previous page button */}
                                                <PaginationItem>
                                                    <Button
                                                        size="icon"
                                                        variant="outline"
                                                        className="bg-primary flex items-center disabled:pointer-events-none disabled:opacity-50"
                                                        onClick={() => table.previousPage()}
                                                        disabled={!table.getCanPreviousPage()}
                                                        aria-label="Go to previous page"
                                                    >
                                                        <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
                                                    </Button>
                                                </PaginationItem>
                                                {/* next page button */}
                                                <PaginationItem>
                                                    <Button
                                                        size="icon"
                                                        variant="outline"
                                                        className="bg-primary flex items-center disabled:pointer-events-none disabled:opacity-50"
                                                        onClick={() => table.nextPage()}
                                                        disabled={!table.getCanNextPage()}
                                                        aria-label="Go to next page"
                                                    >
                                                        <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
                                                    </Button>
                                                </PaginationItem>
                                                {/* last page button */}
                                                <PaginationItem>
                                                    <Button
                                                        size="icon"
                                                        variant="outline"
                                                        className="bg-primary flex items-center disabled:pointer-events-none disabled:opacity-50"
                                                        onClick={() => table.lastPage()}
                                                        disabled={!table.getCanNextPage()}
                                                        aria-label="Go to last page"
                                                    >
                                                        <ChevronLast size={16} strokeWidth={2} aria-hidden="true" />
                                                    </Button>
                                                </PaginationItem>
                                            </PaginationContent>
                                        </Pagination>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoutes>
    )


}