"use client";
import React from "react";
import {
    BarChart,
    Bar,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

//prop fdrom chartsdisplay
export type ChartData = { name: string; value: number };

//color has to match badges on table
const STATUS_COLORS: Record<string, string> = {
    Unassigned: "#93c5fd",
    Assigned:   "#60a5fa",
    Working:    "#2563eb",
    Done:       "#1e3a8a",
};

export default function StatusBarChart({ data }: { data: ChartData[] }) {
    return (
        <div>
            <h2>Status Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="value">
                        {data.map((entry) => (
                            <Cell
                                key={entry.name}
                                fill={STATUS_COLORS[entry.name] ?? "#8884d8"}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
