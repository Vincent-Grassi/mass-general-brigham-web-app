import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import React, { useState, useEffect } from 'react';
import {LanguageInterpreter, fetchLanguageInterpreter} from "@/components/backend/serviceReqsTypes.ts";

const ServiceRequestTable: React.FC = () => {
    const [languageInterpreter, setLanguageInterpreter] = useState<LanguageInterpreter[]>([]);

    useEffect(() => {
        async function loadLanguageInterpreter() {
            try {
                const data = await fetchLanguageInterpreter();
                setLanguageInterpreter(data);
            } catch (error) {
                console.error('Error fetching LanguageInterpreter:', error);
            }
        }
        loadLanguageInterpreter();
    }, []);

    return (
        <Table>
            <TableCaption>Service Requests</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-[100px]">Employee</TableHead>
                    <TableHead>Room Number</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead className="text-right">Request Time</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {languageInterpreter.map((interpreter, index) => (
                    <TableRow key={index}>
                        <TableCell className="font-medium">
                            {interpreter.serviceReq.employee?.firstName}
                        </TableCell>
                        <TableCell>
                            {interpreter.serviceReq.roomNum}
                        </TableCell>
                        <TableCell>
                            {interpreter.patient}
                        </TableCell>
                        <TableCell className="text-right">
                            {interpreter.serviceReq.requestTime.toString()}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
};

export default ServiceRequestTable;