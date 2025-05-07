'use client';
import React, { useState, useEffect } from 'react';
import {
    fetchServiceReq,
    LanguageInterpreter,
    Security,
    Sanitation,
    Maintenance,
    MedicalEquipmentDelivery,
    PatientTransport,
    AudioVisualRequest,
} from '@/components/formPackage/FormInterfaces.ts';
import { Switch } from '@/components/ui/switch';
import { StatsCard } from '@/components/StatsCard.tsx';
import {Button} from '@/components/ui/button';
import {printElement} from "common/src/printElement.ts";

type Row = {
    status: string;
    priority: string;
    languageInterpreter?: LanguageInterpreter;
    security?: Security;
    sanitation?: Sanitation;
    maintenance?: Maintenance;
    medicalEquipmentDelivery?: MedicalEquipmentDelivery;
    patientTransport?: PatientTransport;
    audioVisualRequest?: AudioVisualRequest;
};

type ChartData = { name: string; value: number };

export default function ChartsDisplay() {
    const [rows, setRows] = useState<Row[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [chartType, setChartType] = useState<'pie' | 'bar'>('pie');

    useEffect(() => {
        async function load() {
            try {
                const raw = await fetchServiceReq();
                setRows(raw);
            } catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                setError(msg);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    if (loading)
        return (
            <div className="flex justify-center items-center h-screen bg-gray-100">
                Loading charts…
            </div>
        );
    if (error)
        return (
            <div className="flex justify-center items-center h-screen bg-gray-100 text-red-600">
                No charts to display! Please submit a request and try again.
            </div>
        );

    // data for status
    const statusData: ChartData[] = Object.entries(
        rows.reduce<Record<string, number>>((acc, r) => {
            acc[r.status] = (acc[r.status] || 0) + 1;
            return acc;
        }, {})
    ).map(([name, value]) => ({ name, value }));

    // data for req type
    const typeData: ChartData[] = Object.entries(
        rows.reduce<Record<string, number>>((acc, r) => {
            if (r.languageInterpreter)
                acc['Language Interpreter'] = (acc['Language Interpreter'] || 0) + 1;
            if (r.security) acc['Security'] = (acc['Security'] || 0) + 1;
            if (r.sanitation) acc['Sanitation'] = (acc['Sanitation'] || 0) + 1;
            if (r.maintenance) acc['Maintenance'] = (acc['Maintenance'] || 0) + 1;
            if (r.medicalEquipmentDelivery)
                acc['Medical Equipment Delivery'] = (acc['Medical Equipment Delivery'] || 0) + 1;
            if (r.patientTransport) acc['Patient Transport'] = (acc['Patient Transport'] || 0) + 1;
            if (r.audioVisualRequest) acc['Audio Visual'] = (acc['Audio Visual'] || 0) + 1;
            return acc;
        }, {})
    ).map(([name, value]) => ({ name, value }));

    // data for priority
    const priorityData: ChartData[] = Object.entries(
        rows.reduce<Record<string, number>>((acc, r) => {
            acc[r.priority] = (acc[r.priority] || 0) + 1;
            return acc;
        }, {})
    ).map(([name, value]) => ({ name, value }));

    const printStatistics = () => {
        printElement('printable-statistics');
    }

    return (
        <div className="p-8 bg-gray-100 min-h-screen flex-flex-col items-center">
            <div className={"flex flex-col items-center justify-center"}>
            <h1 className="text-4xl font-bold text-center mb-6 mt-3">
                Service Requests Statistics
            </h1>
            <Button onClick={printStatistics} className={"w-[150px]"}>Print</Button>
            </div>
            <div className="mx-auto w-full">

                <div className="flex justify-end mb-4 mr-15 items-center space-x-3">
                    <span className="text-lg font-semibold">Pie</span>
                    <Switch
                        checked={chartType === 'bar'}
                        onCheckedChange={(v) => setChartType(v ? 'bar' : 'pie')}
                    />
                    <span className="text-lg font-semibold">Bar</span>
                </div>

                <div id={'printable-statistics'} className=" flex flex-wrap gap-8 justify-center">
                    <StatsCard
                        statsTitle="Status Breakdown"
                        statsType={chartType}
                        statsData={statusData}
                        statsCategory="status"
                    />
                    <StatsCard
                        statsTitle="Request Type Breakdown"
                        statsType={chartType}
                        statsData={typeData}
                        statsCategory="requestType"
                    />
                    <StatsCard
                        statsTitle="Priority Breakdown"
                        statsType={chartType}
                        statsData={priorityData}
                        statsCategory="priority"
                    />
                </div>
            </div>
        </div>
    );
}
