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

//prop
export type ChartData = { name: string; value: number };

// color scheme for now will change once other forms are added in
const REQUEST_TYPE_COLORS: Record<string, string> = {
    "Language Interpreter": "#f7a5b2",  // Darker Pink
    Security: "#f29c7f",               // Darker Peach
    Sanitation: "#e0db6d",             // Darker Yellow
    Maintenance: "#92d1b4",            // Darker Mint
    "Medical Equipment Delivery": "#7ab7e6", // Darker Light Blue
    "Patient Transport": "#b48cf3",    // Darker Lavender
    "Audio Visual": "#e68ab9"          // Darker Orchid
};


export default function RequestTypePieChart({ data }: { data: ChartData[] }) {
    return (
        <div>
            <h2>Request Type Breakdown</h2>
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
                                fill={REQUEST_TYPE_COLORS[entry.name] ?? "#ccc"}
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

