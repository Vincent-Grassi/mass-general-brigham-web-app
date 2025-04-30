"use client";
import React, { useState, useEffect } from "react";
import {
    fetchServiceReq,
    LanguageInterpreter,
    Security,
    Sanitation,
    Maintenance,
} from "@/components/formPackage/FormInterfaces.ts";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import StatusPieChart from "./StatusPieChart";
import StatusBarChart from "./StatusBarChart";
import RequestTypePieChart from "./RequestTypePieChart";
import RequestTypeBarChart from "./RequestTypeBarChart";
import PriorityPieChart from "./PriorityPieChart";
import PriorityBarChart from "./PriorityBarChart";

type Row = {
    status: string;
    priority: string;
    languageInterpreter?: LanguageInterpreter;
    security?: Security;
    sanitation?: Sanitation;
    maintenance?: Maintenance;
};

type ChartData = {
    name: string;
    value: number;
};

export default function ChartsDisplay() {
    const [rows, setRows] = useState<Row[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [chartType, setChartType] = useState<"pie" | "bar">("pie");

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

    if (loading) return <div>Loading charts…</div>;
    if (error) return <div className="text-red-600">Error loading charts: {error}</div>;

    // 1) STATUS
    const statusData: ChartData[] = Object.entries(
        rows.reduce<Record<string, number>>((acc, r) => {
            acc[r.status] = (acc[r.status] || 0) + 1;
            return acc;
        }, {})
    ).map(([name, value]) => ({ name, value }));

    // 2) REQUEST TYPE
    const typeCounts = rows.reduce<Record<string, number>>((acc, r) => {
        if (r.languageInterpreter) acc["Interpreter"] = (acc["Interpreter"] || 0) + 1;
        if (r.security)           acc["Security"]    = (acc["Security"]    || 0) + 1;
        if (r.sanitation)         acc["Sanitation"]  = (acc["Sanitation"]  || 0) + 1;
        if (r.maintenance)        acc["Maintenance"] = (acc["Maintenance"] || 0) + 1;
        return acc;
    }, {});
    const typeData: ChartData[] = Object.entries(typeCounts).map(
        ([name, value]) => ({ name, value })
    );

    // 3) PRIORITY
    const priorityData: ChartData[] = Object.entries(
        rows.reduce<Record<string, number>>((acc, r) => {
            acc[r.priority] = (acc[r.priority] || 0) + 1;
            return acc;
        }, {})
    ).map(([name, value]) => ({ name, value }));

    return (
        <div className="w-full bg-white p-4 border-4 border-primary rounded-md space-y-6">
            <h1 className="text-2xl font-bold text-center text-[#122140]">
                Service Requests Stats
            </h1>

            <Tabs defaultValue="status" className="space-y-4">
                <TabsList className="flex space-x-2">
                    <TabsTrigger value="status">Status</TabsTrigger>
                    <TabsTrigger value="requestType">Request Type</TabsTrigger>
                    <TabsTrigger value="priority">Priority</TabsTrigger>
                </TabsList>

                <div className="flex justify-end">
                    <span className="mr-2">Pie</span>
                    <Switch
                        checked={chartType === "bar"}
                        onCheckedChange={(v) => setChartType(v ? "bar" : "pie")}
                    />
                    <span className="ml-2">Bar</span>
                </div>

                <TabsContent value="status">
                    {chartType === "pie" ? (
                        <StatusPieChart data={statusData} />
                    ) : (
                        <StatusBarChart data={statusData} />
                    )}
                </TabsContent>

                <TabsContent value="requestType">
                    {chartType === "pie" ? (
                        <RequestTypePieChart data={typeData} />
                    ) : (
                        <RequestTypeBarChart data={typeData} />
                    )}
                </TabsContent>

                <TabsContent value="priority">
                    {chartType === "pie" ? (
                        <PriorityPieChart data={priorityData} />
                    ) : (
                        <PriorityBarChart data={priorityData} />
                    )}
                </TabsContent>
            </Tabs>
        </div>
    );
}

