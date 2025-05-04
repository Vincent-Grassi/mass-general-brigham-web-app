'use client';

import React, { useState, useEffect } from 'react';
import {
    fetchServiceRequest,
    ServiceRequest
} from '@/components/formPackage/FormInterfaces.ts';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import StatusPieChart from '../StatusPieChart';
import StatusBarChart from '../StatusBarChart';
import RequestTypePieChart from '../RequestTypePieChart';
import RequestTypeBarChart from '../RequestTypeBarChart';
import PriorityPieChart from '../PriorityPieChart';
import PriorityBarChart from '../PriorityBarChart';

type ChartData = { name: string; value: number };

export default function ChartsDisplay() {
    const [rows, setRows]   = useState<ServiceRequest[]>([]);
    const [chartType, setChartType] = useState<'pie' | 'bar'>('pie');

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

    return (
        <div className="p-8 bg-gray-100 min-h-screen flex flex-col items-center">
            <h1 className="text-4xl font-bold text-center mb-6">Service Requests Statistics</h1>
            <div className="max-w-3xl w-full">
                <div className="flex justify-end mb-4 items-center space-x-3">
                    <span className="font-medium">Pie</span>
                    <Switch checked={chartType === 'bar'} onCheckedChange={v => setChartType(v ? 'bar' : 'pie')} />
                    <span className="font-medium">Bar</span>
                </div>

                <Tabs defaultValue="status">
                    <TabsList className="flex space-x-2 mb-4">
                        <TabsTrigger value="status">Status</TabsTrigger>
                        <TabsTrigger value="requestType">Request Type</TabsTrigger>
                        <TabsTrigger value="priority">Priority</TabsTrigger>
                    </TabsList>

                    <TabsContent value="status">
                        <div className="w-full" style={{ aspectRatio: chartType === 'pie' ? '1/1' : '2/1' }}>
                            {chartType === 'pie'
                                ? <StatusPieChart data={statusData} />
                                : <StatusBarChart data={statusData} />}
                        </div>
                    </TabsContent>

                    <TabsContent value="requestType">
                        <div className="w-full" style={{ aspectRatio: chartType === 'pie' ? '1/1' : '2/1' }}>
                            {chartType === 'pie'
                                ? <RequestTypePieChart data={typeData} />
                                : <RequestTypeBarChart data={typeData} />}
                        </div>
                    </TabsContent>

                    <TabsContent value="priority">
                        <div className="w-full" style={{ aspectRatio: chartType === 'pie' ? '1/1' : '2/1' }}>
                            {chartType === 'pie'
                                ? <PriorityPieChart data={priorityData} />
                                : <PriorityBarChart data={priorityData} />}
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
