import React, { useState, useEffect } from 'react';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
// Assuming you have an Input component from shadcn UI
import { Input } from "@/components/ui/input";
import { LanguageInterpreter, fetchLanguageInterpreter } from "@/components/backend/serviceReqsTypes.ts";
import {format, setDate} from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import {date} from "zod";

const ServiceRequestTable: React.FC = () => {
    const [languageInterpreters, setLanguageInterpreters] = useState<LanguageInterpreter[]>([]);
    const [filter, setFilter] = useState<string>('');
    const [filteredData, setFilteredData] = useState<LanguageInterpreter[]>([]);

    useEffect(() => {
        async function loadLanguageInterpreter() {
            try {
                const data = await fetchLanguageInterpreter();
                setLanguageInterpreters(data);
                setFilteredData(data);
            } catch (error) {
                console.error('Error fetching LanguageInterpreter:', error);
            }
        }
        loadLanguageInterpreter();
    }, []);

    // Update filtered data when the filter or original data changes
    useEffect(() => {
        const lowerFilter = filter.toLowerCase();
        const newFiltered = languageInterpreters.filter(item =>
            // Customize these conditions depending on your data structure and desired filter criteria
            item.serviceReq.employee?.firstName.toLowerCase().includes(lowerFilter) ||
            item.serviceReq.roomNum.toString().toLowerCase().includes(lowerFilter) ||
            item.language.toLowerCase().includes(lowerFilter)
        );
        setFilteredData(newFiltered);
    }, [filter, languageInterpreters]);

    return (
        <div>
            {/* Filtering Input */}
            <Input
                type="text"
                placeholder="Filter by employee, room, or department"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="mb-4"
            />
            {/*<Popover>*/}
            {/*    <PopoverTrigger asChild>*/}
            {/*        <Button*/}
            {/*            variant={"outline"}*/}
            {/*            className={cn(*/}
            {/*                "w-[280px] justify-start text-left font-normal",*/}
            {/*                !date && "text-muted-foreground"*/}
            {/*            )}*/}
            {/*        >*/}
            {/*            <CalendarIcon className="mr-2 h-4 w-4" />*/}
            {/*            {date ? format(date, "PPP") : <span>Pick a date</span>}*/}
            {/*        </Button>*/}
            {/*    </PopoverTrigger>*/}
            {/*    <PopoverContent className="w-auto p-0">*/}
            {/*        <Calendar*/}
            {/*            mode="single"*/}
            {/*            selected={date}*/}
            {/*            onSelect={setDate}*/}
            {/*            initialFocus*/}
            {/*        />*/}
            {/*    </PopoverContent>*/}
            {/*</Popover>*/}

            <Table>
                <TableCaption></TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[100px]">Employee</TableHead>
                        <TableHead>Room Number</TableHead>
                        <TableHead>Language</TableHead>
                        <TableHead className="text-right">Request Time</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredData.map((interpreter, index) => (
                        <TableRow key={index}>
                            <TableCell className="font-medium">
                                {interpreter.serviceReq.employee?.firstName}
                            </TableCell>
                            <TableCell>
                                {interpreter.serviceReq.roomNum}
                            </TableCell>
                            <TableCell>
                                {interpreter.language}
                            </TableCell>
                            <TableCell className="text-right">
                                {new Date(interpreter.serviceReq.requestTime).toLocaleString()}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
};

export default ServiceRequestTable;
