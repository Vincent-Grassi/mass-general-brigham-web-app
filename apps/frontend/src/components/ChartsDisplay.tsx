"use client";
import React, { useState, useEffect } from "react";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
} from "recharts";
import { fetchServiceReq, LanguageInterpreter, Security, Sanitation, Maintenance } from "@/components/formPackage/FormInterfaces.ts";

type ChartRow = {
    status: string;
    priority: string;
    languageInterpreter?: LanguageInterpreter;
    security?: Security;
    sanitation?: Sanitation;
    maintenance?: Maintenance;
};

export default function ChartsDisplay() {
    const [rows, setRows] = useState<ChartRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function load() {
            try {
                const raw = await fetchServiceReq();
                setRows(raw);
            } catch (err) {
                // err is implicitly unknown, so we have to narrow before using .message
                let message: string;
                if (err instanceof Error) {
                    message = err.message;
                } else {
                    message = String(err);
                }
                setError(message);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    if (loading) return <div>Loading charts…</div>;
    if (error)   return <div>Error loading charts: {error}</div>;

    // STATUS PIE
    const statusCounts = rows.reduce<Record<string, number>>((acc, r) => {
        acc[r.status] = (acc[r.status] || 0) + 1;
        return acc;
    }, {});
    const statusData = Object.entries(statusCounts).map(([name, value]) => ({ name, value }));

    // REQUEST-TYPE PIE
    const typeCounts = rows.reduce<Record<string, number>>((acc, r) => {
        if (r.languageInterpreter) acc["Interpreter"] = (acc["Interpreter"] || 0) + 1;
        if (r.security)           acc["Security"]    = (acc["Security"]    || 0) + 1;
        if (r.sanitation)         acc["Sanitation"]  = (acc["Sanitation"]  || 0) + 1;
        if (r.maintenance)        acc["Maintenance"] = (acc["Maintenance"] || 0) + 1;
        return acc;
    }, {});
    const typeData = Object.entries(typeCounts).map(([name, value]) => ({ name, value }));

    // PRIORITY BAR
    const priorityCounts = rows.reduce<Record<string, number>>((acc, r) => {
        acc[r.priority] = (acc[r.priority] || 0) + 1;
        return acc;
    }, {});
    const priorityData = Object.entries(priorityCounts).map(([priority, value]) => ({ priority, value }));

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* STATUS PIE */}
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie data={statusData} dataKey="value" nameKey="name" label />
                    <Tooltip />
                    <Legend verticalAlign="bottom" />
                </PieChart>
            </ResponsiveContainer>

            {/* REQUEST TYPE PIE */}
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie data={typeData} dataKey="value" nameKey="name" label />
                    <Tooltip />
                    <Legend verticalAlign="bottom" />
                </PieChart>
            </ResponsiveContainer>

            {/* PRIORITY BAR */}
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={priorityData}>
                    <XAxis dataKey="priority" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="value">
                        {priorityData.map((_, i) => (
                            <Cell key={i} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
