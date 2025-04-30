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

//make this resuable
export type ChartData = { name: string; value: number };

//make this resuable but follows color scheme on badges in table
const PRIORITY_COLORS: Record<string, string> = {
    Low:       "#22c55e",
    Medium:    "#fbbf24",
    High:      "#f97316",
    Emergency: "#ef4444",
};

export default function PriorityPieChart({ data }: { data: ChartData[] }) {
    return (
        <div>
            <h2>Priority Breakdown</h2>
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
                                fill={PRIORITY_COLORS[entry.name] ?? "#ccc"}
                            />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}


