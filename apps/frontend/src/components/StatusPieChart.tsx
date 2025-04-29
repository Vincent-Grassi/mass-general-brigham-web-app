"use client";
import React, { useState, useEffect } from "react";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import { InterpreterRow } from "@/components/ServiceRequestTable.tsx";

const STATUS_COLORS: Record<string, string> = {
    Unassigned: "#93c5fd",
    Assigned:   "#60a5fa",
    Working:    "#2563eb",
    Done:       "#1e3a8a",
};

export default function StatusPieChart({ data }: { data: InterpreterRow[] }) {
    const [chartData, setChartData] = useState<{ name: string; value: number }[]>([]);

    useEffect(() => {
        const counts = data.reduce<Record<string, number>>((acc, req) => {
            acc[req.status] = (acc[req.status] || 0) + 1;
            return acc;
        }, {});

        const statuses = ["Unassigned", "Assigned", "Working", "Done"];
        const newData = statuses.map((name) => ({
            name,
            value: counts[name] || 0,
        }));

        setChartData(newData);
    }, [data]);

    return (
        <div>
            <h2>Status Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                    >
                        {chartData.map((entry) => (
                            <Cell
                                key={entry.name}
                                fill={STATUS_COLORS[entry.name] ?? "#ccc"}
                            />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}

