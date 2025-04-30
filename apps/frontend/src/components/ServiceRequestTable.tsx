'use client';
import { Link } from 'react-router-dom';

import { cn } from '@/lib/utils';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogFooter,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Pagination, PaginationContent, PaginationItem } from '@/components/ui/pagination';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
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
    Row,
} from '@tanstack/react-table';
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
    Pencil,
} from 'lucide-react';
import { useEffect, useId, useMemo, useState } from 'react';
import {
    fetchServiceReq,
    LanguageInterpreter,
    Security,
    Sanitation,
    Maintenance,
    MedicalEquipmentDelivery,
    Employee,
    PatientTransport,
    AudioVisualRequest,
} from '@/components/formPackage/FormInterfaces.ts';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import ProtectedRoute from './ProtectedRoutes.tsx';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select.tsx';
import { DateTimePicker } from '@/components/formPackage/DateTimePicker.tsx';
import { format } from 'date-fns';

// fields to access for table
export type InterpreterRow = {
    key: string;
    id: string;
    employeeName: string;
    creatorID: string;
    roomNumber: string;
    department: string;
    hospital: string;
    requestTime: Date;
    status: string;
    priority: string;
    comments?: string;
    languageInterpreter?: LanguageInterpreter;
    security?: Security;
    sanitation?: Sanitation;
    maintenance?: Maintenance;
    medicalEquipmentDelivery?: MedicalEquipmentDelivery;
    assignee?: Employee;
    assigneeID?: string;
    patientTransport?: PatientTransport;
    audioVisualRequest?: AudioVisualRequest;
};

// status button filtering functionality
const statusFilterFn: FilterFn<InterpreterRow> = (row, columnId, filterValue: string[]) => {
    if (!filterValue?.length) return true;
    const status = row.getValue(columnId) as string;
    return filterValue.includes(status);
};

