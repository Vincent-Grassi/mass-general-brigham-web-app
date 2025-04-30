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

// make this resuble
export type ChartData = { name: string; value: number };
const PRIORITY_COLORS: Record<string, string> = {
    Low:       "#22c55e",
    Medium:    "#fbbf24",
    High:      "#f97316",
    Emergency: "#ef4444",
};

export default function PriorityBarChart({ data }: { data: ChartData[] }) {
    return (
        <div>
            <h2>Priority Breakdown</h2>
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
                                fill={PRIORITY_COLORS[entry.name] ?? "#8884d8"}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

