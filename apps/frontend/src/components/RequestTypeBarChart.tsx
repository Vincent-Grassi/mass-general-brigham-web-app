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

//prop passed in from chartsdisplay
export type ChartData = { name: string; value: number };


const REQUEST_TYPE_COLORS: Record<string, string> = {
    "Language Interpreter": "#f97316",
    Security:                  "#ef4444",
    Sanitation:                "#22c55e",
    Maintenance:               "#2563eb",
};

export default function RequestTypeBarChart({ data }: { data: ChartData[] }) {
    return (
        <div>
            <h2>Request Type Breakdown</h2>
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
                                fill={REQUEST_TYPE_COLORS[entry.name] ?? "#8884d8"}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}