// for organizing all the columns
export const columns: ColumnDef<InterpreterRow>[] = [
    {
        // checkbox cell on the side for selecting rows (used for editing and deleting)
        id: 'select',
        header: ({ table }) => (
            <Checkbox
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && 'indeterminate')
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
    // type of request form
    {
        accessorKey: 'requestType',
        header: 'Request Type',
        cell: ({ row }) => {
            const {
                languageInterpreter,
                security,
                sanitation,
                maintenance,
                medicalEquipmentDelivery,
                patientTransport,
                audioVisualRequest,
            } = row.original;

            if (languageInterpreter != null) {
                return <span>Language Interpreter</span>;
            } else if (security != null) {
                return <span>Security</span>;
            } else if (maintenance != null) {
                return <span>Maintenance</span>;
            } else if (sanitation != null) {
                return <span>Sanitation</span>;
            } else if (medicalEquipmentDelivery != null) {
                return <span>Medical Equipment Delivery</span>;
            } else if (patientTransport != null) {
                return <span>Patient Transport</span>;
            } else if (audioVisualRequest != null) {
                return <span>Audio Visual Request</span>;
            } else {
                return <span className="italic text-muted-foreground">Unknown</span>;
            }
        },
    },
    // priority and ui functionality
    {
        accessorKey: 'priority',
        header: 'Priority',
        cell: ({ row }) => {
            const status = String(row.getValue('priority'));
            const bgClass =
                status === 'Low'
                    ? 'bg-green-500 text-white'
                    : status === 'Emergency'
                      ? 'bg-red-500 text-white'
                      : status === 'Medium'
                        ? 'bg-amber-400 text-white'
                        : status === 'High'
                          ? 'bg-orange-500 text-white'
                          : 'bg-neutral-500 text-white';
            return <Badge className={cn(bgClass, 'px-2 py-1 rounded')}>{status}</Badge>;
        },
    },
    // employee name (pulls name from employee id)
    /*{
        accessorKey: 'employeeName',
        header: 'Employee',
        cell: ({ row }) => row.getValue('employeeName'),
    },*/
    {
        accessorKey: 'creatorID',
        header: 'Employee ID',
        cell: ({ row }) => row.getValue('creatorID'),
    },
    // room number
    {
        accessorKey: 'department',
        header: 'Location',
        cell: ({ row }) => row.getValue('department'),
    },
    // time request should be fulfilled
    {
        accessorKey: 'requestTime',
        header: 'Request Time',
        cell: ({ row }) => {
            const raw = row.getValue<Date>('requestTime');
            return format(raw, 'MM/dd/yyyy HH:mm');
        },
    },

    // status with ui badge functionality
    {
        header: 'Status',
        accessorKey: 'status',
        cell: ({ row }) => {
            const status = String(row.getValue('status'));
            const bgClass =
                status === 'Assigned'
                    ? 'bg-blue-400 text-white'
                    : status === 'Unassigned'
                      ? 'bg-blue-300 text-white'
                      : status === 'Done'
                        ? 'bg-blue-900 text-white'
                        : status === 'Working'
                          ? 'bg-blue-600 text-white'
                          : 'bg-neutral-500 text-white';
            return <Badge className={cn(bgClass, 'px-2 py-1 rounded')}>{status}</Badge>;
        },
        size: 100,
        filterFn: statusFilterFn,
    },
];

/**
 *
 * @constructor creates table
 */
export default function InterpreterDataTable() {
    const [showEditDialog, setShowEditDialog] = useState(false); // edit popup
    const [editingRow, setEditingRow] = useState<InterpreterRow | null>(null); // selects row for editing
    const id = useId(); //used to switch from database id to table id
    const [data, setData] = useState<InterpreterRow[]>([]); // sets data in the table from db
    // loading data gradually from db on several pages
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0,
        pageSize: 10,
    });
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({}); // used in view button for filtering rows
    const [rowSelection, setRowSelection] = useState({}); // selecting the rows
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false); // delete popup
    const [sorting, setSorting] = useState<SortingState>([]); // sorts in ascending/descending order based on column

    // handles loading data from service request into the table
    useEffect(() => {
        async function load() {
            try {
                const rawData = await fetchServiceReq();
                const formatted: InterpreterRow[] = rawData.map((item, index) => ({
                    id: String(index),
                    key: String(item.id),
                    employeeName: item.creator?.firstName || 'Unknown',
                    creatorID: item.creator?.id || 'No Employee ID',
                    roomNumber: String(item.roomNum),
                    department: item.department,
                    comments: item.comments,
                    requestTime: item.requestTime,
                    status: item.status,
                    priority: item.priority,
                    hospital: item.hospital,
                    languageInterpreter: item.languageInterpreter,
                    security: item.security,
                    sanitation: item.sanitation,
                    maintenance: item.maintenance,
                    medicalEquipmentDelivery: item.medicalEquipmentDelivery,
                    patientTransport: item.patientTransport,
                    audioVisualRequest: item.audioVisualRequest,
                    assignee: item.assignee,
                    assigneeID: item.assigneeID ?? 'Not Assigned',
                }));
                setData(formatted);
            } catch (err) {
                console.error('Error fetching data:', err);
            }
        }
        load();
    }, []);
    // manages use state
    const table = useReactTable({
        data,
        columns,
        onSortingChange: setSorting,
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
            columnVisibility,
            rowSelection,
            pagination,
        },
    });

    const [showPopup, setShowPopup] = useState(false); // To control popup visibility
    const [popupData, setPopupData] = useState<InterpreterRow | null>(null); // The data to display in the popup
    const [popupPosition, setPopupPosition] = useState<{ top: number; left: number }>({
        top: 0,
        left: 0,
    }); // so it does not go off the screen and changes side when it is necessary

    // allows popup when hovering over table entry and fixes orientation
    const handleHover = (e: React.MouseEvent, row: InterpreterRow) => {
        const rect = (e.target as HTMLElement).getBoundingClientRect();
        const screenWidth = window.innerWidth;

        // where tje end of right edge of cell is
        const rightEdge = rect.right;

        // positioning popup, and then seeing if its too close to edge of screen (hardcoded thresholds)
        const leftPosition = rightEdge + 10;
        const isCloseToRight = rightEdge + 300 > screenWidth;
        setPopupPosition({
            top: rect.top - 100,
            left: isCloseToRight ? rect.left - 500 : leftPosition,
        });
        setPopupData(row);
        setShowPopup(true);
    };

    // closing popup
    const handleClosePopup = () => {
        setShowPopup(false);
    };

    // Get unique status values
    const uniqueStatusValues = useMemo(() => {
        const statusColumn = table.getColumn('status');

        if (!statusColumn) return [];

        const values = Array.from(statusColumn.getFacetedUniqueValues().keys());

        return values.sort();
    }, [table.getColumn('status')?.getFacetedUniqueValues()]);

    //numbering next to status type
    const statusCounts = useMemo(() => {
        const statusColumn = table.getColumn('status');
        if (!statusColumn) return new Map();
        return statusColumn.getFacetedUniqueValues();
    }, [table.getColumn('status')?.getFacetedUniqueValues()]);

    // filters by status
    const selectedStatuses = useMemo(() => {
        const filterValue = table.getColumn('status')?.getFilterValue() as string[];
        return filterValue ?? [];
    }, [table.getColumn('status')?.getFilterValue()]);

    // updates table when status type is selected
    const handleStatusChange = (checked: boolean, value: string) => {
        const filterValue = table.getColumn('status')?.getFilterValue() as string[];
        const newFilterValue = filterValue ? [...filterValue] : [];

        if (checked) {
            newFilterValue.push(value);
        } else {
            const index = newFilterValue.indexOf(value);
            if (index > -1) {
                newFilterValue.splice(index, 1);
            }
        }

        table
            .getColumn('status')
            ?.setFilterValue(newFilterValue.length ? newFilterValue : undefined);
    };

    // actions that proceed once edit option is selected
    const handleEditClick = (row: Row<InterpreterRow>) => {
        setEditingRow(row.original);
        setShowEditDialog(true);
        row.toggleSelected(true);
    };

    /**
     * Function that handles editing a row from frontend to database
     */
    const handleSaveEdit = async (): Promise<void> => {
        if (!editingRow) {
            console.error('Nothing to edit.');
            return;
        }

        const {
            roomNumber,
            status,
            priority,
            comments,
            maintenance,
            sanitation,
            requestTime,
            languageInterpreter,
            security,
            medicalEquipmentDelivery,
            patientTransport,
            audioVisualRequest,
        } = editingRow;
        const selectedRows = table.getSelectedRowModel().flatRows;
        const selectedDBIDs = selectedRows.map((r) => r.original.key);

        try {
            await Promise.all(
                selectedDBIDs.map((DBID) =>
                    axios.put(`/api/servicereqs/${DBID}`, {
                        roomNum: roomNumber,
                        status: status,
                        priority: priority,
                        comments: comments,
                        requestTime: requestTime,
                        languageInterpreter: languageInterpreter,
                        maintenance: maintenance,
                        sanitation: sanitation,
                        security: security,
                        medicalEquipmentDelivery: medicalEquipmentDelivery,
                        patientTransport: patientTransport,
                        audioVisualRequest: audioVisualRequest,
                    })
                )
            );
            setData((prev) =>
                prev.map((item) =>
                    selectedDBIDs.includes(item.key)
                        ? {
                              ...item,
                              roomNumber,
                              status,
                              priority,
                              requestTime,
                              languageInterpreter,
                              maintenance,
                              sanitation,
                              security,
                              medicalEquipmentDelivery,
                              patientTransport,
                              audioVisualRequest,
                          }
                        : item
                )
            );
            setRowSelection({});
            setShowEditDialog(false);
        } catch (error) {
            console.error('Error updating record(s):', error);
        }
    };

    /**
     * Function that handles deleting row(s) from frontend to database
     */
    const handleDeleteRows = async () => {
        const selectedRows = table.getSelectedRowModel().flatRows;
        const selectedDBIDs = selectedRows.map((r) => r.original.key);

        if (selectedDBIDs.length > 0) {
            try {
                await Promise.all(
                    selectedDBIDs.map((DBID) => axios.delete(`/api/servicereqs/${DBID}`))
                );
                const updatedData = data.filter((item) => !selectedDBIDs.includes(item.key));
                setData(updatedData);
                setRowSelection({});
                setShowDeleteConfirm(false);
            } catch (error) {
                console.error('Error deleting rows:', error);
            }
        }
    };

    return (
        <ProtectedRoute>
            <div className="w-full flex justify-center">
                <div className="w-full max-w-6xl">
                    <div className="flex items-center justify-between py-4">
                        {/* filter and status */}
                        <div className="flex items-center space-x-3">
                            <Input
                                placeholder="Filter by employee..."
                                value={
                                    (table.getColumn('employeeName')?.getFilterValue() as string) ??
                                    ''
                                }
                                onChange={(event) =>
                                    table
                                        .getColumn('employeeName')
                                        ?.setFilterValue(event.target.value)
                                }
                                className="max-w-sm"
                            />
                            <DropdownMenu>
                                <DropdownMenuTrigger>
                                    <Button
                                        variant="outline"
                                        className="bg-primary flex items-center"
                                    >
                                        <Columns3 className="ml-2" />
                                        View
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
                                                onCheckedChange={(value) =>
                                                    column.toggleVisibility(!!value)
                                                }
                                            >
                                                {column.columnDef.header as string}
                                            </DropdownMenuCheckboxItem>
                                        ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant="outline"
                                        className="bg-primary flex items-center"
                                    >
                                        <Filter className="ml-2" />
                                        Status
                                        {selectedStatuses.length > 0 && (
                                            <span className="-me-1 ms-3 inline-flex h-5 max-h-full items-center rounded border border-border bg-background px-1 font-[inherit] text-[0.625rem] font-medium text-muted-foreground/70">
                                                {selectedStatuses.length}
                                            </span>
                                        )}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="min-w-36 p-3" align="start">
                                    <div className="space-y-3">
                                        <div className="text-xs font-medium text-muted-foreground">
                                            Filters
                                        </div>
                                        <div className="space-y-3">
                                            {uniqueStatusValues.map((value, i) => (
                                                <div
                                                    key={value}
                                                    className="flex items-center gap-2"
                                                >
                                                    <Checkbox
                                                        id={`${id}-${i}`}
                                                        checked={selectedStatuses.includes(value)}
                                                        onCheckedChange={(checked: boolean) =>
                                                            handleStatusChange(checked, value)
                                                        }
                                                    />
                                                    <Label
                                                        htmlFor={`${id}-${i}`}
                                                        className="flex grow justify-between gap-2 font-normal"
                                                    >
                                                        {value}{' '}
                                                        <span className="ms-2 text-xs text-muted-foreground">
                                                            {statusCounts.get(value)}
                                                        </span>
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
                            {Object.keys(rowSelection).length > 0 && (
                                <AlertDialog
                                    open={showDeleteConfirm}
                                    onOpenChange={setShowDeleteConfirm}
                                >
                                    <AlertDialogTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className="bg-primary flex items-center"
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
                                                <Trash
                                                    className="opacity-80"
                                                    size={16}
                                                    strokeWidth={2}
                                                    aria-hidden="true"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <h3 className="font-semibold">
                                                    Are you sure you want to delete{' '}
                                                    {Object.keys(rowSelection).length} rows?
                                                </h3>
                                                <p>
                                                    This action cannot be undone. This will
                                                    permanently delete the selected rows.
                                                </p>
                                            </div>
                                        </div>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel
                                                onClick={() => setShowDeleteConfirm(false)}
                                            >
                                                Cancel
                                            </AlertDialogCancel>
                                            <AlertDialogAction onClick={handleDeleteRows}>
                                                Delete
                                            </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            )}
                            <DropdownMenu>
                                <DropdownMenuTrigger>
                                    <Button
                                        variant="outline"
                                        className="bg-primary flex items-center"
                                    >
                                        <Plus
                                            className="-ms-1 me-2 opacity-60"
                                            size={16}
                                            strokeWidth={2}
                                            aria-hidden="true"
                                        />
                                        Create Request
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <Link
                                        to="/lang-form"
                                        className="inline-flex flex-col items-center"
                                    >
                                        <DropdownMenuItem>Language Interpreter</DropdownMenuItem>
                                    </Link>
                                    <br />
                                    <Link
                                        to="/maintenance-form"
                                        className="inline-flex flex-col items-center"
                                    >
                                        <DropdownMenuItem>Maintenance</DropdownMenuItem>
                                    </Link>
                                    <br />
                                    <Link
                                        to="/security-form"
                                        className="inline-flex flex-col items-center"
                                    >
                                        <DropdownMenuItem>Security</DropdownMenuItem>
                                    </Link>
                                    <br />
                                    <Link
                                        to="/sanitation-form"
                                        className="inline-flex flex-col items-center"
                                    >
                                        <DropdownMenuItem>Sanitation</DropdownMenuItem>
                                    </Link>
                                    <br />
                                    <Link
                                        to="/equipment-form"
                                        className="inline-flex flex-col items-center"
                                    >
                                        <DropdownMenuItem>Equipment</DropdownMenuItem>
                                    </Link>
                                    <br />
                                    <Link
                                        to="/transport-form"
                                        className="inline-flex flex-col items-center"
                                    >
                                        <DropdownMenuItem>Transport</DropdownMenuItem>
                                    </Link>
                                    <br />
                                    <Link
                                        to="/audio-visual-form"
                                        className="inline-flex flex-col items-center"
                                    >
                                        <DropdownMenuItem>Audio/Visual</DropdownMenuItem>
                                    </Link>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>

                    <div className="rounded-md border-4 border-solid border-primary">
                        <Table className="bg-white">
                            <TableHeader>
                                {table.getHeaderGroups().map((headerGroup) => (
                                    <TableRow
                                        className="border-b-4 border-primary"
                                        key={headerGroup.id}
                                    >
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
                                                                'flex h-full cursor-pointer select-none items-center justify-between gap-2'
                                                        )}
                                                        onClick={header.column.getToggleSortingHandler()}
                                                        onKeyDown={(e) => {
                                                            if (
                                                                header.column.getCanSort() &&
                                                                (e.key === 'Enter' || e.key === ' ')
                                                            ) {
                                                                e.preventDefault();
                                                                header.column.getToggleSortingHandler()?.(
                                                                    e
                                                                );
                                                            }
                                                        }}
                                                        tabIndex={
                                                            header.column.getCanSort()
                                                                ? 0
                                                                : undefined
                                                        }
                                                    >
                                                        {flexRender(
                                                            header.column.columnDef.header,
                                                            header.getContext()
                                                        )}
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
                                                        }[header.column.getIsSorted() as string] ??
                                                            null}
                                                    </div>
                                                ) : (
                                                    flexRender(
                                                        header.column.columnDef.header,
                                                        header.getContext()
                                                    )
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
                                            className="relative group"
                                            key={row.id}
                                            data-state={row.getIsSelected() && 'selected'}
                                            onMouseEnter={(e) => handleHover(e, row.original)} // access original row data
                                            onMouseLeave={handleClosePopup} // Hide popup on mouse leave
                                        >
                                            {row.getVisibleCells().map((cell) => (
                                                <TableCell key={cell.id}>
                                                    {flexRender(
                                                        cell.column.columnDef.cell,
                                                        cell.getContext()
                                                    )}
                                                </TableCell>
                                            ))}

                                            <TableCell className="relative p-0 w-12">
                                                <Button
                                                    variant="outline"
                                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                                    onClick={() => handleEditClick(row)}
                                                >
                                                    <Pencil size={16} strokeWidth={1} />
                                                </Button>
                                            </TableCell>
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

                    {showPopup && popupData && (
                        <div
                            className="absolute"
                            style={{
                                top: `${popupPosition.top}px`,
                                left: `${popupPosition.left}px`,
                                zIndex: 1000,
                            }}
                            onMouseLeave={handleClosePopup}
                        >
                            <Card className="w-[380px] shadow-lg rounded-md bg-white p-4 border-2 border-primary">
                                {/* Shared Fields Section */}
                                <CardContent className="space-y-4 py-0">
                                    <CardContent className="text-2xl font-semibold text-center">
                                        Request Information
                                    </CardContent>
                                    <hr className="border-t-2 border-primary my-2" />
                                    <div className="space-y-2 py-0.5">
                                        <p className="font-medium text-lg">
                                            <span>Employee ID:</span> {popupData.creatorID}
                                        </p>
                                        <p className="font-medium text-lg">
                                            <span>Room:</span> {popupData.roomNumber}
                                        </p>
                                        <p className="font-medium text-lg">
                                            <span>Department:</span> {popupData.department}
                                        </p>
                                        <p className="font-medium text-lg">
                                            <span>Time: </span>
                                            {format(
                                                new Date(popupData.requestTime),
                                                'MM/dd/yy HH:mm'
                                            )}
                                        </p>
                                    </div>

                                    <hr className="border-t-2 border-primary my-2" />

                                    {/* Form Fields Based on Request Type */}
                                    <div className="space-y-4">
                                        {popupData.languageInterpreter && (
                                            <div>
                                                <h4 className="font-semibold text-lg">
                                                    Request: Language Interpreter
                                                </h4>
                                                <p>
                                                    <span className="font-medium">Patient:</span>{' '}
                                                    {popupData.languageInterpreter.patient}
                                                </p>
                                                <p>
                                                    <span className="font-medium">Language:</span>{' '}
                                                    {popupData.languageInterpreter.language}
                                                </p>
                                            </div>
                                        )}

                                        {popupData.security && (
                                            <div>
                                                <h4 className="font-semibold text-lg">
                                                    Request: Security
                                                </h4>
                                                <p>
                                                    <span className="font-medium">
                                                        Assistance Needed:
                                                    </span>{' '}
                                                    {popupData.security.asstNeeded}
                                                </p>
                                                <p>
                                                    <span className="font-medium">Need MHP:</span>{' '}
                                                    {popupData.security.needMHP ? 'Yes' : 'No'}
                                                </p>
                                            </div>
                                        )}

                                        {popupData.sanitation && (
                                            <div>
                                                <h4 className="font-semibold text-lg">
                                                    Request: Sanitation
                                                </h4>
                                                <p>
                                                    <span className="font-medium">
                                                        Sanitation Type:
                                                    </span>{' '}
                                                    {popupData.sanitation.sanitationType}
                                                </p>
                                                <p>
                                                    <span className="font-medium">
                                                        Description:
                                                    </span>{' '}
                                                    {popupData.sanitation.description}
                                                </p>
                                            </div>
                                        )}

                                        {popupData.maintenance && (
                                            <div>
                                                <h4 className="font-semibold text-lg">
                                                    Request: Maintenance
                                                </h4>
                                                <p>
                                                    <span className="font-medium">Reason:</span>{' '}
                                                    {popupData.maintenance.reason}
                                                </p>
                                                <p>
                                                    <span className="font-medium">Category:</span>{' '}
                                                    {popupData.maintenance.category}
                                                </p>
                                            </div>
                                        )}

                                        {popupData.medicalEquipmentDelivery && (
                                            <div>
                                                <h4 className="font-semibold text-lg">
                                                    Request: Equipment
                                                </h4>
                                                <p>
                                                    <span className="font-medium">Reason:</span>{' '}
                                                    {popupData.medicalEquipmentDelivery.equipment}
                                                </p>
                                                <p>
                                                    <span className="font-medium">Category:</span>{' '}
                                                    {popupData.medicalEquipmentDelivery.quantity}
                                                </p>
                                            </div>
                                        )}

                                        {popupData.patientTransport && (
                                            <div>
                                                <h4 className="font-semibold text-lg">
                                                    Request: Patient Transport
                                                </h4>
                                                <p>
                                                    <span className="font-medium">Patient:</span>{' '}
                                                    {popupData.patientTransport.patient}
                                                </p>
                                                <p>
                                                    <span className="font-medium">Vehicle:</span>{' '}
                                                    {popupData.patientTransport.vehicle}
                                                </p>
                                            </div>
                                        )}
                                        {popupData.audioVisualRequest && (
                                            <div>
                                                <h4 className="font-semibold text-lg">
                                                    Request: Audio Visual
                                                </h4>
                                                <p>
                                                    <span className="font-medium">Type:</span>{' '}
                                                    {popupData.audioVisualRequest.type}
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    <hr className="border-t-2 border-primary my-2" />

                                    {/* Status and Priority Section */}
                                    <div className="space-y-4">
                                        <p className="font-medium text-lg">
                                            <span>Status: </span>
                                            <Badge
                                                className={cn(
                                                    popupData.status === 'Assigned'
                                                        ? 'bg-blue-400 text-white'
                                                        : popupData.status === 'Unassigned'
                                                          ? 'bg-blue-300 text-white'
                                                          : popupData.status === 'Done'
                                                            ? 'bg-blue-900 text-white'
                                                            : popupData.status === 'Working'
                                                              ? 'bg-blue-600 text-white'
                                                              : 'bg-neutral-500 text-white',
                                                    'px-3 py-1 rounded-md'
                                                )}
                                            >
                                                {popupData.status}
                                            </Badge>
                                        </p>

                                        <p className="font-medium text-lg">
                                            <span>Priority: </span>
                                            <Badge
                                                className={cn(
                                                    popupData.priority === 'Low'
                                                        ? 'bg-green-500 text-white'
                                                        : popupData.priority === 'Medium'
                                                          ? 'bg-amber-400 text-white'
                                                          : popupData.priority === 'High'
                                                            ? 'bg-orange-500 text-white'
                                                            : popupData.priority === 'Emergency'
                                                              ? 'bg-red-500 text-white'
                                                              : 'bg-neutral-500 text-white',
                                                    'px-3 py-1 rounded-md'
                                                )}
                                            >
                                                {popupData.priority}
                                            </Badge>
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    )}

                    <AlertDialog open={showEditDialog} onOpenChange={setShowEditDialog}>
                        <AlertDialogContent>
                            <div className="flex flex-col gap-4">
                                <h3 className="font-semibold">Edit Row</h3>
                                {editingRow && (
                                    <>
                                        <div>
                                            <Label>Employee Name</Label>
                                            <Input
                                                value={editingRow.employeeName}
                                                onChange={(e) =>
                                                    setEditingRow((prev) => ({
                                                        ...prev!,
                                                        employeeName: e.target.value,
                                                    }))
                                                }
                                            />
                                        </div>
                                        <div className="flex flex-col space-y-1">
                                            <Label>Request Time</Label>
                                            <DateTimePicker
                                                value={
                                                    editingRow.requestTime instanceof Date
                                                        ? editingRow.requestTime
                                                        : new Date(editingRow.requestTime)
                                                }
                                                onChange={(newDate) =>
                                                    setEditingRow((prev) => ({
                                                        ...prev!,
                                                        requestTime: newDate,
                                                    }))
                                                }
                                            />
                                        </div>
                                        <div>
                                            <Label>Room Number</Label>
                                            <Input
                                                value={editingRow.roomNumber}
                                                onChange={(e) =>
                                                    setEditingRow((prev) => ({
                                                        ...prev!,
                                                        roomNumber: e.target.value,
                                                    }))
                                                }
                                            />
                                        </div>
                                        <div>
                                            <Label>Status</Label>
                                            <Select
                                                value={editingRow.status}
                                                onValueChange={(newPri) =>
                                                    setEditingRow((prev) => ({
                                                        ...prev!,
                                                        status: newPri,
                                                    }))
                                                }
                                            >
                                                <SelectTrigger className="border border-gray-300 rounded p-2">
                                                    <SelectValue placeholder="Select priority" />
                                                </SelectTrigger>

                                                <SelectContent>
                                                    <SelectItem value="Assigned">
                                                        Assigned
                                                    </SelectItem>
                                                    <SelectItem value="Unassigned">
                                                        Unassigned
                                                    </SelectItem>
                                                    <SelectItem value="Working">Working</SelectItem>
                                                    <SelectItem value="Done">Done</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div>
                                            <Label>Priority</Label>
                                            <Select
                                                value={editingRow.priority}
                                                onValueChange={(newPri) =>
                                                    setEditingRow((prev) => ({
                                                        ...prev!,
                                                        priority: newPri,
                                                    }))
                                                }
                                            >
                                                <SelectTrigger className="border border-gray-300 rounded p-2">
                                                    <SelectValue placeholder="Select priority" />
                                                </SelectTrigger>

                                                <SelectContent>
                                                    <SelectItem value="Low">Low</SelectItem>
                                                    <SelectItem value="Medium">Medium</SelectItem>
                                                    <SelectItem value="High">High</SelectItem>
                                                    <SelectItem value="Emergency">
                                                        Emergency
                                                    </SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div>
                                            <Label>Comments</Label>
                                            <Input
                                                value={editingRow.comments}
                                                onChange={(e) =>
                                                    setEditingRow((prev) => ({
                                                        ...prev!,
                                                        comments: e.target.value,
                                                    }))
                                                }
                                            />
                                        </div>
                                        {editingRow.languageInterpreter && (
                                            <>
                                                <div>
                                                    <Label>Language</Label>
                                                    <Input
                                                        value={
                                                            editingRow.languageInterpreter?.language
                                                        }
                                                        onChange={(e) =>
                                                            setEditingRow((prev) => ({
                                                                ...prev!,
                                                                languageInterpreter: {
                                                                    ...prev!.languageInterpreter!,
                                                                    language: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                                <div>
                                                    <Label>Patient</Label>
                                                    <Input
                                                        value={
                                                            editingRow.languageInterpreter?.patient
                                                        }
                                                        onChange={(e) =>
                                                            setEditingRow((prev) => ({
                                                                ...prev!,
                                                                languageInterpreter: {
                                                                    ...prev!.languageInterpreter!,
                                                                    patient: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                            </>
                                        )}

                                        {editingRow.maintenance && (
                                            <>
                                                <div>
                                                    <Label>Category</Label>
                                                    <Input
                                                        value={editingRow.maintenance?.category}
                                                        onChange={(e) =>
                                                            setEditingRow((prev) => ({
                                                                ...prev!,
                                                                maintenance: {
                                                                    ...prev!.maintenance!,
                                                                    category: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                                <div>
                                                    <Label>Reason</Label>
                                                    <Input
                                                        value={editingRow.maintenance?.reason}
                                                        onChange={(e) =>
                                                            setEditingRow((prev) => ({
                                                                ...prev!,
                                                                maintenance: {
                                                                    ...prev!.maintenance!,
                                                                    reason: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                            </>
                                        )}

                                        {editingRow.security && (
                                            <>
                                                <div>
                                                    <Label>Need More Help</Label>
                                                    <Input
                                                        value={
                                                            editingRow.security?.needMHP
                                                                ? 'Yes'
                                                                : 'No'
                                                        }
                                                        onChange={(e) =>
                                                            setEditingRow((prev) => ({
                                                                ...prev!,
                                                                security: {
                                                                    ...prev!.security!,
                                                                    needMHP:
                                                                        e.target.value === 'Yes',
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                                <div>
                                                    <Label>Level of Assistance</Label>
                                                    <Input
                                                        value={editingRow.security?.asstNeeded}
                                                        onChange={(e) =>
                                                            setEditingRow((prev) => ({
                                                                ...prev!,
                                                                security: {
                                                                    ...prev!.security!,
                                                                    asstNeeded: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                            </>
                                        )}

                                        {editingRow.sanitation && (
                                            <>
                                                <div>
                                                    <Label>Sanitation Type</Label>
                                                    <Input
                                                        value={
                                                            editingRow.sanitation?.sanitationType
                                                        }
                                                        onChange={(e) =>
                                                            setEditingRow((prev) => ({
                                                                ...prev!,
                                                                sanitation: {
                                                                    ...prev!.sanitation!,
                                                                    sanitationType: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                                <div>
                                                    <Label>Description</Label>
                                                    <Input
                                                        value={editingRow.sanitation?.description}
                                                        onChange={(e) =>
                                                            setEditingRow((prev) => ({
                                                                ...prev!,
                                                                sanitation: {
                                                                    ...prev!.sanitation!,
                                                                    description: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                            </>
                                        )}
                                        {editingRow.medicalEquipmentDelivery && (
                                            <>
                                                <div>
                                                    <Label>Equipment Type</Label>
                                                    <Input
                                                        value={
                                                            editingRow.medicalEquipmentDelivery
                                                                ?.equipment
                                                        }
                                                        onChange={(e) =>
                                                            setEditingRow((prev) => ({
                                                                ...prev!,
                                                                equipment: {
                                                                    ...prev!
                                                                        .medicalEquipmentDelivery!,
                                                                    equipment: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                                <div>
                                                    <Label>Quantity</Label>
                                                    <Input
                                                        value={
                                                            editingRow.medicalEquipmentDelivery
                                                                ?.equipment
                                                        }
                                                        onChange={(e) =>
                                                            setEditingRow((prev) => ({
                                                                ...prev!,
                                                                equipment: {
                                                                    ...prev!
                                                                        .medicalEquipmentDelivery!,
                                                                    quantity: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                            </>
                                        )}

                                        {editingRow.patientTransport && (
                                            <>
                                                <div>
                                                    <Label>Transport</Label>
                                                    <Input
                                                        value={editingRow.patientTransport?.patient}
                                                        onChange={(e) =>
                                                            setEditingRow((prev) => ({
                                                                ...prev!,
                                                                transport: {
                                                                    ...prev!.patientTransport!,
                                                                    patient: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                                <div>
                                                    <Label>Vehicle</Label>
                                                    <Input
                                                        value={editingRow.patientTransport?.vehicle}
                                                        onChange={(e) =>
                                                            setEditingRow((prev) => ({
                                                                ...prev!,
                                                                transport: {
                                                                    ...prev!.patientTransport!,
                                                                    vehicle: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                            </>
                                        )}
                                        {editingRow.audioVisualRequest && (
                                            <>
                                                <div>
                                                    <Label>Type</Label>
                                                    <Input
                                                        value={editingRow.audioVisualRequest?.type}
                                                        onChange={(e) =>
                                                            setEditingRow((prev) => ({
                                                                ...prev!,
                                                                audioVisual: {
                                                                    ...prev!.audioVisualRequest!,
                                                                    type: e.target.value,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                            </>
                                        )}
                                    </>
                                )}
                            </div>
                            <AlertDialogFooter>
                                <AlertDialogCancel
                                    onClick={() => {
                                        setShowEditDialog(false);
                                        setRowSelection(false);
                                    }}
                                >
                                    Cancel
                                </AlertDialogCancel>
                                <AlertDialogAction onClick={handleSaveEdit}>Save</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>

                    <div className="flex items-center justify-end space-x-2 py-4">
                        <div className="flex-1 text-sm text-muted-foreground">
                            {table.getFilteredSelectedRowModel().rows.length} of{' '}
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
                                                <ChevronFirst
                                                    size={16}
                                                    strokeWidth={2}
                                                    aria-hidden="true"
                                                />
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
                                                <ChevronLeft
                                                    size={16}
                                                    strokeWidth={2}
                                                    aria-hidden="true"
                                                />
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
                                                <ChevronRight
                                                    size={16}
                                                    strokeWidth={2}
                                                    aria-hidden="true"
                                                />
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
                                                <ChevronLast
                                                    size={16}
                                                    strokeWidth={2}
                                                    aria-hidden="true"
                                                />
                                            </Button>
                                        </PaginationItem>
                                    </PaginationContent>
                                </Pagination>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
