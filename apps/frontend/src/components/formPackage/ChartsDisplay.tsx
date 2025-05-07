'use client';

import React, { useState, useEffect } from 'react';
import { fetchServiceRequest, ServiceRequest } from '@/components/formPackage/FormInterfaces.ts';
import { Switch } from '@/components/ui/switch';
import { StatsCard } from '@/components/StatsCard.tsx';
import { Card } from '@/components/ui/card.tsx';
import {Button} from '@/components/ui/button';
import {printElement} from "common/src/printElement.ts";

type ChartData = { name: string; value: number };

export default function ChartsDisplay() {
    const [rows, setRows] = useState<ServiceRequest[]>([]);
    const [chartType, setChartType] = useState<'pie' | 'bar'>('pie');

    // Fetches service request info from the database to be used to calculate statistics
    useEffect(() => {
        async function load() {
            try {
                const data = await fetchServiceRequest();
                setRows(data);
            } catch (error) {
                console.log(error);
            }
        }
        load();
    }, []);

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
            acc[r.formType] = (acc[r.formType] || 0) + 1;
            return acc;
        }, {})
    ).map(([name, value]) => ({ name, value }));

    // PRIORITY grouping
    const priorityData: ChartData[] = Object.entries(
        rows.reduce<Record<string, number>>((acc, r) => {
            acc[r.priority] = (acc[r.priority] || 0) + 1;
            return acc;
        }, {})
    ).map(([name, value]) => ({ name, value }));

    // Uses div id to print elements inside the div including the different charts
    const printStatistics = () => {
        printElement('printable-statistics');
    }

    return (
        <div
            className="p-8 bg-gray-100 min-h-screen flex-flex-col items-center"
            style={{
                backgroundImage: "url('/formBackground.png')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            <h1 className="text-4xl font-bold text-center mb-6 mt-3 text-primary text-5xl">
                Service Requests Statistics
            </h1>

            <div className="flex justify-end mb-4 mr-15 items-center space-x-3">
                <Button onClick={printStatistics}>Print</Button>
                <span className="text-lg font-semibold">Pie</span>
                <Switch
                    checked={chartType === 'bar'}
                    onCheckedChange={(v) => setChartType(v ? 'bar' : 'pie')}
                />
                <span className="text-lg font-semibold">Bar</span>
            </div>

            <div id={'printable-statistics'}  className="mx-auto w-full">
                <div className=" flex flex-wrap gap-8 justify-center">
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
