"use client";
import React from "react";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

// prop being passed in charts display
export type ChartData = { name: string; value: number };


//matching these to shadcn tailwind colors because those are not accessible here
const STATUS_COLORS: Record<string, string> = {
    Unassigned: "#93c5fd",
    Assigned:   "#60a5fa",
    Working:    "#2563eb",
    Done:       "#1e3a8a",
};

export default function StatusPieChart({ data }: { data: ChartData[] }) {
    return (
        <div>
            <h2>Status Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                    >
                        {data.map((entry) => (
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

