"use client";
import React, { useMemo } from "react";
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

// same logic in pie chart
function generateColorFromString(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }

    const hueRangeStart = (hash % 6) * 60;
    const hue = hueRangeStart + (hash % 60);
    const saturation = 70;
    const lightness = 60;

    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

// prop passed in from chartsdisplay
export type ChartData = { name: string; value: number };

export default function RequestTypeBarChart({ data }: { data: ChartData[] }) {

    const colorMap = useMemo(() => {
        const map = new Map<string, string>();
        return (name: string) => {
            if (!map.has(name)) {
                map.set(name, generateColorFromString(name));
            }
            return map.get(name)!;
        };
    }, []);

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
                                // pulls dynamic color
                                fill={colorMap(entry.name)}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

